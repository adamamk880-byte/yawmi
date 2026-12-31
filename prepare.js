// يضيف الأذونات وصوت الأذان، ويُشغَّل بعد: npx cap add android
const fs = require('fs');
const m = 'android/app/src/main/AndroidManifest.xml';
let x = fs.readFileSync(m, 'utf8');
const perms = ['INTERNET', 'POST_NOTIFICATIONS', 'RECEIVE_BOOT_COMPLETED', 'WAKE_LOCK', 'VIBRATE', 'USE_EXACT_ALARM', 'SCHEDULE_EXACT_ALARM'];
for (const p of perms) {
  if (x.includes(`android.permission.${p}"`)) continue;
  const max = p === 'SCHEDULE_EXACT_ALARM' ? ' android:maxSdkVersion="32"' : '';
  x = x.replace('</manifest>', `    <uses-permission android:name="android.permission.${p}"${max} />\n</manifest>`);
}
fs.writeFileSync(m, x);
if (fs.existsSync('adhan.mp3')) {
  fs.mkdirSync('android/app/src/main/res/raw', { recursive: true });
  fs.copyFileSync('adhan.mp3', 'android/app/src/main/res/raw/adhan.mp3');
  const h = 'www/index.html';
  const s = fs.readFileSync(h, 'utf8');
  if (!s.includes('window.ADHAN=1')) fs.writeFileSync(h, s.replace('</head>', () => '<script>window.ADHAN=1</script></head>'));
  console.log('adhan.mp3 added');
} else console.log('no adhan.mp3: default notification sound');
