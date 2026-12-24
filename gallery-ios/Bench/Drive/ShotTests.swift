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
    app.launchArguments = ["-shell", "YES"]
    app.launchWhole()
    named("label == %@", "Spaces")?.tap()
    let cards = app.descendants(matching: .any).matching(NSPredicate(format: "identifier == 'space' AND label BEGINSWITH 'Family'"))
    XCTAssertTrue(cards.firstMatch.waitToExist(timeout: 10), "no space")
    for _ in 0..<4 where !cards.firstMatch.isHittable { app.swipeUp() }
    settleScreen(1)
    cards.firstMatch.tap()
    let all = app.buttons["all-albums"].firstMatch
    guard all.waitToExist(timeout: 15) else { print(app.debugDescription); return XCTFail("no list of albums") }
    all.tap()
    guard let album = named("identifier == %@", "space-album") else { print(app.debugDescription); return XCTFail("no album") }
    settleScreen(2)
    shot("albums")
    let name = album.label
    album.press(forDuration: 0.9)
    settleScreen(2)
    shot("album-menu")
    guard let hide = named("label == %@", "Hide this album from my timeline", timeout: 5) else { print(app.debugDescription); return XCTFail("no action") }
    hide.tap()
    settleScreen(3)
    shot("album-hidden")
    guard let again = named("identifier == 'space-album' AND label BEGINSWITH %@", name) else { return XCTFail("the album went") }
    XCTAssertEqual(again.value as? String, "Hidden from your timeline", "marked as hidden")
    again.press(forDuration: 0.9)
    settleScreen(2)
    shot("album-menu-hidden")
    let show = named("label == %@", "Show this album in my timeline", timeout: 5)
    XCTAssertNotNil(show, "the menu offers to show it again")
    show?.tap()
    settleScreen(2)
    shot("album-shown-again")
    guard let back = named("identifier == 'space-album' AND label BEGINSWITH %@", name) else { return XCTFail("the album went") }
    XCTAssertEqual(back.value as? String ?? "", "", "no longer marked hidden")
    back.tap()
    let menu = app.buttons["space-album-menu"].firstMatch
    guard menu.waitToExist(timeout: 10) else { print(app.debugDescription); return XCTFail("no menu on the album's page") }
    menu.tapWhenStill()
    let mine = named("label == %@", "Hide this album from my timeline", timeout: 10)
    settleScreen(2)
    shot("page-menu")
    guard let mine else { print(app.debugDescription); return XCTFail("no action on the album's page") }
    mine.tap()
    settleScreen(2)
    shot("page-hidden")
    menu.tapWhenStill()
    XCTAssertNotNil(named("label == %@", "Show this album in my timeline", timeout: 10), "the page offers to show it again")
  }

  private func openDescription() -> XCUIElement? {
    for n in [4, 5, 7, 8, 10, 11, 13, 1] {
      app = XCUIApplication()
      app.launchArguments = ["-show", "\(n)", "-reduced", "1"]
      app.launchWhole()
      guard app.buttons["Details"].waitToExist(timeout: 60) else { continue }
      app.buttons["Details"].firstMatch.tap()
      settleScreen(2)
      let field = app.descendants(matching: .any).matching(NSPredicate(format: "label == 'Description' AND (elementType == 52 OR elementType == 49)")).firstMatch
      if field.waitToExist(timeout: 4), field.isEnabled { print("SHOTS photo \(n)"); return field }
      app.terminate()
    }
    return nil
  }

  func testDescription() {
    guard let field = openDescription() else { print(app.debugDescription); return XCTFail("no field") }
    field.tap()
    settleScreen(1)
    app.typeText("At the lake")
    settleScreen(1)
    shot("description-typing")
    let done = app.keyboards.buttons.allElementsBoundByIndex.first { ["done", "return"].contains($0.label.lowercased()) }
    print("SHOTS key \(done?.label ?? "none")")
    if let done { done.tap() } else { app.typeText("\n") }
    settleScreen(2)
    shot("description-done")
    print("SHOTS value \(String(describing: field.value).debugDescription) keyboards \(app.keyboards.count)")
    XCTAssertEqual(app.keyboards.count, 0, "the keyboard went")
    XCTAssertEqual(field.value as? String, "At the lake", "no line was added")
  }
}
