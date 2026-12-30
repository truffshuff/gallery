package de.opennoodle.gallery.core.model

/** The section of a video that is watched slowly, as the server read it from the file. [start] and [end] are seconds of what is played. */
data class SlowMotion(val rate: Double, val start: Double, val end: Double) {
  val isPlayable get() = rate > 0 && rate < 1 && start >= 0 && end > start && end.isFinite()

  /** The speed at [time]. It changes at once, as each change interrupts the player. The web and iOS do the same. */
  fun rateAt(time: Double): Double = if (slownessAt(time) < 0.5) 1.0 else rate

  /** The share of the volume at [time]: quieter in the section, and quietest while the speed changes. */
  fun volumeAt(time: Double): Double {
    val slowness = slownessAt(time)
    return if (slowness < 0.5) 1 - (1 - CHANGING_VOLUME) * 2 * slowness else CHANGING_VOLUME + (SLOW_VOLUME - CHANGING_VOLUME) * (2 * slowness - 1)
  }

  private fun slownessAt(time: Double): Double {
    val ramp = minOf(RAMP, (end - start) / 3)
    // A trim that cut into the section starts it slow.
    val fromStart = if (start == 0.0) 1.0 else (time - start) / ramp
    return minOf(fromStart, (end - time) / ramp).coerceIn(0.0, 1.0)
  }

  private companion object {
    const val RAMP = 0.2

    // Apple's own values, the same at every slow speed.
    const val CHANGING_VOLUME = 0.15
    const val SLOW_VOLUME = 0.25
  }
}
