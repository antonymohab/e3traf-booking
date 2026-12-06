/* Shared month calendar for the booking page and the abouna dashboard.
   MonthCal.render(root, state) where state = {
     month: Date (any day in the month shown),
     selected: "YYYY-MM-DD" | null,
     open: {"YYYY-MM-DD": true},      days with free slots (light blue, clickable)
     busy: {"YYYY-MM-DD": true},      days with calendar blocks (small underline)
     allowAll: true,                  every day clickable (dashboard)
     lang: "en" | "ar",
     onPick: fn(iso), onMonth: fn(delta)
   } */
(function(){
  if(window.MonthCal) return;
  var CSS = ''
   + '.mcal{background:#fff;border:1px solid var(--line,#e6ddcf);border-radius:14px;padding:12px}'
   + '.mcal-top{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px}'
   + '.mcal-title{font-size:14.5px;font-weight:800;color:var(--ink,#2a2119)}'
   + '.mcal-nav{width:32px;height:32px;border-radius:9px;border:1px solid var(--line,#e6ddcf);background:#fff;color:var(--accent,#7c1f2c);font-size:16px;line-height:1;cursor:pointer;font-family:inherit;display:grid;place-items:center}'
   + '.mcal-nav:hover{border-color:var(--accent,#7c1f2c)}'
   + '.mcal-wd{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:0 0 4px}'
   + '.mcal-wd span{text-align:center;font-size:10.5px;font-weight:800;color:#8b7d6d;text-transform:uppercase;letter-spacing:.3px}'
   + '.mcal-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:4px}'
   + '.mcal-day{position:relative;aspect-ratio:1/1;border:1px solid transparent;background:transparent;border-radius:9px;font-size:13px;font-weight:700;color:#2a2119;font-family:inherit;display:grid;place-items:center;cursor:default;font-variant-numeric:tabular-nums;padding:0}'
   + '.mcal-day.mute{color:#c9bcaa;font-weight:600}'
   + '.mcal-day.open{background:#dbeafe;color:#1e3a8a;cursor:pointer;border-color:#bfdbfe}'
   + '.mcal-day.open:hover{border-color:#2563eb}'
   + '.mcal-day.all{cursor:pointer}'
   + '.mcal-day.sel{background:#1e3a8a;color:#fff;border-color:#1e3a8a}'
   + '.mcal-day.busy:after{content:"";position:absolute;bottom:5px;left:50%;transform:translateX(-50%);width:5px;height:5px;border-radius:50%;background:#d9812e}'
   + '.mcal-day.sel.busy:after{background:#fcd34d}'
   + '.mcal-day:disabled{opacity:1}';
  function ensureCss(){
    if(document.getElementById('mcal-css')) return;
    var s=document.createElement('style'); s.id='mcal-css'; s.textContent=CSS; document.head.appendChild(s);
  }
  var WD_EN=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  var WD_AR=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
  function isoOf(y,m,d){ var p=function(n){return String(n).padStart(2,'0');}; return y+'-'+p(m+1)+'-'+p(d); }
  function render(root, st){
    if(!root) return;
    ensureCss();
    st = st || {};
    var lang = st.lang || 'en';
    var loc = lang==='ar' ? 'ar-EG' : 'en-GB';
    var month = st.month || new Date();
    var y = month.getFullYear(), m = month.getMonth();
    root.className = 'mcal';
    root.innerHTML = '';
    var top = document.createElement('div'); top.className='mcal-top';
    var prev = document.createElement('button'); prev.type='button'; prev.className='mcal-nav'; prev.setAttribute('aria-label', lang==='ar'?'الشهر السابق':'Previous month'); prev.textContent = lang==='ar' ? '›' : '‹';
    var next = document.createElement('button'); next.type='button'; next.className='mcal-nav'; next.setAttribute('aria-label', lang==='ar'?'الشهر الجاي':'Next month'); next.textContent = lang==='ar' ? '‹' : '›';
    var title = document.createElement('div'); title.className='mcal-title';
    title.textContent = new Intl.DateTimeFormat(loc,{month:'long',year:'numeric'}).format(new Date(y,m,1));
    if(st.onMonth){ prev.onclick=function(){ st.onMonth(-1); }; next.onclick=function(){ st.onMonth(1); }; }
    top.append(prev,title,next);
    var wd = document.createElement('div'); wd.className='mcal-wd';
    (lang==='ar'?WD_AR:WD_EN).forEach(function(w){ var s=document.createElement('span'); s.textContent=w; wd.appendChild(s); });
    var grid = document.createElement('div'); grid.className='mcal-grid';
    var first = new Date(y,m,1);
    var startPad = first.getDay();
    var daysInMonth = new Date(y,m+1,0).getDate();
    var prevDays = new Date(y,m,0).getDate();
    var cells = Math.ceil((startPad+daysInMonth)/7)*7;
    var todayISO = new Date().toISOString().slice(0,10);
    for(var i=0;i<cells;i++){
      var b=document.createElement('button'); b.type='button'; b.className='mcal-day';
      var dnum, curY=y, curM=m, mute=false;
      if(i<startPad){ dnum=prevDays-startPad+1+i; curM=m-1; mute=true; }
      else if(i>=startPad+daysInMonth){ dnum=i-startPad-daysInMonth+1; curM=m+1; mute=true; }
      else { dnum=i-startPad+1; }
      var dd=new Date(curY,curM,dnum);
      var key=isoOf(dd.getFullYear(),dd.getMonth(),dd.getDate());
      b.textContent = new Intl.NumberFormat(loc).format(dnum);
      if(mute) b.classList.add('mute');
      var isOpen = !!(st.open && st.open[key]);
      if(isOpen && !mute) b.classList.add('open');
      if(st.allowAll && !mute) b.classList.add('all');
      if(st.selected === key) b.classList.add('sel');
      if(st.busy && st.busy[key] && !mute) b.classList.add('busy');
      if(key===todayISO) b.setAttribute('aria-current','date');
      var clickable = !mute && (isOpen || st.allowAll);
      b.disabled = !clickable;
      if(clickable && st.onPick){ b.onclick = (function(k){ return function(){ st.onPick(k); }; })(key); }
      grid.appendChild(b);
    }
    root.append(top,wd,grid);
  }
  window.MonthCal = {render:render};
})();
