const test=require('node:test');const assert=require('node:assert/strict');const{parseCsv,toCsv}=require('../src');
test('parses quoted csv',()=>assert.deepEqual(parseCsv('name,city\n"Erfan, A",Jampur'),[{name:'Erfan, A',city:'Jampur'}]));
test('writes csv',()=>assert.equal(toCsv([{name:'Erfan',city:'Jampur'}]),'name,city\nErfan,Jampur'));
