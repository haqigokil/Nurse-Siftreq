// Japanese labels are rendered by the app, independently of browser locale.
let pickerTarget="", pickerYear=2026, pickerMonth=1;
const padDate=n=>String(n).padStart(2,"0");
function jpDateLabel(value){
 if(!value)return "設定なし";
 const [y,m,d]=value.split("-").map(Number);
 return `${y}年${m}月${d?`${d}日`:""}`;
}
function syncJPDateFields(){
 for(const id of ["setMonth","setDeadline"]){document.querySelector(`#${id}Button .date-value`).textContent=jpDateLabel(document.querySelector(`#${id}`).value);}
}
function openJPDatePicker(id){
 pickerTarget=id;
 const today=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Tokyo",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date());
 const parts=Object.fromEntries(today.map(p=>[p.type,p.value]));
 const value=document.querySelector(`#${id}`).value||document.querySelector('#setMonth').value||`${parts.year}-${parts.month}`;
 [pickerYear,pickerMonth]=value.split('-').map(Number);
 renderJPDatePicker();document.querySelector('#jpDateDialog').showModal();
}
function renderJPDatePicker(){
 const monthMode=pickerTarget==='setMonth', dialog=document.querySelector('#jpDateDialog');
 document.querySelector('#jpDateTitle').textContent=monthMode?'対象月を選択':'締切日を選択';
 document.querySelector('#jpDatePeriod').textContent=monthMode?`${pickerYear}年`:`${pickerYear}年${pickerMonth}月`;
 document.querySelector('#jpDatePrev').setAttribute('aria-label',monthMode?'前年':'前月');
 document.querySelector('#jpDateNext').setAttribute('aria-label',monthMode?'翌年':'翌月');
 document.querySelector('#jpDateClear').hidden=monthMode;
 const grid=document.querySelector('#jpDateGrid');grid.className=monthMode?'jp-month-grid':'jp-day-grid';grid.replaceChildren();
 if(!monthMode){
  ['日','月','火','水','木','金','土'].forEach((label,i)=>{const el=document.createElement('span');el.textContent=label;el.className=`jp-weekday ${i===0?'sun':i===6?'sat':''}`;grid.appendChild(el);});
  for(let i=0;i<new Date(pickerYear,pickerMonth-1,1).getDay();i++){const blank=document.createElement('span');grid.appendChild(blank);}
 }
 const count=monthMode?12:new Date(pickerYear,pickerMonth,0).getDate();
 for(let n=1;n<=count;n++){
  const b=document.createElement('button');b.type='button';b.textContent=monthMode?`${n}月`:String(n);
  const value=monthMode?`${pickerYear}-${padDate(n)}`:`${pickerYear}-${padDate(pickerMonth)}-${padDate(n)}`;
  b.setAttribute('aria-label',jpDateLabel(value));
  const selected=document.querySelector(`#${pickerTarget}`).value===value;b.setAttribute('aria-pressed',String(selected));
  if(!monthMode){const dow=new Date(pickerYear,pickerMonth-1,n).getDay();b.classList.add(dow===0?'sun':dow===6?'sat':'weekday');}
  b.onclick=()=>{document.querySelector(`#${pickerTarget}`).value=value;syncJPDateFields();dialog.close();};grid.appendChild(b);
 }
}
function moveJPDatePicker(delta){
 if(pickerTarget==='setMonth')pickerYear+=delta;
 else{pickerMonth+=delta;if(pickerMonth<1){pickerMonth=12;pickerYear--;}if(pickerMonth>12){pickerMonth=1;pickerYear++;}}
 pickerYear=Math.max(1900,Math.min(9999,pickerYear));renderJPDatePicker();
}
for(const id of ['setMonth','setDeadline'])document.querySelector(`#${id}Button`).onclick=()=>openJPDatePicker(id);
document.querySelector('#jpDatePrev').onclick=()=>moveJPDatePicker(-1);
document.querySelector('#jpDateNext').onclick=()=>moveJPDatePicker(1);
document.querySelector('#jpDateCancel').onclick=()=>document.querySelector('#jpDateDialog').close();
document.querySelector('#jpDateClear').onclick=()=>{document.querySelector('#setDeadline').value='';syncJPDateFields();document.querySelector('#jpDateDialog').close();};
syncJPDateFields();
