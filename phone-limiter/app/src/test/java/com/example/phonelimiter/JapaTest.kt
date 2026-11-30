package com.example.phonelimiter

import org.junit.Assert.*
import org.junit.Test

class JapaTest {
    @Test fun goalFromHabitName() {
        assertEquals(16, Japa.goalOf("16 MM"))
        assertEquals(4, Japa.goalOf("4 japa"))
        assertNull(Japa.goalOf("1 round HC"))
        assertNull(Japa.goalOf("walk 3000 steps"))
    }

    @Test fun splitsIntoBeadAndRounds() {
        assertEquals(27 to 6, Japa.split(675))
        assertEquals(0 to 16, Japa.split(1728))
    }
}
