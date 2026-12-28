package com.example.phonelimiter

import org.junit.Assert.*
import org.junit.Test

class WaterTest {
    @Test fun detectsHydrationHabits() {
        assertTrue(Water.isWater(Water.DEFAULT_NAME))
        assertTrue(Water.isWater("Drink water 2000"))
        assertTrue(Water.isWater("Hydration 2500 ml"))
        assertFalse(Water.isWater("64 bench press"))
        assertEquals(2000, Habits.goalOf(Water.DEFAULT_NAME))
    }
}
