package de.opennoodle.gallery.core.model

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertTrue
import org.junit.Test

class SlowMotionTest {
  private val slow = SlowMotion(0.125, 1.5, 8.5)

  @Test
  fun slowInsideTheSectionOnly() {
    assertEquals(listOf(1.0, 1.0, 0.125, 1.0, 1.0), listOf(0.0, 1.5, 5.0, 8.5, 10.0).map(slow::rateAt))
  }

  @Test
  fun theSpeedChangesAtOnce() {
    val rates = List(1000) { slow.rateAt(it / 100.0) }
    assertEquals(listOf(0.125, 1.0), rates.zipWithNext().filter { (a, b) -> a != b }.map { it.second })
  }

  @Test
  fun quieterInTheSectionAndQuietestOnTheWay() {
    for ((time, volume) in listOf(0.0 to 1.0, 1.6 to 0.15, 5.0 to 0.25, 8.4 to 0.15, 10.0 to 1.0)) assertEquals(volume, slow.volumeAt(time), 1e-6)
  }

  @Test
  fun aShortSectionStillGetsSlow() = assertEquals(0.25, SlowMotion(0.25, 0.1, 0.4).rateAt(0.25), 0.0)

  @Test
  fun aTrimIntoTheSectionStartsSlow() = assertEquals(0.25, SlowMotion(0.25, 0.0, 2.0).rateAt(0.0), 0.0)

  @Test
  fun whatCannotBePlayed() {
    assertTrue(slow.isPlayable)
    assertFalse(SlowMotion(0.0, 1.0, 2.0).isPlayable)
    assertFalse(SlowMotion(1.0, 1.0, 2.0).isPlayable)
    assertFalse(SlowMotion(0.25, 2.0, 2.0).isPlayable)
  }
}
