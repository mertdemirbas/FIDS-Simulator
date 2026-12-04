import {labels,sample,formatTime,visibleFlights,updateFlight,displayInfo} from './model.mjs';
let flights=sample.map(f=>({...f})),language='en',direction='departures',estimate=false,auto=false,changed=0;
const board=document.querySelector('#rows'), heading=document.querySelector('#heading'), headers=document.querySelector('#headers');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function cell(el,value){
  const text=String(value);
  if(el.textContent===text)return;
  el.textContent=text;
  if(!reduced.matches)el.animate([{transform:'rotateX(-65deg)',opacity:.35},{transform:'rotateX(0deg)',opacity:1}],{duration:220,easing:'ease-out'});
}
function render(){
  const l=labels[language];document.documentElement.lang=language;heading.textContent=l[direction];
  ['time','flight','city','gate','info'].forEach((key,i)=>cell(headers.children[i],l[key]));
  const wanted=visibleFlights(flights,direction);const existing=new Map([...board.children].map(r=>[r.dataset.id,r]));
  for(const f of wanted){
    let row=existing.get(f.id);if(!row){row=document.createElement('tr');row.dataset.id=f.id;for(let i=0;i<5;i++)row.append(document.createElement('td'));}
    existing.delete(f.id);board.append(row);
    [formatTime(f.time),f.id,f.city[language],f.gate,displayInfo(f,language,estimate)].forEach((v,i)=>cell(row.children[i],v));
    row.lastElementChild.dataset.status=f.status;
  }
  existing.forEach(r=>r.remove());
}
document.querySelector('#language').onclick=()=>{language=language==='en'?'tr':'en';render()};
document.querySelector('#direction').onclick=()=>{direction=direction==='departures'?'arrivals':'departures';render()};
document.querySelector('#auto').onchange=e=>{auto=e.target.checked};
document.querySelector('#update').onclick=()=>{
  const f=visibleFlights(flights,direction)[0];if(!f)return;
  changed++;const patch=changed%2?{gate:'C09',estimated:f.time+25,status:'delayed'}:{gate:'A08',estimated:null,status:direction==='departures'?'boarding':'landed'};
  flights=updateFlight(flights,f.id,patch);render();
};
setInterval(()=>{estimate=!estimate;if(auto)language=language==='en'?'tr':'en';render()},5000);
render();
