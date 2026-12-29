import CoreHTTP
import CoreModel

extension SceneCalls {
  /// Nil for an ordinary video, and on servers from before it.
  public func slowMotion(of video: RemoteId) async throws -> SlowMotion? {
    let asset: WireSlowAsset = try await caller.fetch(ApiRequest(method: "GET", path: ["assets", video.description]))
    return asset.slowMotion.flatMap { SlowMotion(rate: $0.rate, start: $0.startTime, end: $0.endTime) }
  }
}

private struct WireSlowAsset: Decodable {
  struct Section: Decodable {
    var rate: Double
    var startTime: Double
    var endTime: Double
  }

  var slowMotion: Section?

  enum CodingKeys: CodingKey { case slowMotion }

  init(from decoder: any Decoder) throws {
    slowMotion = try? decoder.container(keyedBy: CodingKeys.self).decodeIfPresent(Section.self, forKey: .slowMotion)
  }
}
