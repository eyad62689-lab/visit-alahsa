// builds the blind reader input from a stage file: Urdu only, no source text.
const fs=require('fs');const path=require('path');
const [,, stageFile, outFile]=process.argv;
const s=JSON.parse(fs.readFileSync(path.join(__dirname,stageFile),'utf8')).strings;
const fill=t=>t.replace('{km}','12').replace('{min}','18').replace('{n}','3');
const order=[
['advisor.chip4','VISIBLE in the chat panel of the bird helper: a suggestion button; pressing it sends its text as your own question'],
['advisor.notice','VISIBLE: small note under the message box of the chat'],
['advisor.stSearch','VISIBLE for a moment while you wait for an answer: a short status line (one of four)'],
['advisor.stPlace','(second status line)'],
['advisor.stRoute','(third status line)'],
['advisor.stPlan','(fourth status line)'],
['advisor.ext','VISIBLE inside an answer: a small tag standing before one piece of information'],
['advisor.extLink','NOT VISIBLE (screen reader only): read out after a link inside an answer'],
['advisor.reduced','VISIBLE only on some days: a notice in the chat'],
['trip.title','VISIBLE: heading of a second panel that opens beside the chat'],
['trip.empty','VISIBLE in that panel when it is still empty'],
['trip.shared','VISIBLE only in one case: a notice at the top of the panel, followed by two buttons'],
['trip.useShared','(first of the two buttons)'],
['trip.keepMine','(second of the two buttons)'],
['trip.date','VISIBLE: label of a date field at the top of the panel'],
['trip.day','VISIBLE: heading of a section (example number filled in)'],
['trip.stops','VISIBLE under that heading (example number)'],
['trip.drive','VISIBLE under that heading (example numbers)'],
['trip.mins','VISIBLE on each item of the list in that section (example number)'],
['trip.book','VISIBLE on some items: small label followed by a link'],
['trip.leg','VISIBLE between two items of the list (example numbers)'],
['trip.up','Small arrow button on an item (its name)'],
['trip.down','Small arrow button on an item (its name)'],
['trip.remove','Small × button on an item (its name)'],
['trip.updating','VISIBLE for a moment after you press one of those three buttons'],
['trip.map','VISIBLE button under the list'],
['trip.mapHide','(the same button after it was pressed)'],
['trip.gmaps','VISIBLE link under the list'],
['trip.google','VISIBLE: small note under the list'],
['trip.verify','VISIBLE: second small note'],
['trip.pdf','VISIBLE: row of buttons at the bottom of the panel (1 of 6)'],
['trip.share','(button 2 of 6)'],
['trip.copied','VISIBLE for a moment after pressing button 2'],
['trip.wa','(button 3 of 6)'],
['trip.ics','(button 4 of 6)'],
['trip.save','(button 5 of 6)'],
['trip.saved','VISIBLE for a moment after pressing button 5 (example number)'],
['trip.clear','(button 6 of 6)'],
['trip.clearAsk','Question that pops up after pressing button 6'],
['trip.stored','VISIBLE: small note at the very bottom of the panel'],
['trip.card','VISIBLE on another page of the site, the page titled «میرے محفوظ کردہ مقامات»: a card'],
['trip.cardOpen','(button on that card)'],
];
if(order.length!==42||new Set(order.map(o=>o[0])).size!==42)throw new Error('order');
let out='A travel website about a region has a chat helper shown as a small bird, and a second panel that opens beside the chat. Below is every new text of the two, in the order and place a visitor meets it.\n';
order.forEach(([k,where],i)=>{if(!(k in s))throw new Error(k);out+=`\n${i+1}. [${where}]\n${k==='trip.mins'?s[k].replace('{n}','45'):fill(s[k])}\n`;});
if(/[A-Za-z]{3,}/.test(out.split('\n').filter(l=>!l.startsWith('A travel')&&!/^\d+\. \[/.test(l)).join('\n').replace(/Anthropic|PDF/g,'')))throw new Error('latin leak');
fs.writeFileSync(path.join(__dirname,outFile),out);
console.log('written',order.length);
