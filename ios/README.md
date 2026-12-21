# Revora for iPhone and iPad (unsigned IPA)

This folder holds a small SwiftUI + WKWebView wrapper that loads the bundled Revora web app
from `Revora/Web/`. GitHub Actions builds it on a macOS runner and publishes `Revora.ipa`
to the rolling `app-latest` release.

## How the build works

1. `.github/workflows/ios.yml` runs `bash ios/prepare-web.sh` to copy `index.html` and `assets/`
   into `ios/Revora/Web/`.
2. It installs XcodeGen (`brew install xcodegen`) and runs `xcodegen generate` in `ios/`.
3. `xcodebuild` builds the app for `iphoneos` with code signing disabled.
4. `Payload/Revora.app` is zipped into `Revora.ipa` and uploaded to the `app-latest` pre-release.

To build locally on a Mac: `bash ios/prepare-web.sh && cd ios && xcodegen generate`, then open
`Revora.xcodeproj` or run the `xcodebuild` command from the workflow.

## Installing the IPA

The IPA is **unsigned**. It will not install by itself: use a sideloading tool such as
AltStore or Sideloadly with your own Apple ID / signing certificate. Apps signed with a free
Apple ID expire after 7 days. For a normal install without sideloading, use the web app at
https://revora-learn.vercel.app or add it to the Home Screen from Safari.

## Limits inside the wrapper

- Content, progress and settings are stored locally by the web app (no account is needed).
- `target=_blank` links and other websites open in Safari.
- Service-worker notifications are a browser feature; inside the app shell the in-app
  notification centre still works, but system notifications are not shown by WKWebView.
- Sign in with Apple, push notifications and background reminders are not part of this
  wrapper; they need a native implementation and a server with push credentials.
