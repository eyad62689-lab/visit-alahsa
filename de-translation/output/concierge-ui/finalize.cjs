const fs=require('fs');const path=require('path');
const dir=__dirname, root=path.join(dir,'..','..');
const src=JSON.parse(fs.readFileSync(path.join(root,'..','docs','concierge','ui-strings.source.json'),'utf8'));
const fin=JSON.parse(fs.readFileSync(path.join(dir,'final.json'),'utf8'));
const out={};let bad=0;
for(const k of src.keys){const v=fin[k];if(typeof v!=='string'){console.log('MISSING',k);bad++;continue;}
 const ph=s=>(s.match(/\{[a-z]+\}/g)||[]).sort().join();
 if(ph(v)!==ph(src.en[k])){console.log('PH',k);bad++;}
 if(src.en[k].endsWith('…')!==v.endsWith('…')){console.log('ELL',k);bad++;}
 if(/[٠-٩۰-۹*_`\[\]<>]/.test(v)||/\.\.\./.test(v)){console.log('CHR',k);bad++;}
 out[k]=v;}
if(Object.keys(fin).length!==src.keys.length){console.log('EXTRA');bad++;}
if(bad) process.exit(1);
fs.writeFileSync(path.join(dir,'strings.json'),JSON.stringify(out,null,2)+'\n');
console.log('strings.json keys',Object.keys(out).length,'problems',bad);
if(process.argv[2]==='--memory'){
 const tmP=path.join(root,'memory','tm.json');const raw=fs.readFileSync(tmP,'utf8');
 const EOL=raw.includes('\r\n')?'\r\n':'\n';const tm=JSON.parse(raw);
 const before=tm.pairs.length;
 if(tm.pairs.some(p=>p.page==='concierge-ui')) throw new Error('already merged');
 for(const k of src.keys) tm.pairs.push({en:src.en[k],de:out[k],page:'concierge-ui',field:k,date:'2026-12-07'});
 const indent=(raw.match(/\n( +)"/)||[,'  '])[1].length;
 let txt=JSON.stringify(tm,null,indent); if(EOL==='\r\n') txt=txt.replace(/\n/g,'\r\n'); if(raw.endsWith(EOL)) txt+=EOL;
 fs.writeFileSync(tmP,txt);console.log('tm',before,'->',tm.pairs.length);
}
