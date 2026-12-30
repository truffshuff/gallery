import CoreModel
import Testing

@Suite struct SlowMotionTests {
  @Test func slowInsideTheSectionOnly() throws {
    let slow = try #require(SlowMotion(rate: 0.125, start: 1.5, end: 8.5))
    #expect([0, 1.5, 5, 8.5, 10].map(slow.rate(at:)) == [1, 1, 0.125, 1, 1])
  }

  @Test func theSpeedChangesAtOnce() throws {
    let slow = try #require(SlowMotion(rate: 0.125, start: 1.5, end: 8.5))
    let rates = (0..<1000).map { slow.rate(at: Double($0) / 100) }
    #expect(zip(rates, rates.dropFirst()).filter { $0 != $1 }.map(\.1) == [0.125, 1])
  }

  @Test func quieterInTheSectionAndQuietestOnTheWay() throws {
    let slow = try #require(SlowMotion(rate: 0.125, start: 1.5, end: 8.5))
    for (time, volume) in [(0, 1), (1.6, 0.15), (5, 0.25), (8.4, 0.15), (10, 1)] {
      #expect(abs(slow.volume(at: time) - volume) < 1e-6)
    }
  }

  @Test func aShortSectionStillGetsSlow() throws {
    let slow = try #require(SlowMotion(rate: 0.25, start: 0.1, end: 0.4))
    #expect(slow.rate(at: 0.25) == 0.25)
  }

  @Test func aTrimIntoTheSectionStartsSlow() throws {
    let slow = try #require(SlowMotion(rate: 0.25, start: 0, end: 2))
    #expect(slow.rate(at: 0) == 0.25)
  }

  @Test func whatCannotBePlayedIsNone() {
    #expect(SlowMotion(rate: 0, start: 1, end: 2) == nil)
    #expect(SlowMotion(rate: 1, start: 1, end: 2) == nil)
    #expect(SlowMotion(rate: 0.25, start: 2, end: 2) == nil)
  }
}
