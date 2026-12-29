package de.opennoodle.gallery.core.rest.extras

import de.opennoodle.gallery.core.http.ApiRequest
import de.opennoodle.gallery.core.http.Most
import de.opennoodle.gallery.core.model.RemoteId
import de.opennoodle.gallery.core.model.SlowMotion
import de.opennoodle.gallery.core.rest.ApiCaller
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.doubleOrNull

/** How a video is watched, from `GET /assets/{id}`. Null for an ordinary one, and on servers from before it. */
suspend fun slowMotionOf(caller: ApiCaller, video: RemoteId): SlowMotion? =
  slowMotionIn(caller.transport.execute(ApiRequest("GET", listOf("assets", "$video"), most = Most.ONE)))

internal fun slowMotionIn(text: String): SlowMotion? {
  val json = runCatching { ApiCaller.json.parseToJsonElement(text) }.getOrNull() as? JsonObject
  val section = json?.get("slowMotion") as? JsonObject ?: return null
  fun number(name: String) = (section[name] as? JsonPrimitive)?.doubleOrNull
  return SlowMotion(number("rate") ?: return null, number("startTime") ?: return null, number("endTime") ?: return null).takeIf { it.isPlayable }
}
