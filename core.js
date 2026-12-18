(function(root){
const suppliers=[
{id:'s1',name:'MIHAN Industrial Bearings',area:'MIHAN',distance:2.4,minutes:18,type:'Dealer'},
{id:'s2',name:'Vidarbha Motion Works',area:'Hingna MIDC',distance:5.8,minutes:32,type:'Factory stores'},
{id:'s3',name:'Precision Parts Depot',area:'MIHAN',distance:3.6,minutes:24,type:'Repair shop'},
{id:'s4',name:'Nagpur Drive Supplies',area:'Hingna MIDC',distance:8.1,minutes:42,type:'Dealer'}];
const stock=[
{id:'i1',supplier:'s1',code:'6205-2RS',category:'Bearing',spec:'25 × 52 × 15 mm · sealed',qty:4,price:680,status:'confirmed'},
{id:'i2',supplier:'s2',code:'6205-2RS',category:'Bearing',spec:'25 × 52 × 15 mm · sealed',qty:2,price:740,status:'confirmed'},
{id:'i3',supplier:'s3',code:'6205-2RS',category:'Bearing',spec:'25 × 52 × 15 mm · sealed',qty:1,price:625,status:'pending'},
{id:'i4',supplier:'s4',code:'6205-ZZ',category:'Bearing',spec:'25 × 52 × 15 mm · shielded',qty:6,price:510,status:'confirmed'},
{id:'i5',supplier:'s1',code:'A42',category:'Belt',spec:'V-belt · A section',qty:5,price:390,status:'confirmed'},
{id:'i6',supplier:'s2',code:'M12-PNP',category:'Sensor',spec:'M12 · PNP proximity',qty:3,price:1250,status:'pending'}];
function seed(){return {version:1,request:{id:'REQ-1042',code:'6205-2RS',category:'Bearing',qty:1,site:'MIHAN',urgency:'Critical',created:Date.now()},stock:JSON.parse(JSON.stringify(stock)),events:[{text:'Urgent request created',detail:'MIHAN · 6205-2RS',time:Date.now()}],reservations:[]}}
function norm(s){return String(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'')}
function matches(state){if(!state.request)return [];const r=state.request;return state.stock.filter(i=>i.qty>=r.qty&&i.category.toLowerCase()===r.category.toLowerCase()).map(i=>({...i,supplierInfo:suppliers.find(s=>s.id===i.supplier),exact:norm(i.code)===norm(r.code)})).filter(i=>i.supplierInfo&&(i.exact||(r.category==='Bearing'&&norm(i.code).slice(0,4)===norm(r.code).slice(0,4)))).sort((a,b)=>Number(b.exact)-Number(a.exact)||Number(b.status==='confirmed')-Number(a.status==='confirmed')||a.supplierInfo.minutes-b.supplierInfo.minutes)}
function reserve(state,id,approved){let i=matches(state).find(x=>x.id===id);if(!i||!i.exact||i.status!=='confirmed'||!approved)throw Error('Confirm exact code, stock and buyer approval first.');let original=state.stock.find(x=>x.id===id);original.qty-=state.request.qty;let r={id:'RES-'+String(Date.now()).slice(-6),request:state.request.id,item:id,code:i.code,supplier:i.supplierInfo.name,qty:state.request.qty,total:i.price*state.request.qty,minutes:i.supplierInfo.minutes,time:Date.now()};state.reservations.unshift(r);state.request=null;return r}
function parseCSV(text){const rows=[];let row=[],cell='',quoted=false;for(let p=0;p<text.length;p++){let c=text[p];if(c==='"'){if(quoted&&text[p+1]==='"'){cell+='"';p++}else quoted=!quoted}else if(c===','&&!quoted){row.push(cell.trim());cell=''}else if(c==='\n'&&!quoted){row.push(cell.trim());if(row.some(Boolean))rows.push(row);row=[];cell=''}else if(c!=='\r')cell+=c}if(quoted)throw Error('Unclosed CSV quote');row.push(cell.trim());if(row.some(Boolean))rows.push(row);return rows}
const api={suppliers,seed,norm,matches,reserve,parseCSV};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.SpareCore=api;
})(typeof globalThis!=='undefined'?globalThis:this);
