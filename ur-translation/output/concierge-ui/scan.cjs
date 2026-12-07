// stage-5 mechanical scan of a stage file's strings against the pack. usage: node scan.cjs <stage.json>
const fs=require('fs');const path=require('path');
const pack=JSON.parse(fs.readFileSync(path.join(__dirname,'pack.json'),'utf8'));
const s=JSON.parse(fs.readFileSync(path.join(__dirname,process.argv[2]),'utf8'));
const str=s.strings||s;const bad=[];
const FORB=[0x064A,0x0643,0x0629,0x0647,0x0649,0x0623,0x0625,0x06C3,0x00A0,0x200B,0x200C,0x200D,0x200E,0x200F,0x0650,0x06C2];
const ph=t=>(t.match(/\{[a-z]+\}/g)||[]).sort().join(',');
const keys=pack.keys.map(k=>k.key);
if(Object.keys(str).length!==42||keys.some(k=>!(k in str)))bad.push('key set');
for(const k of pack.keys){const u=str[k.key];if(typeof u!=='string'){bad.push(k.key+' missing');continue;}
 for(const ch of u){const c=ch.codePointAt(0);if(FORB.includes(c)||(c>=0x06F0&&c<=0x06F9)||(c>=0x0660&&c<=0x0669))bad.push(k.key+' U+'+c.toString(16));}
 if(ph(u)!==ph(k.en))bad.push(k.key+' placeholders');
 if(u.endsWith('…')!==k.en.endsWith('…'))bad.push(k.key+' ellipsis');
 if(/\.\.\./.test(u))bad.push(k.key+' three dots');
 const enStop=/[.?]$/.test(k.en), urStop=/[۔؟]$/.test(u);if(enStop!==urStop)bad.push(k.key+' final stop');
 if(/[؀-ۿ][.,?;]/.test(u)||/["'«»]/.test(u))bad.push(k.key+' punctuation');
 const latin=(u.replace(/\{[a-z]+\}/g,'').match(/[A-Za-z]+/g)||[]).filter(w=>!['Anthropic','PDF'].includes(w));if(latin.length)bad.push(k.key+' latin '+latin);
 if(/Google|WhatsApp/.test(u))bad.push(k.key+' brand');
 if(/\s$|^\s|  /.test(u))bad.push(k.key+' spacing');
 if(/(^|\s)(تم|تمہارا|تیرا)(\s|$)/.test(u))bad.push(k.key+' address');
}
if(!/میرے محفوظ کردہ مقامات/.test(str['trip.save']))bad.push('trip.save list name');
if(!/آپ کے محفوظ کردہ مقامات/.test(str['trip.saved']))bad.push('trip.saved list name');
const all=Object.values(str).join('');if(!all.includes('ی')||!all.includes('ک'))bad.push('required letters absent');
console.log(bad.length?bad:'CLEAN: 42 keys');process.exit(bad.length?1:0);
