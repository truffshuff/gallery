package de.opennoodle.gallery.core.model

/** The section of a video that is watched slowly, as the server read it from the file. [start] and [end] are seconds of what is played. */
data class SlowMotion(val rate: Double, val start: Double, val end: Double) {
  val isPlayable get() = rate > 0 && rate < 1 && start >= 0 && end > start && end.isFinite()

  /** The speed at [time]: 1 outside the section, easing in and out at its ends. The web and iOS do the same. */
  fun rateAt(time: Double): Double {
    val ramp = minOf(RAMP, (end - start) / 3)
    // A trim that cut into the section starts it slow.
    val fromStart = if (start == 0.0) 1.0 else (time - start) / ramp
    val slowness = minOf(fromStart, (end - time) / ramp).coerceIn(0.0, 1.0)
    return 1 - (1 - rate) * slowness
  }

  private companion object {
    const val RAMP = 0.2
  }
}
