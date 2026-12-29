package de.opennoodle.gallery.feature.viewer

import android.content.Context
import android.media.AudioManager
import android.os.Looper
import android.view.SurfaceView
import android.view.TextureView
import android.view.View
import androidx.annotation.OptIn
import androidx.media3.common.util.UnstableApi
import androidx.media3.exoplayer.source.SilenceMediaSource
import androidx.test.core.app.ApplicationProvider
import androidx.test.ext.junit.runners.AndroidJUnit4
import de.opennoodle.gallery.core.api.AssetKind
import de.opennoodle.gallery.core.model.SlowMotion
import org.junit.After
import org.junit.Assert.assertEquals
import org.junit.Assert.assertSame
import org.junit.Assert.assertThrows
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.Shadows.shadowOf
import java.lang.ref.WeakReference
import java.time.Duration

/** The player itself, on ten seconds of silence, which needs no decoder. */
@OptIn(UnstableApi::class)
@RunWith(AndroidJUnit4::class)
class ExoClipTest {
  private val context = ApplicationProvider.getApplicationContext<Context>()
  private val clip = ExoClips(context) { _, _ -> SilenceMediaSource(LENGTH_MS * 1_000) }.open(photo(1, kind = AssetKind.Video), false)!!

  private class Heard : Clip.Listener {
    var ends = 0
    var failures = 0
    override fun onFrame() = Unit
    override fun onEnd() {
      ends++
    }

    override fun onFailed() {
      failures++
    }

    override fun onInterrupted() = Unit
  }

  @After
  fun release() = clip.release()

  /** The clock moves only as the main looper is told to; the player's own thread follows it. */
  private fun until(what: String, check: () -> Boolean) {
    val end = System.nanoTime() + 10_000_000_000
    while (!check()) {
      assertTrue(what, System.nanoTime() < end)
      shadowOf(Looper.getMainLooper()).idleFor(Duration.ofMillis(20))
      Thread.sleep(5)
    }
  }

  @Test
  fun `another view leaves the clip where it is`() {
    clip.start(TextureView(context), Heard())
    clip.seek(5_000)
    clip.detach()
    clip.start(TextureView(context), Heard())
    assertEquals(5_000, clip.position)
  }

  @Test
  fun `another view of the other kind too, and no third kind`() {
    clip.start(SurfaceView(context), Heard())
    clip.seek(5_000)
    clip.detach()
    clip.start(SurfaceView(context), Heard())
    assertEquals(5_000, clip.position)
    clip.start(TextureView(context), Heard())
    assertEquals(5_000, clip.position)
    assertThrows(IllegalArgumentException::class.java) { clip.start(View(context), Heard()) }
  }

  @Test
  fun `what happened while nobody listened is told to the next listener, once`() {
    val first = Heard()
    val second = Heard()
    clip.start(TextureView(context), first)
    clip.detach()
    clip.play(true)
    clip.seek(LENGTH_MS)
    until("it ends") { !clip.isPlaying }
    assertEquals("the one that went hears nothing", 0, first.ends)
    clip.start(TextureView(context), second)
    assertEquals(1, second.ends)
    // Another view of the same window: it knows.
    clip.start(TextureView(context), second)
    assertEquals(1, second.ends)
    assertEquals(0, second.failures)
  }

  @Test
  fun `a sound another app has for a while is not taken back by another view`() {
    val sound = shadowOf(context.getSystemService(AudioManager::class.java))
    clip.start(TextureView(context), Heard())
    clip.mute(false)
    clip.play(true)
    until("it has the sound") { sound.lastAudioFocusRequest != null }
    val asked = sound.lastAudioFocusRequest
    // A call rings: the clip is silent, and goes on by itself once the sound is given back.
    asked.listener.onAudioFocusChange(AudioManager.AUDIOFOCUS_LOSS_TRANSIENT)
    pass()
    clip.detach()
    clip.start(TextureView(context), Heard())
    clip.mute(false)
    clip.play(true)
    pass()
    assertSame("the call keeps it", asked, sound.lastAudioFocusRequest)
    assertTrue("it is to play", clip.isPlaying)
    // Muted it leaves other apps' sound alone, and with its sound back it asks again.
    clip.mute(true)
    clip.mute(false)
    until("it asks once more") { sound.lastAudioFocusRequest !== asked }
  }

  /** Played into, not sought: Robolectric's sound has played whatever it was given, which a seek in slowed sound shows. */
  @Test
  fun `a slow section takes longer, and the rest does not`() {
    slowed { clip ->
      assertEquals("before it", 1.0, speedOf(clip), 0.2)
      until("it is in it") { clip.position > 2_250 }
      assertEquals("in it", 0.125, speedOf(clip), 0.05)
    }
    slowed(from = 8_200) { clip -> assertEquals("after it", 1.0, speedOf(clip), 0.2) }
  }

  private fun slowed(from: Long = 0, check: (Clip) -> Unit) {
    val clip = ExoClips(context, { SlowMotion(0.125, 2.0, 8.0) }) { _, _ -> SilenceMediaSource(LENGTH_MS * 1_000) }.open(photo(1, kind = AssetKind.Video), false)!!
    try {
      clip.start(TextureView(context), Heard())
      clip.seek(from)
      clip.play(true)
      until("it plays") { clip.position > from }
      check(clip)
    } finally {
      clip.release()
    }
  }

  /** How much of it goes by in a second of the clock. */
  private fun speedOf(clip: Clip): Double {
    val before = clip.position
    repeat(50) {
      shadowOf(Looper.getMainLooper()).idleFor(Duration.ofMillis(20))
      Thread.sleep(5)
    }
    return (clip.position - before) / 1000.0
  }

  /** Time for the player's own thread to do what it was told. */
  private fun pass() = repeat(20) {
    shadowOf(Looper.getMainLooper()).idleFor(Duration.ofMillis(20))
    Thread.sleep(5)
  }

  /** On its own, so that nothing of it is left on the stack. */
  private fun shown(into: View): List<WeakReference<Any>> {
    val heard = Heard()
    clip.start(into, heard)
    return listOf(WeakReference(into), WeakReference(heard))
  }

  @Test
  fun `detached, it holds nothing of the window it was in`() {
    for (view in listOf<(Context) -> View>(::TextureView, ::SurfaceView)) {
      val gone = shown(view(context))
      clip.detach()
      until("its view and its listener are let go") {
        Runtime.getRuntime().gc()
        gone.all { it.get() == null }
      }
    }
  }

  private companion object {
    const val LENGTH_MS = 10_000L
  }
}
