// Calendar-day countdown; the configured deadline includes its final day in JST.
(function(root){
  function countdown(deadline,now=new Date()){
    const match=/^(\d{4})-(\d{2})-(\d{2})$/.exec(deadline||'');
    if(!match||Number.isNaN(now.getTime()))return null;
    const [,year,month,day]=match.map(Number),end=Date.UTC(year,month-1,day),date=new Date(end);
    if(date.getUTCFullYear()!==year||date.getUTCMonth()!==month-1||date.getUTCDate()!==day)return null;
    const parts=new Intl.DateTimeFormat('en',{timeZone:'Asia/Tokyo',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(now);
    const values=Object.fromEntries(parts.map(part=>[part.type,part.value]));
    const today=Date.UTC(Number(values.year),Number(values.month)-1,Number(values.day));
    const days=Math.round((end-today)/86400000);
    return {days,text:days<0?'締切済み':days===0?'本日締切':`あと${days}日`,tone:days<0?'expired':days<=3?'urgent':'normal',label:days<0?'希望受付の締切を過ぎています。':days===0?'本日23時59分まで受け付けます（日本時間）。':`締切まであと${days}日（日本時間）。`};
  }
  root.kaigoDeadline={countdown};
})(typeof window==='undefined'?globalThis:window);
