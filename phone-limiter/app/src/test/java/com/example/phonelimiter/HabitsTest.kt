package com.example.phonelimiter

import org.junit.Assert.assertEquals
import org.junit.Test
import java.time.LocalDate

class HabitsTest {
    private val today = LocalDate.of(2026, 11, 28)
    private fun d(n: Long) = today.minusDays(n).toString()

    @Test fun noHistoryIsZero() = assertEquals(0, Habits.streak(emptySet(), today))
    @Test fun countsBackFromToday() = assertEquals(3, Habits.streak(setOf(d(0), d(1), d(2), d(4)), today))
    @Test fun notYetDoneTodayKeepsYesterdaysStreak() = assertEquals(2, Habits.streak(setOf(d(1), d(2)), today))
    @Test fun gapBreaksStreak() = assertEquals(0, Habits.streak(setOf(d(2), d(3)), today))
}

class ScreenTimeFormatTest {
    @Test fun formats() {
        assertEquals("0m", ScreenTime.format(0))
        assertEquals("45m", ScreenTime.format(45 * 60_000L))
        assertEquals("2h 5m", ScreenTime.format(125 * 60_000L))
    }
}

class ScreenTimeEventsTest {
    private val min = 60_000L
    private fun ev(t: Int, p: String, m: Long) = ScreenTime.Ev(t, p, m * min)
    private val none = emptySet<String>()

    @Test fun sumsAppSessions() {
        val evs = listOf(ev(1, "yt", 10), ev(2, "yt", 40), ev(1, "wa", 50), ev(2, "wa", 55))
        assertEquals(35 * min, ScreenTime.foregroundMs(evs, 0, 100 * min, none))
    }

    @Test fun screenOffEndsSession() {
        val evs = listOf(ev(1, "yt", 10), ev(16, "", 20), ev(2, "yt", 60))
        assertEquals(10 * min, ScreenTime.foregroundMs(evs, 0, 100 * min, none))
    }

    @Test fun excludesHomeScreen() {
        val evs = listOf(ev(1, "home", 0), ev(1, "yt", 30), ev(2, "yt", 45))
        assertEquals(15 * min, ScreenTime.foregroundMs(evs, 0, 100 * min, setOf("home")))
    }

    @Test fun openAppCountsUntilNow() {
        val evs = listOf(ev(1, "yt", 90))
        assertEquals(10 * min, ScreenTime.foregroundMs(evs, 0, 100 * min, none))
    }
}

class VisibleTimeTest {
    private val min = 60_000L
    private fun ev(t: Int, p: String, m: Long, cls: String = "") = ScreenTime.Ev(t, p, m * min, cls)

    @Test fun pictureInPictureKeepsCounting() {
        // YouTube pauses into PiP at 10 but stays visible until stopped at 30, while WhatsApp is used 10-25.
        val evs = listOf(ev(1, "yt", 0), ev(2, "yt", 10), ev(1, "wa", 10), ev(23, "wa", 25), ev(23, "yt", 30))
        val m = ScreenTime.perAppMs(evs, 0, 100 * min)
        assertEquals(30 * min, m["yt"]); assertEquals(15 * min, m["wa"])
    }

    @Test fun switchingScreensInsideOneAppIsContinuous() {
        val evs = listOf(ev(1, "yt", 0, "Home"), ev(1, "yt", 5, "Player"), ev(23, "yt", 6, "Home"), ev(23, "yt", 20, "Player"))
        assertEquals(20 * min, ScreenTime.perAppMs(evs, 0, 100 * min)["yt"])
    }

    @Test fun appOpenBeforeMidnightCountsFromMidnight() {
        val evs = listOf(ev(1, "yt", -30), ev(23, "yt", 15))
        assertEquals(15 * min, ScreenTime.perAppMs(evs, 0, 100 * min)["yt"])
    }

    @Test fun growNameRaisesNumbersByTenPercent() {
        assertEquals("walk 3300 steps", Habits.growName("walk 3000 steps"))
        assertEquals("55 bench press", Habits.growName("50 bench press"))
        assertEquals("18 MM", Habits.growName("16 MM"))
        assertEquals("2 glasses", Habits.growName("1 glasses"))
        assertEquals("walk 3,300 steps", Habits.growName("walk 3,000 steps"))
        assertEquals("Meditate", Habits.growName("Meditate"))
    }

    @Test fun levelUpEveryTenDays() {
        assertEquals(listOf(10, 20, 30), (0..30).filter { Habits.levelUp(it) })
    }

    @Test fun countedHabitGoal() {
        assertEquals(55, Habits.goalOf("55 bench press"))
        assertEquals(20, Habits.goalOf("20 ground press"))
        assertEquals(null, Habits.goalOf("walk 3000 steps"))
        assertEquals(null, Habits.goalOf("16 MM"))
        assertEquals(null, Habits.goalOf("read"))
    }

    @Test fun targetRisesToSevenDayAverage() {
        val today = LocalDate.of(2026, 12, 8)
        val log = (1..7).associate { today.minusDays(it.toLong()).toString() to 70 } + (today.toString() to 5)
        assertEquals(70, Habits.avg7(log, today))
        assertEquals("70 bench press", Habits.raiseToAverage("55 bench press", 70))
        assertEquals("55 bench press", Habits.raiseToAverage("55 bench press", 40))
        assertEquals(10, Habits.avg7(mapOf(today.minusDays(1).toString() to 70), today))
    }
}
