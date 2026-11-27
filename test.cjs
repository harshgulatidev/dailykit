const assert=require('node:assert/strict');const k=require('./core.js');
assert.equal(k.percent(15,200),30);assert.equal(k.percent(0,0),0);assert.equal(k.change(80,100),25);assert.equal(k.change(100,80),-20);assert.throws(()=>k.change(0,5));
assert.equal(k.discount(1200,20),960);assert.equal(k.discount(100,100),0);assert.throws(()=>k.discount(100,101));assert.throws(()=>k.discount(-1,5));
assert.equal(k.convert(1,'in','cm'),2.54);assert.equal(k.convert(1,'mi','m'),1609.344);assert.equal(k.convert(0,'m','ft'),0);assert.throws(()=>k.convert(1,'bad','m'));
assert.deepEqual(k.stats(''),{words:0,characters:0,lines:0});assert.deepEqual(k.stats('hi 🌟\nthere'),{words:3,characters:10,lines:2});assert.equal(k.stats(' a\t b ').words,2);
assert.equal(k.json('{"a":1}',true),'{"a":1}');assert.throws(()=>k.json('{oops}'));assert.equal(k.decode(k.encode('नमस्ते & a+b')),'नमस्ते & a+b');assert.throws(()=>k.decode('%ZZ'));assert.throws(()=>k.percent(Infinity,1));
console.log('21 calculation, conversion, text and encoding assertions passed.');
