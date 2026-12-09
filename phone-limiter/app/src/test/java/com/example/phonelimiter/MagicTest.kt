package com.example.phonelimiter

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class MagicTest {
    @Test fun healthFirstThenMoneyThenCareer() {
        assertEquals("Magical Health", Magic.at(0, 0).second.title)
        assertEquals("Magic Dust Everyone", Magic.at(0, 1).second.title)
        assertEquals("Money", Magic.at(0, 6).first.name)
        assertEquals("Magic Money", Magic.at(0, 6).second.title)
        assertEquals("Career", Magic.at(0, 12).first.name)
        assertEquals("Magical Health", Magic.at(0, 17).second.title) // cycles back
    }
    @Test fun startingWithMoneyGoesToCareerThenHealth() {
        assertEquals(listOf("Money", "Career", "Health"), Magic.plan(1).map { it.first.name }.distinct())
    }
    @Test fun readHabitIsLinked() {
        assertTrue(Magic.isMagicHabit("read 🪄📚"))
    }

    @Test fun sharedPageBelongsToBothPractices() {
        val health = Magic.AREAS[0].practices[0]   // Magical Health p58
        assertEquals(58..66, Magic.pagesOf(health)) // Magic Money starts on 66
        val money = Magic.AREAS[1].practices[0]
        assertTrue(66 in Magic.pagesOf(health) && 66 in Magic.pagesOf(money))
    }
}
