// Build check: every beat title in main.js must be a question (ends with ?).
const fs=require('fs'),path=require('path');
const src=fs.readFileSync(path.join(__dirname,'..','main.js'),'utf8');
const titles=[...src.matchAll(/\{\s*id:\s*'([a-z]+)',\s*title:\s*'((?:[^'\\]|\\.)*)'/g)];
if(titles.length<10){console.error('WHYCHAIN FAIL: found only '+titles.length+' beats');process.exit(1)}
const bad=titles.filter(t=>!t[2].trim().endsWith('?'));
if(bad.length){console.error('WHYCHAIN FAIL: no question mark: '+bad.map(b=>b[1]+' "'+b[2]+'"').join('; '));process.exit(1)}
console.log('WHYCHAIN OK: '+titles.length+' beat titles, all questions');
