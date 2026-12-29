/// The section of a video that is watched slowly, as the server read it from the file: seconds of what is played.
public struct SlowMotion: Hashable, Sendable {
  public let rate: Double
  public let start: Double
  public let end: Double

  /// Nil for what cannot be played.
  public init?(rate: Double, start: Double, end: Double) {
    guard rate > 0, rate < 1, start >= 0, end > start, end.isFinite else { return nil }
    self.rate = rate
    self.start = start
    self.end = end
  }

  private static let ramp = 0.2

  /// The speed at `time`: 1 outside the section, easing in and out at its ends. The web and Android do the same.
  public func rate(at time: Double) -> Double {
    let ramp = min(Self.ramp, (end - start) / 3)
    // A trim that cut into the section starts it slow.
    let fromStart = start == 0 ? 1 : (time - start) / ramp
    let slowness = min(max(min(fromStart, (end - time) / ramp), 0), 1)
    return 1 - (1 - rate) * slowness
  }
}
