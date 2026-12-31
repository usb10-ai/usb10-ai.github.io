package com.example.phonelimiter

import org.junit.Assert.*
import org.junit.Test

class FocusTest {
    private val m = 60_000L
    @Test fun singleSession() {
        val p = Focus.phaseAt(10 * m, 25, 5, 1)
        assertEquals(Focus.Kind.FOCUS, p.kind); assertEquals(15 * m, p.leftMs); assertEquals(10 * m, p.focusedMs)
        assertEquals(Focus.Kind.DONE, Focus.phaseAt(25 * m, 25, 5, 1).kind)
    }
    @Test fun pomodoroRounds() {
        val brk = Focus.phaseAt(27 * m, 25, 5, 4)
        assertEquals(Focus.Kind.BREAK, brk.kind); assertEquals(1, brk.round); assertEquals(3 * m, brk.leftMs); assertEquals(25 * m, brk.focusedMs)
        val r2 = Focus.phaseAt(31 * m, 25, 5, 4)
        assertEquals(Focus.Kind.FOCUS, r2.kind); assertEquals(2, r2.round); assertEquals(26 * m, r2.focusedMs)
        // 4 rounds: 4*25 + 3*5 = 115 min, no break after the last
        assertEquals(Focus.Kind.FOCUS, Focus.phaseAt(114 * m, 25, 5, 4).kind)
        val done = Focus.phaseAt(115 * m, 25, 5, 4)
        assertEquals(Focus.Kind.DONE, done.kind); assertEquals(100 * m, done.focusedMs)
    }
    @Test fun studyHabitDetection() {
        assertTrue(Focus.isStudyHabit("📖 Study 60 min"))
        assertTrue(Focus.isStudyHabit("focus 90 minutes"))
        assertFalse(Focus.isStudyHabit("64 bench press"))
    }
}
