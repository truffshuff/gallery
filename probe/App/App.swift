import SwiftUI
import UIKit

@MainActor final class Events { static var all: [String] = []; static func add(_ s: String) { all.append(s); print("PROBE \(s)") } }

func endedByReturn(_ old: String, _ new: String) -> String? {
  let before = Array(old), after = Array(new)
  func isLine(_ c: Character) -> Bool { c == "\n" }
  guard after.count(where: isLine) == before.count(where: isLine) + 1 else { return nil }
  var start = 0
  while start < before.count, start < after.count, before[start] == after[start] { start += 1 }
  var end = 0
  while end < before.count - start, end < after.count - start, before[before.count - 1 - end] == after[after.count - 1 - end] { end += 1 }
  let typed = after[start..<(after.count - end)]
  guard typed.last == "\n" else { return nil }
  // Return over a selection keeps what was selected, as a Done key does.
  if typed.count == 1 { return old }
  return String(after[..<(after.count - end - 1)] + after[(after.count - end)...])
}

/// The description field as in DescriptionPart.
struct Field: View {
  @State private var text = ""
  @State private var saved = "-"
  @FocusState private var focused: Bool
  var body: some View {
    List {
      Section {
        TextField("Description", text: $text, axis: .vertical)
          .focused($focused).submitLabel(.done)
          .onSubmit { Events.add("submit"); focused = false }
          .onChange(of: text) { old, new in
            Events.add("text \(old.debugDescription) -> \(new.debugDescription) focused \(focused)")
            guard focused, let kept = endedByReturn(old, new) else { return }
            text = kept
            focused = false
          }
          .onChange(of: focused) { _, on in Events.add("focused \(on)"); if !on { saved = text; Events.add("save \(text.debugDescription)") } }
      }
      Text("saved:" + saved).accessibilityIdentifier("saved")
      ForEach(0..<40, id: \.self) { Text("row \($0)") }
    }
    .scrollDismissesKeyboard(.interactively)
  }
}

@main struct Main: App { var body: some Scene { WindowGroup { Field() } } }
