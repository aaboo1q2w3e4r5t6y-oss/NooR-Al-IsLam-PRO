const fs = require('fs');
const mf = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(mf, 'utf8');
const perms = ['INTERNET','ACCESS_NETWORK_STATE','RECORD_AUDIO','MODIFY_AUDIO_SETTINGS','CAMERA','POST_NOTIFICATIONS','ACCESS_FINE_LOCATION','ACCESS_COARSE_LOCATION','VIBRATE','WAKE_LOCK','FOREGROUND_SERVICE','FOREGROUND_SERVICE_MEDIA_PLAYBACK','SCHEDULE_EXACT_ALARM','USE_EXACT_ALARM','RECEIVE_BOOT_COMPLETED','READ_EXTERNAL_STORAGE','WRITE_EXTERNAL_STORAGE'];
const add = perms.filter(p => !x.includes('android.permission.' + p + '"'))
  .map(p => p === 'READ_EXTERNAL_STORAGE' ? `    <uses-permission android:name="android.permission.${p}" android:maxSdkVersion="32" />` : p === 'WRITE_EXTERNAL_STORAGE' ? `    <uses-permission android:name="android.permission.${p}" android:maxSdkVersion="28" />` : `    <uses-permission android:name="android.permission.${p}" />`).join('\n');
x = x.replace('</manifest>', add + '\n    <uses-feature android:name="android.hardware.microphone" android:required="false" />\n    <uses-feature android:name="android.hardware.camera" android:required="false" />\n    <uses-feature android:name="android.hardware.location.gps" android:required="false" />\n    <uses-feature android:name="android.hardware.sensor.compass" android:required="false" />\n</manifest>');
x = x.replace('<application', '<application android:usesCleartextTraffic="true"');
fs.writeFileSync(mf, x);
const vg = 'android/variables.gradle';
let v = fs.readFileSync(vg, 'utf8').replace(/minSdkVersion = \d+/, 'minSdkVersion = 26');
fs.writeFileSync(vg, v);
console.log('android patched');
