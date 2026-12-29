package de.opennoodle.gallery.core.rest.extras

import de.opennoodle.gallery.core.model.SlowMotion
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

class SlowMotionsTest {
  @Test
  fun theSectionTheServerNames() =
    assertEquals(SlowMotion(0.125, 1.5, 8.5), slowMotionIn("""{"id":"a","slowMotion":{"rate":0.125,"startTime":1.5,"endTime":8.5}}"""))

  @Test
  fun nothingFromAnOlderServerOrWhatCannotBeRead() {
    for (text in listOf("""{"id":"a"}""", """{"slowMotion":null}""", """{"slowMotion":{"rate":"x"}}""", """{"slowMotion":{"rate":0,"startTime":1,"endTime":2}}""", "[]", "no")) {
      assertNull(text, slowMotionIn(text))
    }
  }
}
