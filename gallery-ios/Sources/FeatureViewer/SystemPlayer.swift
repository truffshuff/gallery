#if canImport(UIKit)
import AVFoundation
import CoreModel
import GalleryImages
import Photos
import UIDesign
import UIKit

/// AVPlayer. Its layer is shown by whoever has it.
@MainActor public final class SystemPlayer: ViewerPlayer {
  public var onEvent: (PlayerEvent) -> Void = { _ in }
  public var isMuted: Bool {
    get { player.isMuted }
    set { player.isMuted = newValue }
  }

  public var loops = false
  public let layer = AVPlayerLayer()
  private let player = AVPlayer()
  private var video: PlayableVideo?
  private var watches: [NSKeyValueObservation] = []
  private var ticks: Any?
  private var ends: (any NSObjectProtocol)?
  private var slowing: Task<Void, Never>?
  private var slowTicks: Any?

  public init() {
    layer.player = player
    layer.videoGravity = .resizeAspectFill
    player.automaticallyWaitsToMinimizeStalling = true
    player.allowsExternalPlayback = false
    player.actionAtItemEnd = .pause
  }

  public func load(_ video: PlayableVideo) {
    forget()
    self.video = video
    let item = AVPlayerItem(asset: video.asset)
    watches = [
      item.observe(\.status) { [weak self] item, _ in
        let status = item.status, seconds = item.duration.seconds
        Task { @MainActor in
          switch status {
          case .readyToPlay: self?.onEvent(.ready(duration: seconds))
          case .failed: self?.onEvent(.failed)
          default: break
          }
        }
      },
      player.observe(\.timeControlStatus) { [weak self] player, _ in
        let status = player.timeControlStatus
        Task { @MainActor in
          switch status {
          case .playing: self?.onEvent(.playing)
          case .paused: self?.paused()
          default: break
          }
        }
      }
    ]
    ends = NotificationCenter.default.addObserver(forName: AVPlayerItem.didPlayToEndTimeNotification, object: item, queue: .main)
    { [weak self] _ in
      MainActor.assumeIsolated { self?.ended() }
    }
    ticks = player.addPeriodicTimeObserver(forInterval: CMTime(value: 1, timescale: 10), queue: .main) { [weak self] time in
      MainActor.assumeIsolated { self?.onEvent(.at(time.seconds)) }
    }
    player.replaceCurrentItem(with: item)
    if let slowMotion = video.slowMotion {
      slowing = Task { [weak self] in
        guard let slow = await slowMotion(), !Task.isCancelled else { return }
        self?.play(slowly: slow)
      }
    }
  }

  /// Told of the time more often too: a tenth of a second lasts almost a second when it is slow.
  private func play(slowly slow: SlowMotion) {
    // The sound gets deeper, as in Photos: kept at its pitch, it is garbled this slow.
    player.currentItem?.audioTimePitchAlgorithm = .varispeed
    slowTicks = player.addPeriodicTimeObserver(forInterval: CMTime(value: 1, timescale: 60), queue: .main) { [weak self] time in
      MainActor.assumeIsolated {
        guard let self else { return }
        self.onEvent(.at(time.seconds))
        let volume = Float(slow.volume(at: time.seconds))
        if self.player.volume != volume { self.player.volume = volume }
        let rate = Float(slow.rate(at: time.seconds))
        // A rate starts a player that is paused.
        if self.player.timeControlStatus != .paused, abs(self.player.rate - rate) > 0.001 { self.player.rate = rate }
      }
    }
  }

  private var isOver = false

  private func ended() {
    if loops {
      player.seek(to: .zero, toleranceBefore: .zero, toleranceAfter: .zero)
      player.play()
    } else {
      isOver = true
      onEvent(.ended)
    }
  }

  /// At its end it pauses by itself, which is told as the end.
  private func paused() {
    if isOver || loops && player.currentTime() >= (player.currentItem?.duration ?? .positiveInfinity) { return }
    onEvent(.paused)
  }

  public func play() {
    isOver = false
    player.play()
  }

  public func pause() { player.pause() }

  public func seek(to seconds: Double) {
    isOver = false
    let near = CMTime(value: 1, timescale: 10)
    player.seek(to: CMTime(seconds: seconds, preferredTimescale: 600), toleranceBefore: near, toleranceAfter: near)
  }

  private func forget() {
    watches.forEach { $0.invalidate() }
    watches = []
    if let ticks { player.removeTimeObserver(ticks) }
    ticks = nil
    slowing?.cancel()
    slowing = nil
    if let slowTicks { player.removeTimeObserver(slowTicks) }
    slowTicks = nil
    if let ends { NotificationCenter.default.removeObserver(ends) }
    ends = nil
    isOver = false
  }

  public func close() {
    forget()
    player.pause()
    player.replaceCurrentItem(with: nil)
    layer.player = nil
    video = nil
  }
}

/// The audio session and the screen.
@MainActor public final class SystemSurroundings: PlaybackSurroundings {
  private var isActive = false

  public init() {}

  public func audio(_ sound: ViewerSound, active: Bool) {
    let session = AVAudioSession.sharedInstance()
    if active {
      // Only who turned the sound on hears it past the silent switch, and over somebody else's music.
      try? session.setCategory(sound == .on ? .playback : .ambient, mode: sound == .on ? .moviePlayback : .default)
      try? session.setActive(true)
      isActive = true
    } else if isActive {
      isActive = false
      try? session.setActive(false, options: .notifyOthersOnDeactivation)
    }
  }

  public func keepScreenOn(_ on: Bool) { KeepAwake.set(on, by: self) }
}

/// The photo library's Live Photo.
public struct LivePhotoBox: @unchecked Sendable {
  public let photo: PHLivePhoto
  public init(_ photo: PHLivePhoto) { self.photo = photo }
}
#endif
