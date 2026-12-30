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

  /// Apple's own volumes, the same at every slow speed.
  private static let changingVolume = 0.15
  private static let slowVolume = 0.25

  /// The speed at `time`. It changes at once: AVPlayer stops for a moment at each change, so easing would freeze the
  /// picture. The web and Android do the same.
  public func rate(at time: Double) -> Double { slowness(at: time) < 0.5 ? 1 : rate }

  /// The share of the volume at `time`: quieter in the section, and quietest while the speed changes.
  public func volume(at time: Double) -> Double {
    let slowness = slowness(at: time)
    return slowness < 0.5
      ? 1 - (1 - Self.changingVolume) * 2 * slowness
      : Self.changingVolume + (Self.slowVolume - Self.changingVolume) * (2 * slowness - 1)
  }

  private func slowness(at time: Double) -> Double {
    let ramp = min(Self.ramp, (end - start) / 3)
    // A trim that cut into the section starts it slow.
    let fromStart = start == 0 ? 1 : (time - start) / ramp
    return min(max(min(fromStart, (end - time) / ramp), 0), 1)
  }
}
