/* Revora iPhone / iPad shell.
   A minimal SwiftUI app that shows the bundled Revora web app in a WKWebView.
   The Web/ folder (index.html + assets) is copied in by ios/prepare-web.sh before the build. */
import SwiftUI
import WebKit
import UIKit

@main
struct RevoraApp: App {
    var body: some Scene {
        WindowGroup {
            RevoraWebView()
                .ignoresSafeArea(.all)
                .background(Color(red: 245.0 / 255.0, green: 242.0 / 255.0, blue: 233.0 / 255.0))
        }
    }
}

struct RevoraWebView: UIViewRepresentable {
    func makeCoordinator() -> Coordinator {
        Coordinator()
    }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        config.websiteDataStore = .default()
        config.allowsInlineMediaPlayback = true
        config.mediaTypesRequiringUserActionForPlayback = []
        config.defaultWebpagePreferences.allowsContentJavaScript = true
        /* Backup & sync: the web app hands a backup JSON file to the native share sheet. */
        config.userContentController.add(context.coordinator, name: "revoraSave")

        let webView = WKWebView(frame: .zero, configuration: config)
        webView.navigationDelegate = context.coordinator
        webView.uiDelegate = context.coordinator
        webView.isOpaque = false
        let paper = UIColor(red: 245.0 / 255.0, green: 242.0 / 255.0, blue: 233.0 / 255.0, alpha: 1.0)
        webView.backgroundColor = paper
        webView.scrollView.backgroundColor = paper
        webView.scrollView.keyboardDismissMode = .interactive
        webView.allowsBackForwardNavigationGestures = false

        /* Folder reference: the whole Web/ directory is copied into the app bundle. */
        let index = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "Web")
            ?? Bundle.main.url(forResource: "index", withExtension: "html")
        if let indexURL = index {
            let accessDir = Bundle.main.url(forResource: "Web", withExtension: nil) ?? indexURL.deletingLastPathComponent()
            webView.loadFileURL(indexURL, allowingReadAccessTo: accessDir)
        }
        return webView
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKNavigationDelegate, WKUIDelegate, WKScriptMessageHandler {
        func webView(_ webView: WKWebView,
                     decidePolicyFor navigationAction: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            guard let url = navigationAction.request.url else {
                decisionHandler(.allow)
                return
            }
            let scheme = url.scheme?.lowercased() ?? ""
            /* The bundled app itself: allow local files and in-page hash navigation. */
            if url.isFileURL || scheme == "about" {
                decisionHandler(.allow)
                return
            }
            /* Links to the web (downloads, GitHub, docs) open in Safari. */
            if scheme == "http" || scheme == "https" {
                if navigationAction.navigationType == .linkActivated || navigationAction.targetFrame == nil {
                    UIApplication.shared.open(url, options: [:], completionHandler: nil)
                    decisionHandler(.cancel)
                    return
                }
                UIApplication.shared.open(url, options: [:], completionHandler: nil)
                decisionHandler(.cancel)
                return
            }
            /* Other schemes such as mailto: hand over to the system. */
            UIApplication.shared.open(url, options: [:], completionHandler: nil)
            decisionHandler(.cancel)
        }

        /* "Download backup" in the iPhone app: write the file to temp storage and open the share sheet,
           so the learner can save it to Files, AirDrop it or send it to another device. */
        func userContentController(_ userContentController: WKUserContentController, didReceive message: WKScriptMessage) {
            guard message.name == "revoraSave",
                  let body = message.body as? [String: Any],
                  let text = body["text"] as? String else { return }
            let rawName = (body["filename"] as? String) ?? "revora-backup.json"
            let safeName = rawName
                .replacingOccurrences(of: "/", with: "-")
                .replacingOccurrences(of: "\\", with: "-")
            let name = safeName.isEmpty ? "revora-backup.json" : safeName
            let url = FileManager.default.temporaryDirectory.appendingPathComponent(name)
            do {
                try text.write(to: url, atomically: true, encoding: .utf8)
            } catch {
                return
            }
            DispatchQueue.main.async {
                let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
                guard let window = scenes.flatMap({ $0.windows }).first(where: { $0.isKeyWindow }),
                      var top = window.rootViewController else {
                    try? FileManager.default.removeItem(at: url)
                    return
                }
                while let presented = top.presentedViewController { top = presented }
                let share = UIActivityViewController(activityItems: [url], applicationActivities: nil)
                share.completionWithItemsHandler = { _, _, _, _ in
                    try? FileManager.default.removeItem(at: url)
                }
                if let pop = share.popoverPresentationController {
                    pop.sourceView = top.view
                    pop.sourceRect = CGRect(x: top.view.bounds.midX, y: top.view.bounds.midY, width: 0, height: 0)
                }
                top.present(share, animated: true, completion: nil)
            }
        }

        /* target=_blank links open in Safari instead of spawning a blank web view. */
        func webView(_ webView: WKWebView,
                     createWebViewWith configuration: WKWebViewConfiguration,
                     for navigationAction: WKNavigationAction,
                     windowFeatures: WKWindowFeatures) -> WKWebView? {
            if let url = navigationAction.request.url, let scheme = url.scheme?.lowercased(),
               scheme == "http" || scheme == "https" {
                UIApplication.shared.open(url, options: [:], completionHandler: nil)
            }
            return nil
        }
    }
}
