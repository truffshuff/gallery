import SwiftUI
import XCTest
@testable import Probe

@MainActor final class U: XCTestCase {
  private func run(_ pause: Double) async throws {
    let scene = try XCTUnwrap(UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }.first)
    let window = UIWindow(windowScene: scene)
    window.rootViewController = UIHostingController(rootView: Field())
    window.makeKeyAndVisible()
    func field(_ view: UIView) -> UITextView? { view as? UITextView ?? view.subviews.lazy.compactMap(field).first }
    for _ in 0..<300 where field(window) == nil { try await Task.sleep(for: .seconds(0.01)) }
    let f = try XCTUnwrap(field(window))
    Events.all = []
    print("PROBE == pause \(pause)")
    XCTAssertTrue(f.becomeFirstResponder())
    if pause > 0 { try await Task.sleep(for: .seconds(pause)) }
    f.insertText("Lake")
    if pause > 0 { try await Task.sleep(for: .seconds(pause)) }
    f.insertText("\n")
    try await Task.sleep(for: .seconds(2))
    print("PROBE end: responder \(f.isFirstResponder) text \(f.text.debugDescription)")
    XCTAssertFalse(f.isFirstResponder)
    XCTAssertEqual(f.text, "Lake")
    window.isHidden = true
  }
  func testAtOnce() async throws { try await run(0) }
  func testSpaced() async throws { try await run(0.5) }
}
