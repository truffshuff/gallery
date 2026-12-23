import XCTest

final class UIT: XCTestCase {
  private func start() -> (XCUIApplication, XCUIElement) {
    let app = XCUIApplication(); app.launch()
    let f = app.descendants(matching: .any).matching(NSPredicate(format: "elementType == 52 OR elementType == 49")).firstMatch
    XCTAssertTrue(f.waitForExistence(timeout: 20)); f.tap(); sleep(1)
    app.typeText("At the lake"); sleep(1)
    return (app, f)
  }
  private func check(_ app: XCUIApplication, _ f: XCUIElement) {
    sleep(2)
    print("PROBE ui value \(String(describing: f.value).debugDescription) keyboards \(app.keyboards.count) \(app.staticTexts["saved"].label.debugDescription)")
    XCTAssertEqual(app.keyboards.count, 0); XCTAssertEqual(f.value as? String, "At the lake"); XCTAssertEqual(app.staticTexts["saved"].label, "saved:At the lake")
  }
  func testTypedReturn() { let (app, f) = start(); app.typeText("\n"); check(app, f) }
  func testDoneKey() {
    let (app, f) = start()
    let keys = app.keyboards.buttons.allElementsBoundByIndex.map(\.label); print("PROBE keys \(keys)")
    guard let done = app.keyboards.buttons.allElementsBoundByIndex.first(where: { ["done", "return"].contains($0.label.lowercased()) }) else { return XCTFail("no Done key") }
    done.tap(); check(app, f)
  }
  func testPullDown() {
    let (app, f) = start()
    app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.35)).press(forDuration: 0.05, thenDragTo: app.coordinate(withNormalizedOffset: CGVector(dx: 0.5, dy: 0.98)))
    check(app, f)
  }
}
