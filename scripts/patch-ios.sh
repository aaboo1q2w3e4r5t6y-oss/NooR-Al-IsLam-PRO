#!/bin/bash
set -e
PL=ios/App/App/Info.plist
pb(){ /usr/libexec/PlistBuddy -c "$1" "$PL" 2>/dev/null || true; }
pb "Add :NSMicrophoneUsageDescription string للبحث الصوتي والتسجيل"
pb "Add :NSCameraUsageDescription string للكاميرا"
pb "Add :NSLocationWhenInUseUsageDescription string لحساب مواقيت الصلاة واتجاه القبلة"
pb "Add :NSLocationAlwaysAndWhenInUseUsageDescription string لحساب مواقيت الصلاة واتجاه القبلة"
pb "Add :NSMotionUsageDescription string لبوصلة القبلة"
pb "Add :UIBackgroundModes array"
pb "Add :UIBackgroundModes:0 string audio"
pb "Add :UIBackgroundModes:1 string fetch"
pb "Add :UIBackgroundModes:2 string remote-notification"
sed -i '' 's/IPHONEOS_DEPLOYMENT_TARGET = [0-9.]*;/IPHONEOS_DEPLOYMENT_TARGET = 16.0;/g' ios/App/App.xcodeproj/project.pbxproj
sed -i '' "s/platform :ios, '[0-9.]*'/platform :ios, '16.0'/" ios/App/Podfile
echo ios patched
