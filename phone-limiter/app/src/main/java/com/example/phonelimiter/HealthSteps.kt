package com.example.phonelimiter

import android.content.Context
import android.content.Intent
import android.net.Uri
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

/** Today's steps from Health Connect, where Samsung Health (phone + watch) shares its count. */
object HealthSteps {
    private val PERMS = setOf(HealthPermission.getReadPermission(StepsRecord::class))

    fun available(c: Context) = runCatching {
        HealthConnectClient.getSdkStatus(c) == HealthConnectClient.SDK_AVAILABLE
    }.getOrDefault(false)

    /** Call off the main thread. */
    fun granted(c: Context): Boolean = available(c) && runCatching {
        runBlocking { HealthConnectClient.getOrCreate(c).permissionController.getGrantedPermissions().containsAll(PERMS) }
    }.getOrDefault(false)

    /** Opens the Health Connect permission screen (or the Play Store if Health Connect is missing). */
    fun connectIntent(c: Context): Intent =
        if (available(c)) PermissionController.createRequestPermissionResultContract().createIntent(c, PERMS)
        else Intent(Intent.ACTION_VIEW, Uri.parse("market://details?id=com.google.android.apps.healthdata"))

    /** Steps since midnight, or null if not allowed/available. Call off the main thread. */
    fun readToday(c: Context): Long? {
        if (!granted(c)) return null
        return runCatching {
            runBlocking {
                val start = LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant()
                HealthConnectClient.getOrCreate(c).aggregate(
                    AggregateRequest(setOf(StepsRecord.COUNT_TOTAL), TimeRangeFilter.between(start, Instant.now()))
                )[StepsRecord.COUNT_TOTAL] ?: 0L
            }
        }.getOrNull()
    }

    /** Lines the app's step count up with Samsung Health. Returns true if it worked. Off main thread. */
    fun sync(c: Context): Boolean {
        val hc = readToday(c) ?: return false
        Steps.calibrate(c, hc)
        return true
    }
}
