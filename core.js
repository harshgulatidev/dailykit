(function(root){
 'use strict';
 const finite=n=>{if(!Number.isFinite(n))throw Error('Enter valid numbers.');return n;};
 const api={
 percent:(p,n)=>finite(p*n/100),
 change:(a,b)=>{if(a===0)throw Error('Original value must not be zero.');return finite((b-a)/Math.abs(a)*100);},
 discount:(price,rate)=>{if(price<0||rate<0||rate>100)throw Error('Use a non-negative price and a discount from 0 to 100.');return finite(price*(1-rate/100));},
 convert:(n,from,to)=>{const units={m:1,km:1000,cm:.01,mm:.001,in:.0254,ft:.3048,yd:.9144,mi:1609.344};if(!(from in units)||!(to in units))throw Error('Unknown unit.');return finite(n*units[from]/units[to]);},
 stats:s=>({words:s.trim()?s.trim().split(/\s+/u).length:0,characters:Array.from(s).length,lines:s? s.split(/\r\n|\r|\n/).length:0}),
 json:(s,compact=false)=>JSON.stringify(JSON.parse(s),null,compact?0:2),
 encode:s=>encodeURIComponent(s), decode:s=>decodeURIComponent(s),
 campaignLink:(raw,fields,replace=false)=>{
  const input=String(raw).trim();
  if(/[\r\n\t]/.test(input)||/%(?![0-9a-f]{2})/i.test(input))throw Error('Enter a valid URL without line breaks or malformed percent escapes.');
  let url;try{url=new URL(input);}catch{throw Error('Enter a complete URL, starting with https:// or http://.');}
  if(!['https:','http:'].includes(url.protocol)||!url.hostname)throw Error('Use an http:// or https:// destination.');
  if(url.username||url.password)throw Error('Use a destination URL without embedded usernames or passwords.');
  const names=['source','medium','campaign','term','content'];
  const values=Object.fromEntries(names.map(key=>[key,String(fields[key]??'').trim()]));
  if(!values.source||!values.medium||!values.campaign)throw Error('Enter a source, medium and campaign name.');
  const managed=new Set(names.map(key=>'utm_'+key));
  const existing=[...url.searchParams.keys()].filter(key=>managed.has(key.toLowerCase()));
  if(existing.length&&!replace)throw Error('This URL already has campaign tags. Enable replacement to update them.');
  for(const key of existing)url.searchParams.delete(key);
  for(const key of names)if(values[key])url.searchParams.set('utm_'+key,values[key]);
  return url.href;
 }
 };
 if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.DailyKit=api;
})(typeof globalThis!=='undefined'?globalThis:this);
