package com.example.phonelimiter

import org.junit.Assert.*
import org.junit.Test

class StepsTest {
    @Test fun firstReadingStartsAtZero() = assertEquals(0L, Steps.next(null, 5000, "d1").steps)

    @Test fun countsUpDuringTheDay() {
        val s = Steps.next(Steps.next(null, 5000, "d1"), 6200, "d1")
        assertEquals(1200L, s.steps)
    }

    @Test fun newDayStartsFromLastReading() {
        val s1 = Steps.next(Steps.next(null, 5000, "d1"), 8000, "d1")
        assertEquals(300L, Steps.next(s1, 8300, "d2").steps)
    }

    @Test fun phoneRestartKeepsTodaysSteps() {
        val s1 = Steps.next(Steps.next(null, 5000, "d1"), 7000, "d1") // 2000 today
        assertEquals(2100L, Steps.next(s1, 100, "d1").steps)          // counter reset to 0 then +100
    }

    @Test fun goalFromHabitName() {
        assertEquals(3000, Steps.goalOf("walk 3000 steps"))
        assertEquals(10000, Steps.goalOf("10,000 Steps daily"))
        assertNull(Steps.goalOf("50 bench press"))
    }

    @org.junit.Test fun stepGoalRisesToAverage() {
        org.junit.Assert.assertEquals("walk 4200 steps", Steps.raiseStepGoal("walk 3300 steps", 4200))
        org.junit.Assert.assertEquals("walk 3300 steps", Steps.raiseStepGoal("walk 3300 steps", 3000))
        org.junit.Assert.assertEquals("walk 4,200 steps", Steps.raiseStepGoal("walk 3,300 steps", 4200))
    }
}
