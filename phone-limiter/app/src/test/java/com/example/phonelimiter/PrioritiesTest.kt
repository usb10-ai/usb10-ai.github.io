package com.example.phonelimiter

import org.junit.Assert.assertEquals
import org.junit.Test

class PrioritiesTest {
    @Test fun unfinishedCarryOverDoneAndBlankDropped() {
        val next = Prefs.carryOver(listOf("Upload WFS paper", "Email Ravi", "", "Pay bill"),
                                   listOf(false, true, false, false))
        assertEquals(listOf("Upload WFS paper", "Pay bill"), next)
    }

    @Test fun allDoneGivesEmptyList() =
        assertEquals(emptyList<String>(), Prefs.carryOver(listOf("A", "B"), listOf(true, true)))
}
