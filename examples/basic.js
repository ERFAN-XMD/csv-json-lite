const{parseCsv,toCsv}=require('../src');console.log(parseCsv('name,city\nErfan,Jampur'));console.log(toCsv([{name:'Erfan',city:'Jampur'}]));
