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
form('utm-form','utm-result',()=>{
 $('utm-output').value='';
 const fields=Object.fromEntries(['source','medium','campaign','term','content'].map(key=>[key,$('utm-'+key).value]));
 $('utm-output').value=k.campaignLink($('utm-destination').value,fields,$('utm-replace').checked);
 return 'Campaign link ready. Original query values and page anchor are preserved.';
});
for(const input of $('utm-form').querySelectorAll('input'))input.addEventListener('input',()=>{$('utm-output').value='';$('utm-result').textContent='Details changed. Generate a new link before copying.';});
for(const b of document.querySelectorAll('[data-copy]'))b.onclick=async()=>{const out=b.dataset.copy,area=$(out),status=b.dataset.status||(out.startsWith('json')?'json-result':'url-result');if(!area.value){show(status,()=>{throw Error('Generate a result before copying.');});return;}try{await navigator.clipboard.writeText(area.value);show(status,()=> 'Copied to clipboard.');}catch{area.focus();area.select();show(status,()=> 'Select the output and copy it with your keyboard.');}};
