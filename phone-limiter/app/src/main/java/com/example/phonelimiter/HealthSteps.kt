package com.example.phonelimiter

import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import androidx.annotation.RequiresApi
import androidx.health.connect.client.HealthConnectClient
import androidx.health.connect.client.PermissionController
import androidx.health.connect.client.permission.HealthPermission
import androidx.health.connect.client.records.StepsRecord
import androidx.health.connect.client.request.AggregateRequest
import androidx.health.connect.client.time.TimeRangeFilter
import kotlinx.coroutines.runBlocking
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.util.concurrent.CountDownLatch
import java.util.concurrent.Executors
import java.util.concurrent.TimeUnit

/**
 * Today's steps from Health Connect, where Samsung Health (phone + watch) shares its count.
 * Android 14+ has Health Connect built in, so there we use Android's own API directly;
 * older phones use the Health Connect app through the androidx library.
 */
object HealthSteps {
    private const val READ_STEPS = "android.permission.health.READ_STEPS"
    private val builtIn get() = Build.VERSION.SDK_INT >= 34
    private val LIB_PERMS = setOf(HealthPermission.getReadPermission(StepsRecord::class))

    private fun libStatus(c: Context) = runCatching { HealthConnectClient.getSdkStatus(c) }.getOrDefault(-1)

    fun available(c: Context) = builtIn || libStatus(c) == HealthConnectClient.SDK_AVAILABLE

    /** Shown in the help dialog so a problem can be diagnosed. */
    fun status(c: Context) = "Android ${Build.VERSION.SDK_INT}, " +
        if (builtIn) "built-in Health Connect" else "Health Connect app status ${libStatus(c)}"

    /** Call off the main thread on older phones. */
    fun granted(c: Context): Boolean =
        if (builtIn) c.checkSelfPermission(READ_STEPS) == PackageManager.PERMISSION_GRANTED
        else available(c) && runCatching {
            runBlocking { HealthConnectClient.getOrCreate(c).permissionController.getGrantedPermissions().containsAll(LIB_PERMS) }
        }.getOrDefault(false)

    /** The "allow Steps" request screen. Must be started for result. */
    fun connectIntent(c: Context): Intent = when {
        builtIn -> Intent("android.health.connect.action.REQUEST_HEALTH_PERMISSIONS")
            .putExtra("android.content.pm.extra.REQUEST_PERMISSIONS_NAMES", arrayOf(READ_STEPS))
        available(c) -> PermissionController.createRequestPermissionResultContract().createIntent(c, LIB_PERMS)
        else -> Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.apps.healthdata"))
    }

    /** Fallbacks, tried in order: Health Connect's home screen (any app may open it), then older entry points. */
    fun manageIntents(c: Context): List<Intent> = listOfNotNull(
        if (builtIn) Intent("android.health.connect.action.HEALTH_HOME_SETTINGS") else null,
        Intent("androidx.health.ACTION_HEALTH_CONNECT_SETTINGS"),
        c.packageManager.getLaunchIntentForPackage("com.google.android.apps.healthdata"),
        Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.apps.healthdata")))

    /** Steps since midnight, or null if not allowed/available. Call off the main thread. */
    fun readToday(c: Context): Long? =
        readRange(c, LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant(), Instant.now())

    /** Steps on one whole past day, or null if not allowed/available. Off main thread. */
    fun readDay(c: Context, day: LocalDate): Long? {
        val z = ZoneId.systemDefault()
        return readRange(c, day.atStartOfDay(z).toInstant(), day.plusDays(1).atStartOfDay(z).toInstant())
    }

    /** Why the last read failed (shown by "Sync now"). */
    @Volatile var lastError: String? = null

    /** Last per-app breakdown of today's steps (shown by "Sync now"): package -> steps. */
    @Volatile var lastBreakdown: Map<String, Long> = emptyMap()
    @Volatile var lastAggregate: Long? = null
    const val SAMSUNG_HEALTH = "com.sec.android.app.shealth"

    /**
     * Health Connect's own total can be lower than Samsung Health's (it de-duplicates overlapping
     * phone/watch records its own way). When Samsung Health's own records add up to more, use those,
     * so the number matches what the Samsung Health app shows.
     */
    private fun readRange(c: Context, start: Instant, end: Instant): Long? {
        lastError = null
        if (!granted(c)) { lastError = "Steps permission is not allowed in Health Connect"; return null }
        val agg = if (builtIn) readBuiltIn(c, start, end) else runCatching {
            runBlocking {
                HealthConnectClient.getOrCreate(c).aggregate(
                    AggregateRequest(setOf(StepsRecord.COUNT_TOTAL), TimeRangeFilter.between(start, end))
                )[StepsRecord.COUNT_TOTAL] ?: 0L
            }
        }.onFailure { lastError = it.message ?: it.javaClass.simpleName }.getOrNull()
        val bySource = (if (builtIn) sourcesBuiltIn(c, start, end) else sourcesLib(c, start, end)) ?: emptyMap()
        lastAggregate = agg; lastBreakdown = bySource
        val samsung = bySource[SAMSUNG_HEALTH]
        return when {
            agg == null -> samsung
            samsung != null && samsung > agg -> samsung
            else -> agg
        }
    }

    private fun sourcesLib(c: Context, start: Instant, end: Instant): Map<String, Long>? = runCatching {
        runBlocking {
            HealthConnectClient.getOrCreate(c).readRecords(
                androidx.health.connect.client.request.ReadRecordsRequest(StepsRecord::class, TimeRangeFilter.between(start, end), pageSize = 5000)
            ).records.filter { !it.startTime.isBefore(start) }
                .groupBy { it.metadata.dataOrigin.packageName }.mapValues { (_, l) -> l.sumOf { it.count } }
        }
    }.getOrNull()

    @RequiresApi(34)
    private fun sourcesBuiltIn(c: Context, start: Instant, end: Instant): Map<String, Long>? = runCatching {
        val hcm = c.getSystemService(android.health.connect.HealthConnectManager::class.java) ?: return null
        val req = android.health.connect.ReadRecordsRequestUsingFilters.Builder(android.health.connect.datatypes.StepsRecord::class.java)
            .setTimeRangeFilter(android.health.connect.TimeInstantRangeFilter.Builder().setStartTime(start).setEndTime(end).build())
            .setPageSize(5000).build()
        val latch = CountDownLatch(1); var out: Map<String, Long>? = null
        val pool = Executors.newSingleThreadExecutor()
        hcm.readRecords(req, pool, object : android.os.OutcomeReceiver<
                android.health.connect.ReadRecordsResponse<android.health.connect.datatypes.StepsRecord>, android.health.connect.HealthConnectException> {
            override fun onResult(r: android.health.connect.ReadRecordsResponse<android.health.connect.datatypes.StepsRecord>) {
                out = r.records.filter { !it.startTime.isBefore(start) }
                    .groupBy { it.metadata.dataOrigin.packageName ?: "?" }.mapValues { (_, l) -> l.sumOf { it.count } }
                latch.countDown()
            }
            override fun onError(e: android.health.connect.HealthConnectException) { latch.countDown() }
        })
        latch.await(10, TimeUnit.SECONDS); pool.shutdown()
        out
    }.getOrNull()

    @RequiresApi(34)
    private fun readBuiltIn(c: Context, start: Instant, end: Instant): Long? = runCatching {
        val hcm = c.getSystemService(android.health.connect.HealthConnectManager::class.java) ?: return null
        val total = android.health.connect.datatypes.StepsRecord.STEPS_COUNT_TOTAL
        val req = android.health.connect.AggregateRecordsRequest.Builder<Long>(
            android.health.connect.TimeInstantRangeFilter.Builder().setStartTime(start).setEndTime(end).build()
        ).addAggregationType(total).build()
        val latch = CountDownLatch(1); var out: Long? = null
        val pool = Executors.newSingleThreadExecutor()
        hcm.aggregate(req, pool, object : android.os.OutcomeReceiver<
                android.health.connect.AggregateRecordsResponse<Long>, android.health.connect.HealthConnectException> {
            override fun onResult(r: android.health.connect.AggregateRecordsResponse<Long>) { out = r.get(total) ?: 0L; latch.countDown() }
            override fun onError(e: android.health.connect.HealthConnectException) { lastError = e.message ?: "error ${e.errorCode}"; latch.countDown() }
        })
        if (!latch.await(10, TimeUnit.SECONDS)) lastError = "Health Connect did not answer"
        pool.shutdown()
        out
    }.onFailure { lastError = it.message ?: it.javaClass.simpleName }.getOrNull()

    /** Lines the app's step count up with Samsung Health. Returns true if it worked. Off main thread. */
    fun sync(c: Context): Boolean {
        val hc = readToday(c) ?: return false
        Steps.calibrate(c, hc)
        // Fill in the last 7 days from Samsung Health (once a day), for the 7-day average
        if (!Steps.historyFetchedToday(c)) {
            val today = LocalDate.now()
            val days = (1..7).mapNotNull { n -> val d = today.minusDays(n.toLong()); readDay(c, d)?.let { d to it } }
            if (days.isNotEmpty()) Steps.saveHistory(c, days)
        }
        Steps.raiseGoalsToAverage(c)
        return true
    }
}
