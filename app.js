'use strict';
const $=id=>document.getElementById(id),k=DailyKit;
const fmt=n=>new Intl.NumberFormat('en',{maximumFractionDigits:8}).format(n);
const num=id=>{const s=$(id).value;if(!s.trim())throw Error('Enter a number in every field.');const n=Number(s);if(!Number.isFinite(n))throw Error('Enter valid numbers.');return n;};
function show(id,fn){try{$(id).textContent=fn();$(id).classList.remove('error');}catch(e){$(id).textContent=e.message;$(id).classList.add('error');}}
function form(id,out,fn){$(id).addEventListener('submit',e=>{e.preventDefault();show(out,fn);});}
form('percent-form','percent-result',()=>`${fmt(num('pct'))}% of ${fmt(num('base'))} = ${fmt(k.percent(num('pct'),num('base')))}`);
form('change-form','percent-result',()=>`Percentage change: ${fmt(k.change(num('old'),num('new')))}%`);
form('discount-form','discount-result',()=>{const price=num('price'),total=k.discount(price,num('off'));return `Final price: ${fmt(total)} · You save: ${fmt(price-total)}`;});
form('length-form','length-result',()=>`${fmt(num('length-value'))} ${$('from').value} ≈ ${fmt(k.convert(num('length-value'),$('from').value,$('to').value))} ${$('to').value}`);
function count(){const s=k.stats($('words').value);$('words-result').textContent=`${s.words} words · ${s.characters} characters · ${s.lines} lines`;}
$('words').addEventListener('input',count);$('clear-words').onclick=()=>{$('words').value='';count();$('words').focus();};
for(const [button,compact] of [['format-json',false],['compact-json',true]])$(button).onclick=()=>{ $('json-output').value='';show('json-result',()=>{$('json-output').value=k.json($('json-input').value,compact);return 'Valid JSON.';});};
for(const [button,action] of [['encode-url','encode'],['decode-url','decode']])$(button).onclick=()=>{$('url-output').value='';show('url-result',()=>{$('url-output').value=k[action]($('url-input').value);return action==='encode'?'Encoded component.':'Decoded component.';});};
for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{const out=b.dataset.copy,area=$(out);try{await navigator.clipboard.writeText(area.value);show(out.startsWith('json')?'json-result':'url-result',()=> 'Copied to clipboard.');}catch{area.focus();area.select();show(out.startsWith('json')?'json-result':'url-result',()=> 'Select the output and copy it with your keyboard.');}};
