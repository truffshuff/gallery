import XCTest

/// Throwaway: the pictures of the pull requests, and the album menu through the real screens.
final class ShotTests: XCTestCase {
  private var app = XCUIApplication()

  override func setUp() { continueAfterFailure = true }

  private func shot(_ name: String) {
    let out = ProcessInfo.processInfo.environment["OUT"] ?? NSTemporaryDirectory()
    try? XCUIScreen.main.screenshot().pngRepresentation.write(to: URL(fileURLWithPath: "\(out)/\(name).png"))
  }

  private func named(_ format: String, _ label: String, timeout: TimeInterval = 10) -> XCUIElement? {
    let all = app.descendants(matching: .any).matching(NSPredicate(format: format, label))
    _ = all.firstMatch.waitToExist(timeout: timeout)
    return all.allElementsBoundByIndex.last { $0.isHittable }
  }

  func testAlbumMenu() {
    app.launchArguments = ["-shell", "YES", "-spaceRole", "viewer"]
    app.launchWhole()
    named("label == %@", "Spaces")?.tap()
    guard let card = named("identifier == 'space' AND label CONTAINS %@", "The very long name of a space") else { return XCTFail("no space") }
    card.tap()
    _ = app.descendants(matching: .any).matching(identifier: "space-header").firstMatch.waitToExist(timeout: 10)
    settleScreen(2)
    shot("space")
    let all = app.buttons.matching(NSPredicate(format: "label BEGINSWITH[c] 'See all' OR label BEGINSWITH[c] 'Albums' OR label BEGINSWITH[c] 'All albums' OR label BEGINSWITH[c] 'Show all'")).allElementsBoundByIndex
    print("SHOTS all: \(all.map(\.label))")
    all.first { $0.isHittable }?.tap()
    guard let album = named("identifier == 'space-album' AND label CONTAINS %@", "Summer") ?? named("identifier == %@", "space-album") else {
      print(app.debugDescription)
      return XCTFail("no album")
    }
    settleScreen(2)
    album.press(forDuration: 0.9)
    settleScreen(2)
    shot("album-menu")
    guard let hide = named("label == %@", "Hide from my timeline", timeout: 5) else { return print("SHOTS no action") }
    hide.tap()
    settleScreen(3)
    shot("album-hidden")
    named("identifier == %@", "space-album")?.press(forDuration: 0.9)
    settleScreen(2)
    shot("album-menu-hidden")
  }

  func testDescription() {
    app.launchArguments = ["-big", "1"]
    app.launchWhole()
    settleScreen(3)
    app.coordinate(withNormalizedOffset: CGVector(dx: 0.3, dy: 0.3)).tap()
    XCTAssertTrue(app.buttons["Details"].waitToExist(timeout: 10))
    app.buttons["Details"].firstMatch.tap()
    settleScreen(2)
    let field = app.textViews.firstMatch.exists ? app.textViews.firstMatch : app.textFields.firstMatch
    guard field.waitToExist(timeout: 5) else { print(app.debugDescription); return XCTFail("no field") }
    field.tap()
    app.typeText("At the lake")
    settleScreen(1)
    shot("description-typing")
    app.typeText("\n")
    settleScreen(2)
    shot("description-done")
    print("SHOTS value: \(String(describing: field.value)) keyboard \(app.keyboards.count)")
    XCTAssertEqual(app.keyboards.count, 0, "the keyboard went")
  }
}
