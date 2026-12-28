// Pulls evenly spaced frames out of a video with macOS's own decoder. Called by frames.mjs.
import AVFoundation
import AppKit
let a = CommandLine.arguments, n = Int(a[3])!
let asset = AVURLAsset(url: URL(fileURLWithPath: a[1]))
let g = AVAssetImageGenerator(asset: asset)
g.appliesPreferredTrackTransform = true
g.requestedTimeToleranceBefore = .zero
g.requestedTimeToleranceAfter = .zero
// use the picture's own length: the sound track is often longer
let track = try await asset.loadTracks(withMediaType: .video)[0]
let end = CMTimeGetSeconds(try await track.load(.timeRange).end) - 1 / Double(try await track.load(.nominalFrameRate))
for i in 0..<n {
  let t = CMTime(seconds: end * Double(i) / Double(max(1, n - 1)), preferredTimescale: 600)
  let image = try await g.image(at: t).image
  let jpg = NSBitmapImageRep(cgImage: image).representation(using: .jpeg, properties: [.compressionFactor: 0.95])!
  try jpg.write(to: URL(fileURLWithPath: a[2] + String(format: "/%04d.jpg", i + 1)))
}
