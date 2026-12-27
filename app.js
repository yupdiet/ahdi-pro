/* AHDI Pro · navigazione e schermate */
(function(){
"use strict";
const A=window.AHDI, EN=window.EN, $=s=>document.querySelector(s);
const ROM=['','I','II','III','IV','V','VI'];
let LANG='it', X=window.TESTI, G, MODS, SECS, SIDX;
const L=(it,en)=>LANG==='en'?en:it;
const mk=k=>LANG==='en'&&k==='RIL'?'REL':k;
const modT=m=>String(m||'').replace(/RIL/g,mk('RIL'));
const ICS={clinica:'M9 3h6v4h4v6h-4v4H9v-4H5V7h4z',diagnostica:'M10 2v6L4 20a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2L14 8V2M8 2h8M7 15h10',terapia:'M10.5 20.5l10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7zM8.5 8.5l7 7',monitoraggio:'M3 12h4l3-8 4 16 3-8h4'};
const ico=(d,sz=24)=>`<svg width="${sz}" height="${sz}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;
const chev='<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M9 18l6-6-6-6"/></svg>';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim();

const BY={};
A.schede.forEach(d=>{d.kind='s';d.nIt=d.name;BY[d.id]=d});
const FL=['clin','corr','oss','ahdi','camb','esp','nota','sunti','f','en'];
A.escl.forEach((e,i)=>{e.kind='e';e.mod='';e.nIt=e.name;e.sezIt=e.sez;e.n=A.schede.length+1+i;BY[e.id]=e});
function setData(l){
  LANG=l; const en=l==='en';
  X=en?Object.assign({},window.TESTI,EN.testi):window.TESTI;
  G={}; for(const g in A.groups) G[g]=en?Object.assign({},A.groups[g],EN.groups[g]):A.groups[g];
  MODS=en?{MOD:'Molecular modification',RIL:'Release',CLE:'Defective clearance',LOC:'Anomalous localization',PRC:'Anomalous processing',MHC:'Anomalous presentation',PER:'Persistence'}
         :{MOD:'Modificazione molecolare',RIL:'Rilascio',CLE:'Difettosa clearance',LOC:'Localizzazione anomala',PRC:'Processamento anomalo',MHC:'Presentazione anomala',PER:'Persistenza'};
  SECS=[['clinica','s1','Clinica','La malattia, con la lettura corrente e quella AHDI','Clinical','The disease, in the current reading and the AHDI reading'],
    ['diagnostica','s2','Diagnostica','Gli esami da fare, con la loro spiegazione','Diagnostics','The tests to do, each with its explanation'],
    ['terapia','s3','Terapia','Il primo atto, la dieta, i prodotti, le terapie fisiche','Treatment','The first step, the diet, the products, the physical therapies'],
    ['monitoraggio','s4','Monitoraggio','Che cosa si misura e quando si ricontrolla','Monitoring','What is measured, and when to check again']].map(a=>({k:a[0],c:a[1],i:ICS[a[0]],t:en?a[4]:a[2],s:en?a[5]:a[3]}));
  for(const id in BY){ const d=BY[id]; d.name=en?EN.names[id]:d.nIt; if(d.sezIt) d.sez=en?(EN.sez[d.sezIt]||d.sezIt):d.sezIt;
    if(!d.__it){ d.__it={}; FL.forEach(k=>{ if(k in d) d.__it[k]=d[k]; }); }
    const tr=en&&EN.schede&&EN.schede[id];
    Object.assign(d,d.__it); if(tr) Object.assign(d,tr);
  }
  ['it','tf'].forEach(k=>A.ter[k].forEach(c=>{ if(!c.__it) c.__it={name:c.name,f:c.f};
    const tr=en&&EN.ter&&EN.ter[k]&&EN.ter[k][c.n];
    c.name=tr?tr.name:c.__it.name; c.f=tr?tr.f:c.__it.f; }));
  const src=en?[...Object.keys(BY).map(id=>[BY[id].name,[id],BY[id].kind,'']),...EN.search]:A.search;
  SIDX=src.map((x,i)=>({i,lab:x[0],n:norm(x[0]),t:x[1],kind:x[2],note:x[3],w:norm(x[0]).split(' ')}));
}
/* le parti non ancora tradotte si mostrano in italiano, e l'app lo dice */
function inIt(f){ const l=LANG; if(l==='it') return f(); setData('it'); try{ return `<div class="card note"><p><b>This section is being translated.</b> The text below is still in Italian.</p></div><div lang="it">${f()}</div>`; } finally{ setData(l); } }
const EXM=k=>{const e=A.esami.E[k]; if(LANG!=='en') return e; const t=EN.esami[k]; return [t[0],t[1],e[2],t[2]];};
const label=d=>L('Scheda ','Profile ')+d.n;

/* navigazione: hash con soli trattini */
let curRoute='', from={}, aliasNote={};
const toH=r=>r.replace(/^\//,'').replace(/\//g,'-');
const fromH=h=>'/'+h.replace(/^#/,'').replace(/-/g,'/');
function go(h){ const t=toH(h); if(location.hash.slice(1)===t) render(h); else location.hash=t; }
window.addEventListener('hashchange',()=>render(fromH(location.hash)));
function depth(r){ if(r==='/'||r==='') return 0; if(/^\/(g|az|info|pick|ahdi|opere)/.test(r)) return 1; const m=r.match(/^\/m\/[^/]+(\/(\w+))?/); if(!m) return 1; return m[2]?3+SECS.findIndex(s=>s.k===m[2]):2; }
const SCROLL={}; let STACK=[];
function screen(html,dir){
  const app=$('#app'); const old=app.firstElementChild; if(old&&old.dataset.r) SCROLL[old.dataset.r]=old.scrollTop;
  const el=document.createElement('div'); el.dataset.r=curRoute;
  el.className='screen'+(dir?(' enter-'+dir):''); el.innerHTML=html;
  app.innerHTML=''; app.appendChild(el); addLang(el); el.scrollTop=(dir==='b'&&SCROLL[curRoute])?SCROLL[curRoute]:0; if(dir!=='b') delete SCROLL[curRoute]; return el;
}
function addLang(el){
  const w=el.querySelector('header .wrap'); if(!w) return;
  const b=document.createElement('div'); b.className='lng'; b.setAttribute('role','group'); b.setAttribute('aria-label','Lingua / Language');
  b.innerHTML=['it','en'].map(l=>`<button type="button" data-l="${l}" aria-pressed="${l===LANG}" lang="${l}" aria-label="${l==='it'?'Italiano':'English'}">${l.toUpperCase()}</button>`).join('');
  b.querySelectorAll('button').forEach(x=>x.onclick=()=>{ if(x.dataset.l!==LANG) switchLang(x.dataset.l); });
  w.prepend(b);
}
function chrome(){ document.documentElement.lang=LANG; const q=(i,t)=>{const e=$(i+' small'); if(e) e.textContent=t;}; q('#bBack',L('Indietro','Back')); q('#bNext',L('Avanti','Next')); }
function switchLang(l){
  setData(l); try{ localStorage.setItem('ahdi-lang',l); }catch(e){}
  for(const k in aliasNote) delete aliasNote[k]; for(const k in SCROLL) delete SCROLL[k]; for(const k in from) if(/^\/pick/.test(from[k])) from[k]='/'; chrome();
  let r=curRoute||'/'; if(/^\/pick/.test(r)) r='/'; const y=$('#app').firstElementChild.scrollTop; curRoute='';
  if(r==='/'){ render('/'); } else { render(r); $('#app').firstElementChild.scrollTop=y; }
}
function nav(back,next,cls){
  const n=$('#nav'); n.hidden=!(back||next); n.className='nav '+(cls||'');
  const set=(b,l,o)=>{ b.style.visibility=o?'visible':'hidden'; if(o){b.disabled=false;l.textContent=o.t;b.onclick=()=>go(o.h);} else {b.disabled=true;l.textContent='';b.onclick=null;} };
  set($('#bBack'),$('#lBack'),back); set($('#bNext'),$('#lNext'),next);
  $('#bHome').onclick=()=>go('/');
}

/* ricerca */
function score(q,x){
  const qt=q.split(' ').filter(Boolean); let s=0;
  for(const t of qt){
    let best=0;
    x.w.forEach((w,wi)=>{ if(w.startsWith(t)) best=Math.max(best,wi===0?6:4); else if(t.length>=2&&w.includes(t)) best=Math.max(best,2); });
    if(!best) return 0; s+=best;
  }
  if(x.n.startsWith(q)) s+=5;
  s+= x.kind==='s'||x.kind==='e'?3:(x.kind==='syn'?1.5:0.5);
  return s-x.n.length/200;
}
function hilite(lab,q){
  const nl=lab.normalize('NFD').replace(/[̀-ͯ]/g,'').toLowerCase(); const mk=new Array(lab.length).fill(false);
  q.split(' ').filter(Boolean).forEach(t=>{ const i=nl.indexOf(t); if(i>=0) for(let k=i;k<i+t.length;k++) mk[k]=true; });
  let o='',on=false; for(let k=0;k<lab.length;k++){ if(mk[k]&&!on){o+='<mark>';on=true} if(!mk[k]&&on){o+='</mark>';on=false} o+=esc(lab[k]); } return o+(on?'</mark>':'');
}
function results(q){
  q=norm(q); if(!q) return [];
  const seen=new Set(), out=[];
  SIDX.map(x=>[score(q,x),x]).filter(a=>a[0]>0).sort((a,b)=>b[0]-a[0]).forEach(([s,x])=>{const k=x.t.join(',')+'|'+x.n; if(!seen.has(k)){seen.add(k);out.push(x);}});
  return out.slice(0,9);
}
function openEntry(x){
  if(x.t.length!==1){ go('/pick/'+x.i); return; }
  const d=BY[x.t[0]];
  if(norm(x.lab)!==norm(d.name)) aliasNote[d.id]={lab:x.lab,note:x.note}; else delete aliasNote[d.id];
  from[d.id]='/'; go('/m/'+d.id);
}

/* HOME */
function ahdiBtn(){ return `<button class="ahdi-btn" data-ahdi><span class="badge"><img src="icon-192.png" alt=""></span><span><b>${L(`L'ipotesi AHDI`,`The AHDI hypothesis`)}</b><small>${L(`Il sistema immunitario non sbaglia: su che cosa si basa, in una pagina`,`The immune system makes no error: what this rests on, in one page`)}</small></span></button>`; }
function bindAhdi(el,back){ el.querySelectorAll('[data-ahdi]').forEach(b=>b.onclick=()=>{ from.ahdi=back; go('/ahdi'); }); }
function home(dir){
  const gt=[1,2,3,4,5,6].map(g=>`<button class="gt g${g}" data-g="${g}"><span class="rn">${ROM[g]}</span><span class="tt">${esc(G[g].title)}</span><span class="ct">${G[g].count} ${L('schede','profiles')}</span></button>`).join('');
  const el=screen(`<header class="top"><div class="wrap">
    <div class="brand"><img src="icon-192.png" alt=""><div><b>AHDI <span>Pro</span></b><small>${L(`Le malattie immuno-mediate per gruppo funzionale`,`Immune-mediated diseases by functional group`)}</small></div></div>
    <div class="hero"><h1>${L(`Dalla malattia al suo gruppo funzionale`,`From the disease to its functional group`)}</h1><p>${L(`Clinica, diagnostica, terapia e monitoraggio di 156 malattie immuno-mediate.`,`Clinical picture, diagnostics, treatment and monitoring of 156 immune-mediated diseases.`)}</p></div>
    <div class="search"><svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>
      <input id="q" type="text" inputmode="search" placeholder="${L(`Cerca patologia`,`Search a disease`)}" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="${L(`Cerca patologia`,`Search a disease`)}">
      <button class="clr" id="qc" hidden aria-label="${L(`Cancella`,`Clear`)}">×</button><div class="sugg" id="sg" hidden></div></div>
  </div></header>
  <main class="wrap">
    ${ahdiBtn()}
    <div class="h2">${L(`I sei gruppi funzionali`,`The six functional groups`)}</div>
    <div class="groups">${gt}</div>
    <button class="lk" data-h="/az"><span class="i">${ico('M4 6h16M4 12h10M4 18h6')}</span><span><b>${L(`Tutte le malattie, dalla A alla Z`,`All diseases, from A to Z`)}</b><small>${L(`Con i nomi usati nelle diverse specialità`,`With the names used in the different specialties`)}</small></span></button>
    <button class="lk" data-h="/info"><span class="i">${ico('M12 16v-4M12 8h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0z')}</span><span><b>${L(`Come si usa`,`How to use it`)}</b><small>${L(`Ricerca, sezioni, pulsanti`,`Search, sections, buttons`)}</small></span></button>
    <button class="lk" data-h="/opere"><span class="i">${ico('M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5v14zM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5')}</span><span><b>${L(`I libri e i preprint`,`Books and preprints`)}</b><small>${L(`La serie dell'ipotesi AHDI e i lavori su Zenodo`,`The AHDI hypothesis series and the papers on Zenodo`)}</small></span></button>
    <p class="foot">AHDI Pro · Giuseppe Trovato</p>
  </main>`,dir);
  nav(null,null);
  el.querySelectorAll('.gt').forEach(b=>b.onclick=()=>{from['g'+b.dataset.g]='/'; go('/g/'+b.dataset.g);});
  el.querySelectorAll('.lk').forEach(b=>b.onclick=()=>go(b.dataset.h));
  bindAhdi(el,'/');
  const q=$('#q'), sg=$('#sg'), qc=$('#qc'); let sel=0, cur=[];
  function draw(){
    const v=q.value; qc.hidden=!v; cur=results(v);
    if(!v.trim()){ sg.hidden=true; return; }
    sg.hidden=false;
    if(!cur.length){ sg.innerHTML='<div class="none">'+L('Nessuna patologia trovata. Prova con meno lettere o con un altro nome.','No disease found. Try fewer letters or another name.')+'</div>'; return; }
    sg.innerHTML=cur.map((x,i)=>{
      const d=BY[x.t[0]]; let sub;
      if(x.kind==='s'||x.kind==='e') sub=`${L('Gruppo','Group')} ${ROM[d.g]} · ${esc(G[d.g].title)}`;
      else if(x.t.length>1) sub=L('Descritta in ','Described in ')+x.t.length+L(' schede',' profiles');
      else if(!x.t.length) sub=esc(x.note);
      else sub=`→ ${esc(d.name)} · ${L('Gruppo','Group')} ${ROM[d.g]}`;
      return `<button class="${d?'g'+d.g:''}${i===sel?' on':''}" data-i="${i}"><span class="dot"></span><span><span class="nm">${hilite(x.lab,norm(v))}</span><span class="sub">${sub}</span></span></button>`;
    }).join('');
    sg.querySelectorAll('button').forEach(b=>b.onclick=()=>openEntry(cur[+b.dataset.i]));
  }
  q.addEventListener('input',()=>{sel=0;draw()});
  q.addEventListener('keydown',e=>{
    if(e.key==='ArrowDown'){sel=Math.min(sel+1,cur.length-1);draw();e.preventDefault()}
    else if(e.key==='ArrowUp'){sel=Math.max(sel-1,0);draw();e.preventDefault()}
    else if(e.key==='Enter'&&cur[sel]) openEntry(cur[sel]);
  });
  qc.onclick=()=>{q.value='';draw();q.focus()};
}

/* LISTE */
function row(d){ return `<button class="row g${d.g}" data-id="${d.id}"><span class="num">${d.n}</span><span><span class="nm">${esc(d.name)}</span>${d.mod?`<span class="md">${esc(modT(d.mod))}${d.rim?' · ◆':''}</span>`:''}</span>${chev}</button>`; }
function bindRows(el,fr){ el.querySelectorAll('.row[data-id]').forEach(b=>b.onclick=()=>{ delete aliasNote[b.dataset.id]; from[b.dataset.id]=fr; go('/m/'+b.dataset.id); }); }
function acc(t,b,sub,open){ return `<details class="acc"${open?' open':''}><summary>${t}${sub?`<small>${sub}</small>`:''}</summary><div class="in">${b}</div></details>`; }
function groupList(g,dir){
  const ds=A.schede.filter(d=>d.g==g), es=g==6?A.escl:[];
  const el=screen(`<header class="top tg g${g}"><div class="wrap"><span class="pill">${L(`Gruppo funzionale`,`Functional group`)} ${ROM[g]}</span>
    <h1 class="dname">${esc(G[g].title)}</h1><p class="under"><i>${esc(G[g].leva)}</i></p></div></header>
  <main class="wrap g${g}">
    ${acc(L(`Che cosa raccoglie questo gruppo`,`What this group gathers`),G[g].intro)}
    <div class="list">${ds.map(row).join('')}</div>
    ${es.length?`<div class="h2">${L(`Le malattie migliorabili`,`The improvable diseases`)}</div>${acc(L(`Anche queste rientrano nell'AHDI`,`These too fall within AHDI`),'<p>'+esc(X.escl.prem)+'</p>')}<div class="list">${es.map(row).join('')}</div>`:''}
  </main>`,dir);
  const fg=from['g'+g]||'/'; nav({t:fg==='/ahdi'?L(`L'ipotesi AHDI`,`The AHDI hypothesis`):'Home',h:fg},null); bindRows(el,'/g/'+g);
}
function az(dir){
  const all=[...A.schede.map(d=>({lab:d.name,d})),...A.escl.map(d=>({lab:d.name,d})),...SIDX.filter(x=>x.kind==='a'||x.kind==='syn').map(x=>({lab:x.lab,x}))];
  all.sort((a,b)=>norm(a.lab).localeCompare(norm(b.lab)));
  let last='',h='';
  all.forEach(o=>{ const I=norm(o.lab)[0].toUpperCase(); if(I!==last){h+=`<div class="alpha">${I}</div>`;last=I;}
    if(o.d) h+=row(o.d);
    else { const d=BY[o.x.t[0]]; h+=`<button class="row ${d?'g'+d.g:''}" data-x="${o.x.i}"><span class="num">→</span><span><span class="nm">${esc(o.lab)}</span><span class="md">${o.x.t.length===1?esc(d.name):(o.x.t.length?L('in ','in ')+o.x.t.length+L(' schede',' profiles'):esc(o.x.note))}</span></span>${chev}</button>`; } });
  const el=screen(`<header class="top"><div class="wrap"><span class="pill">${L(`Elenco alfabetico`,`Alphabetical list`)}</span><h1 class="dname">${L(`Tutte le malattie, dalla A alla Z`,`All diseases, from A to Z`)}</h1><p class="under">${L(`Con i nomi con cui le stesse malattie sono conosciute nelle diverse specialità.`,`With the names by which the same diseases are known in the different specialties.`)}</p></div></header><main class="wrap"><div class="list">${h}</div></main>`,dir);
  nav({t:'Home',h:'/'},null); bindRows(el,'/az');
  el.querySelectorAll('.row[data-x]').forEach(b=>b.onclick=()=>{ const x=SIDX[+b.dataset.x]; if(x.t.length===1) from[x.t[0]]='/az'; openEntry(x); if(x.t.length===1) from[x.t[0]]='/az'; });
}
function pick(i,dir){
  const x=SIDX[i], ds=x.t.map(id=>BY[id]);
  const el=screen(`<header class="top"><div class="wrap"><span class="pill">${L(`Ricerca`,`Search`)}</span><h1 class="dname">${esc(x.lab)}</h1>
   <p class="under">${x.note?esc(x.note):''} ${ds.length>1?L(`È descritta in più schede: scegli quella che ti interessa.`,`It is described in more than one profile: choose the one you are interested in.`):''}</p></div></header>
   <main class="wrap"><div class="list">${ds.map(row).join('')}</div>${!ds.length?`<div class="card note"><p>${L(`Non ha una scheda propria: cercala con il nome della malattia di cui è il segno.`,`It has no profile of its own: look for it under the name of the disease of which it is a sign.`)}</p></div>`:''}</main>`,dir);
  nav({t:'Home',h:'/'},null);
  el.querySelectorAll('.row[data-id]').forEach(b=>b.onclick=()=>{ aliasNote[b.dataset.id]={lab:x.lab,note:x.note}; from[b.dataset.id]='/pick/'+i; go('/m/'+b.dataset.id); });
}

/* SCHEDA */
function chips(d){ return (d.mod||'').split('·').map(s=>s.trim()).filter(Boolean).map(m=>`<span class="chip">${esc(mk(m))} · ${esc(MODS[m]||'')}</span>`).join('')+(d.rim?`<span class="chip rim">◆ ${L('Prova di rimozione documentata','Removal evidence documented')}</span>`:'')+(d.kind==='e'?`<span class="chip">${esc(d.sez)}</span>`:''); }
function hub(id,dir){
  const d=BY[id]; if(!d){go('/');return}
  const g=d.g, al=aliasNote[id];
  const el=screen(`<header class="top tg g${g}"><div class="wrap">
    <span class="pill">${L(`Gruppo`,`Group`)} ${ROM[g]} · ${esc(G[g].title)}</span>
    <h1 class="dname">${esc(d.name)}</h1>
    <p class="under"><i>${esc(G[g].leva)}</i></p>
    <div class="chips">${chips(d)}</div>
    ${al?`<div class="alias">${L(`Hai cercato`,`You searched for`)} <b>${esc(al.lab)}</b>: ${L(`è descritta in questa scheda.`,`it is described in this profile.`)}${al.note?' '+esc(al.note):''}</div>`:''}
    <div style="height:24px"></div></div></header>
  <main class="wrap">
    <div class="tiles">${SECS.map((s,i)=>`<button class="tile ${s.c}" data-k="${s.k}"><span class="ic">${ico(s.i,28)}</span><span><b>${s.t}</b><small>${s.s}</small></span><span class="go">${ico('M9 18l6-6-6-6',20)}</span></button>`).join('')}</div>
    ${ahdiBtn()}
    ${acc(L('Il gruppo funzionale ','Functional group ')+ROM[g],G[g].intro,esc(G[g].title))}
  </main>`,dir);
  el.querySelectorAll('.tile').forEach(b=>b.onclick=()=>go('/m/'+id+'/'+b.dataset.k));
  bindAhdi(el,'/m/'+id);
  const fr=from[id]||'/';
  nav({t:fr==='/'?L('Ricerca','Search'):(fr.startsWith('/g/')?L('Gruppo ','Group ')+ROM[fr.slice(3)]:(fr==='/az'?L('Elenco','List'):L('Scelta','Choice'))),h:fr},{t:SECS[0].t,h:'/m/'+id+'/clinica'},'s1');
}

/* contenuti */
const firstP=h=>{const m=h.match(/<p>[\s\S]*?<\/p>/);return m?m[0]:h};
const restP=h=>{const m=h.match(/<p>[\s\S]*?<\/p>/);return m?h.replace(m[0],''):''};
function more(inner){ return inner.trim()?`<button class="more" data-more>${L('Leggi di più ▾','Read more ▾')}</button><div class="xtra" hidden>${inner}</div>`:''; }
function bindMore(el){
  el.querySelectorAll('[data-more]').forEach(b=>b.onclick=()=>{const x=b.nextElementSibling; x.hidden=!x.hidden; b.textContent=x.hidden?L('Leggi di più ▾','Read more ▾'):L('Chiudi ▴','Close ▴');});
}
function clinica(d){
  if(d.kind==='e'){
    const f=d.f, what=f[0], rest=f.slice(1).filter(([k])=>!/terapia|treatment/i.test(k));
    return `<div class="two"><div class="rd"><div class="lab">${L('Lettura corrente','Current reading')}</div><p><i>${esc(d.en)}</i></p>${what?what[1]:''}</div>
    <div class="rd ah"><div class="lab">${L('Lettura AHDI','AHDI reading')}</div><p>${esc(X.escl[d.sk])}</p>${rest.map(([k,v])=>`<p><b>${esc(k)}.</b></p>${v}`).join('')}</div></div>`;
  }
  return `<div class="card">${d.clin.map(([k,v])=>`<div class="fld"><div class="lab">${esc(k)}</div>${v}</div>`).join('')}</div>
  <div class="blk"><h2>${L('Le due letture','The two readings')}</h2></div>
  <div class="two"><div class="rd"><div class="lab">${L('Lettura corrente','Current reading')}</div>${d.corr}</div>
  <div class="rd ah"><div class="lab">${L('Lettura AHDI','AHDI reading')} · ${esc(d.mod)}</div>${d.ahdi}</div></div>
  ${acc(L('Che cosa si osserva','What is observed'),d.oss,L('I fatti, separati dall\'interpretazione','The facts, separated from their interpretation'))}
  ${acc(L('Che cosa cambierebbe','What would change'),d.camb,L('Dove cercare la causa, che cosa misurare, su che cosa agire','Where to look for the cause, what to measure, what to act on'))}
  ${acc(L("L'esperimento che decide","The experiment that decides"),d.esp,L('Formulato in anticipo','Formulated in advance'))}
  ${d.sunti.map(s=>s.h.trim()?acc(esc(s.t.replace(/^((Il )?[Ss]unto( della (coppia|sezione))?|[Tt]he summary( of the (pair|section))?) · /,'')),s.h,L('Confronto','Comparison')):'').join('')}
  ${acc(L('Fonti','Sources'),d.fonti)}`;
}
function diagnostica(d){
  const ex=A.esami.by[d.id]||[], E={}; ex.forEach(k=>{E[k]=EXM(k)});
  let h=`<div class="extool"><span class="cnt">${ex.length} ${L(`esami`,`tests`)}</span><button class="tog" data-all>${L(`Mostra tutte le spiegazioni`,`Show all explanations`)}</button></div>`;
  A.esami.CAT.forEach(([c,t])=>{
    const xs=ex.filter(k=>E[k][2]===c); if(!xs.length) return;
    h+=`<div class="cat">${esc(L(t,EN.cat[c]))}<span>${xs.length}</span></div>`;
    h+=xs.map(k=>{const [s,e,,sp]=E[k]; return `<div class="ex"><button><span class="nm"><b>${esc(s)}</b>${e?` <em>(${esc(e)})</em>`:''}</span><span class="pl">+</span></button><div class="sp" hidden>${esc(sp)}</div></div>`;}).join('');
  });
  return h;
}
function bindEx(el){
  el.querySelectorAll('.ex>button').forEach(b=>b.onclick=()=>{const p=b.parentNode, s=p.querySelector('.sp'); s.hidden=!s.hidden; p.classList.toggle('on',!s.hidden);});
  const t=el.querySelector('[data-all]'); if(t) t.onclick=()=>{ const open=t.dataset.o!=='1'; t.dataset.o=open?'1':'0'; t.textContent=open?L('Nascondi le spiegazioni','Hide the explanations'):L('Mostra tutte le spiegazioni','Show all explanations');
    el.querySelectorAll('.ex').forEach(p=>{p.querySelector('.sp').hidden=!open; p.classList.toggle('on',open);}); };
}
function prodotti(list,d){
  const out=[];
  list.forEach(c=>{const I=c.ind; if(I.x&&I.x.includes(d.n)) return;
    let lv=null; if(I.d&&d.kind==='s'&&I.d.includes(d.n)) lv='d'; else if(I.p&&I.p.includes(d.g)) lv='p'; else if(I.a) lv='a';
    if(lv) out.push([lv,c]); });
  const o={d:0,p:1,a:2}; return out.sort((a,b)=>o[a[0]]-o[b[0]]);
}
const LVit={d:'Indicato in questa malattia',p:'Indicato nel gruppo',a:'In tutti i gruppi, secondo gli esami'};
const LVen={d:'Indicated in this disease',p:'Indicated in the group',a:'In every group, when the tests call for it'};
const LV=new Proxy({},{get:(_,k)=>(LANG==='en'?LVen:LVit)[k]});
const PK={"Che cos'è":"What it is","Posologia e durata":"Dosage and duration","Per chi, e per chi no":"For whom, and for whom not","Limiti, interazioni, avvertenze":"Limits, interactions, cautions","Il meccanismo":"The mechanism","Come si esegue negli studi":"How it is done in the studies","Che cosa è stato misurato nell'uomo":"What has been measured in humans","Il risultato atteso, e con quale esame si misura":"The expected result, and the test that measures it","Che cosa la terapia può fare":"What the treatment can do"};
const PKk=k=>LANG==='en'?(PK[k]||k):k;
function prodCard([lv,c],fis){
  const f=Object.fromEntries(c.f);
  const keys=(fis?['Il meccanismo','Come si esegue negli studi',"Che cosa è stato misurato nell'uomo",'Limiti, interazioni, avvertenze']:['Posologia e durata','Per chi, e per chi no','Limiti, interazioni, avvertenze']).map(PKk);
  const kPos=PKk('Posologia e durata');
  const pos=!fis&&f[kPos]?`<div class="lab">${esc(kPos)}</div>${f[kPos]}`:'';
  const inner=keys.filter(k=>f[k]&&k!==kPos).map(k=>`<div class="lab">${esc(k)}</div>${f[k]}`).join('');
  return `<div class="pr"><span class="bdg ${lv}">${LV[lv]}</span><h4>${esc(c.name)}</h4>${firstP(f[PKk("Che cos'è")]||'')}${pos}${more(inner)}</div>`;
}
function bars(r){ return `<div class="bars">${r.map(([k,v])=>`<div class="bar"><span>${k}</span><i style="width:${v}%"></i><b>${v}%</b></div>`).join('')}</div>`; }
function terapia(d){
  const g=d.g, T=A.ter, Dt=X.dieta[g], ENt=(LANG==='en'&&window.EN&&EN.ter)||null;
  const attoG=(ENt&&ENt.atto&&ENt.atto[g])||T.atto[g], vieT=(ENt&&ENt.vie)||T.vie;
  const atto=attoG.filter(([,v])=>v.trim()).map(([k,v])=>`<div class="fld"><div class="lab">${esc(k)}</div>${v}</div>`).join('');
  const ef=d.kind==='e'?Object.fromEntries(d.f)[PKk('Che cosa la terapia può fare')]:'';
  const it=prodotti(T.it,d), tf=prodotti(T.tf,d);
  const dieta=Dt.fasi?Dt.fasi.map(([t,n,r,x])=>`<div class="phase"><div class="lab">${esc(t)}</div><p><b>${esc(n)}</b></p>${bars(r)}<p>${esc(x)}</p></div>`).join(''):`<p><b>${esc(Dt.t)}</b></p>${bars(Dt.r)}`;
  return `<div class="card note"><p>${esc(X.nonprom)}</p></div>
   ${ef?`<div class="card"><div class="lab">${L('Che cosa la terapia può fare','What the treatment can do')}</div>${ef}</div>`:''}
   <div class="blk"><h2>${L(`Il primo atto nel gruppo ${ROM[g]}`,`The first step in group ${ROM[g]}`)}</h2></div><div class="card">${atto}</div>
   <div class="blk"><h2>${L('La dieta','The diet')}</h2></div>
   <div class="card"><p>${esc(Dt.x)}</p>${dieta}<p class="intro">${esc(X.dietaNota)}</p></div>
   <div class="blk"><h2>${L('Farmaci e integratori','Drugs and supplements')}</h2></div><p class="intro">${L('Prima quelli indicati in questa malattia, poi quelli del gruppo, poi quelli che valgono in tutti i gruppi quando gli esami li richiedono.','First those indicated in this disease, then those of the group, then those that hold in every group when the tests call for them.')}</p>
   ${it.map(x=>prodCard(x)).join('')}
   ${vieT.trim()?acc(L('Le vie di somministrazione','The routes of administration'),vieT,L('Per bocca, intramuscolo, endovena, aerosol, clistere','By mouth, intramuscular, intravenous, aerosol, enema')):''}
   ${tf.length?`<div class="blk"><h2>${L('Terapie fisiche antinfiammatorie','Anti-inflammatory physical therapies')}</h2></div><p class="intro">${L('Con i dati della letteratura.','With the data from the literature.')}</p>${tf.map(x=>prodCard(x,true)).join('')}`:''}`;
}
function monitoraggio(d){
  const g=d.g, M=X.mon, T=A.ter;
  const rm=(LANG==='en'&&!(window.EN&&EN.ter))?'':[...prodotti(T.it,d),...prodotti(T.tf,d)].map(([lv,c])=>{const f=Object.fromEntries(c.f); const r=f[PKk('Il risultato atteso, e con quale esame si misura')]; return r&&r.trim()?acc(esc(c.name),r,LV[lv]):''}).join('');
  const mg=M.gruppo[g];
  return `<div class="card"><p class="quote" style="margin-bottom:14px">${esc(M.principio)}</p></div>
   <div class="blk"><h2>${esc(mg[0])}</h2></div><div class="card"><p>${esc(mg[1])}</p></div>
   <div class="blk"><h2>${L(`Le quattro famiglie di misure`,`The four families of measures`)}</h2></div>
   <div class="card">${M.famiglie.map(([t,x])=>`<div class="fld"><div class="lab">${esc(t)}</div><p>${esc(x)}</p></div>`).join('')}<p>${esc(M.piu)}</p></div>
   <div class="blk"><h2>${L(`I tre controlli`,`The three checks`)}</h2></div>
   <div class="tl">${M.controlli.map(([t,x],i)=>`<div class="st" data-n="${i+1}"><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join('')}</div>
   <p class="intro">${esc(M.calendario)}</p>
   <div class="blk"><h2>${L(`Che cosa si ripete`,`What is repeated`)}</h2></div>
   <div class="card">${M.ripete.map(([t,x])=>`<div class="fld"><div class="lab">${esc(t)}</div><p>${esc(x)}</p></div>`).join('')}</div>
   ${rm?`<div class="blk"><h2>${L('Il risultato atteso di ciascun prodotto','The expected result of each product')}</h2></div>${rm}`:''}${(LANG==='en'&&!(window.EN&&EN.ter))?'<div class="card note"><p>The expected result of each product will be added here together with the English version of the treatment section.</p></div>':''}
   <div class="blk"><h2>${L(`Quando non succede nulla`,`When nothing happens`)}</h2></div><p class="intro">${L(`Le quattro cause, nell'ordine in cui si esaminano.`,`The four causes, in the order in which they are examined.`)}</p>
   <div class="tl">${M.nulla.map(([t,x],i)=>`<div class="st" data-n="${i+1}"><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join('')}</div>`;
}
const hasEN=d=>LANG!=='en'||!!(window.EN&&EN.schede&&EN.schede[d.id]);
const BUILD={clinica:d=>hasEN(d)?clinica(d):inIt(()=>clinica(d)),diagnostica,terapia:d=>(LANG!=='en'||(window.EN&&EN.ter))?terapia(d):inIt(()=>terapia(d)),monitoraggio};
function section(id,k,dir){
  const d=BY[id]; if(!d){go('/');return}
  const i=SECS.findIndex(s=>s.k===k), s=SECS[i];
  const el=screen(`<header class="top ts ${s.c}"><div class="wrap">
    <span class="pill">${L(`Gruppo`,`Group`)} ${ROM[d.g]} · ${esc(d.name)}</span>
    <div class="steps">${SECS.map((x,j)=>`<span class="${j<=i?'on':''}"></span>`).join('')}</div>
    <div class="sh"><span class="ic">${ico(s.i,28)}</span><h1>${s.t}</h1></div></div></header>
    <main class="wrap ${s.c} g${d.g}">${BUILD[k](d)}<p class="foot">AHDI Pro</p></main>`,dir);
  bindMore(el); bindEx(el);
  const prev=i===0?{t:L('Scheda','Profile'),h:'/m/'+id}:{t:SECS[i-1].t,h:'/m/'+id+'/'+SECS[i-1].k};
  const next=i<SECS.length-1?{t:SECS[i+1].t,h:'/m/'+id+'/'+SECS[i+1].k}:null;
  nav(prev,next,i<SECS.length-1?SECS[i+1].c:s.c);
}

/* L'IPOTESI AHDI */
function ahdi(dir){
  const H=X.ahdi;
  const cyc=`<div class="flow">${H.aiaPassi.map((p,j)=>`<div class="fs${j===0?' first':''}"><span>${j+1}</span>${esc(p)}</div>`).join('<div class="fa">↓</div>')}<div class="fa">↺</div><div class="fend">${L(`e la risposta si riaccende: il circuito ricomincia`,`and the response starts up again: the loop begins anew`)}</div></div>`;
  const el=screen(`<header class="ah-hero"><div class="wrap">
    <div class="brand"><img src="icon-192.png" alt=""><div><b>${L(`L'ipotesi <span>AHDI</span>`,`The <span>AHDI</span> hypothesis`)}</b><small>${esc(H.sigla)}</small></div></div>
    <p class="big">${L(`Il sistema immunitario <span>non sbaglia</span>.`,`The immune system <span>makes no error</span>.`)}</p>
    <p>${esc(H.tesi)}</p></div></header>
  <main class="wrap">
    <section class="ah-sec"><h2>${L(`Due significati della parola «self»`,`Two meanings of the word “self”`)}</h2>
      <div class="selfs">${H.self.map(([t,x])=>`<div class="card"><div class="lab" style="color:var(--brand2)">${esc(t)}</div><p>${esc(x)}</p></div>`).join('')}</div>
      <div class="card"><p>${esc(H.fuori)}</p></div></section>
    <section class="ah-sec"><h2>${L(`Le sette modalità del disturbo dell'omeostasi antigenica`,`The seven modes of antigenic homeostasis disturbance`)}</h2>
      <p class="intro" style="margin-bottom:12px">${esc(H.modiNota)}</p>
      <div class="mods">${H.modi.map(([k,t,x,m])=>`<div class="mod${k==='PER'?' per':''}"><span class="k">${mk(k)}</span><div><h3>${esc(t)}</h3><p>${esc(x)}</p><p class="mt">${esc(m)}</p></div></div>`).join('')}</div></section>
    <section class="ah-sec"><h2>${L(`L'amplificazione immunitaria autoalimentata`,`Self-sustaining immune amplification`)}</h2>
      <div class="card">${cyc}<p style="margin-top:12px">${esc(H.aia)}</p></div></section>
    <section class="ah-sec"><h2>${L(`Da dove viene il disturbo`,`Where the disturbance comes from`)}</h2>
      <div class="causes">${H.cause.map(([t,x])=>`<div class="card"><b>${esc(t)}</b><p>${esc(x)}</p></div>`).join('')}</div>
      <p class="intro">${esc(H.causeNota)}</p></section>
    <section class="ah-sec"><h2>${L(`Che cosa non è la causa`,`What is not the cause`)}</h2>
      <div class="card"><div class="lab" style="color:var(--brand2)">${L(`Il sistema HLA`,`The HLA system`)}</div><p>${esc(H.hla)}</p></div>
      <div class="card"><div class="lab" style="color:var(--brand2)">${L(`Il mimetismo molecolare`,`Molecular mimicry`)}</div><p>${esc(H.mim)}</p></div>
      <div class="card"><div class="lab" style="color:var(--brand2)">${L(`Il secondo asse`,`The second axis`)}</div><p>${esc(H.asse2)}</p></div></section>
    <section class="ah-sec"><h2>${L(`I sei gruppi funzionali`,`The six functional groups`)}</h2><p class="intro" style="margin-bottom:12px">${esc(H.gruppiIntro)}</p>
      <div class="gl">${[1,2,3,4,5,6].map(g=>`<button class="g${g}" data-g="${g}"><span class="rn">${ROM[g]}</span><span><b>${esc(G[g].title)}</b><small>${esc(G[g].leva)}</small></span>${chev}</button>`).join('')}</div></section>
    <section class="ah-sec"><h2>${L(`Il precedente dimostrato`,`The proven precedent`)}</h2><div class="card"><p>${esc(H.celiachia)}</p></div></section>
    <section class="ah-sec"><h2>${L(`Che cosa ne segue per la terapia`,`What follows for treatment`)}</h2><div class="card"><p class="quote" style="margin-bottom:12px">${L(`Il sistema immunitario non va fermato, ma aiutato a finire il lavoro.`,`The immune system does not need to be stopped. It needs help to finish its work.`)}</p><p>${esc(H.terapia.replace(/^Il sistema immunitario non va fermato, ma aiutato a finire il lavoro\. /,''))}</p></div></section>
    <p class="foot">AHDI Pro · Giuseppe Trovato</p>
  </main>`,dir);
  el.querySelectorAll('.gl button').forEach(b=>b.onclick=()=>{from['g'+b.dataset.g]='/ahdi'; go('/g/'+b.dataset.g);});
  const back=from.ahdi||'/';
  nav({t:back==='/'?'Home':L('Scheda','Profile'),h:back},null);
}

/* LIBRI E PREPRINT */
function opere(dir){
  const O=X.opere;
  const cover=([n,t,s,q,l,img])=>`<div class="cov">${img?`<img src="${img}" alt="${L(`Copertina di`,`Cover of`)} ${esc(t)}" loading="lazy">`:`<span class="fake"><small>STUDI DI IMMUNOPATOLOGIA</small><b>${esc(t)}</b><i>${esc(s)}</i><em>GIUSEPPE TROVATO</em></span>`}<span class="vol">${l==='en'?'Volume 5':'Volume '+esc(n)}</span><span class="ct">${esc(t)}</span></div>`;
  const el=screen(`<header class="top"><div class="wrap"><span class="pill">${L(`Studi di immunopatologia`,`Studies in Immunopathology`)}</span><h1 class="dname">${L(`I libri e i preprint`,`Books and preprints`)}</h1><p class="under">${L(`La serie dell'ipotesi AHDI, di Giuseppe Trovato: i volumi pubblicati e i preprint in inglese, liberamente consultabili.`,`The AHDI hypothesis series by Giuseppe Trovato: the published volumes and the preprints in English, open to all.`)}</p></div></header>
  <main class="wrap">
    ${(()=>{ const cv=l=>`<div class="covers">${O.libri.filter(b=>b[4]===l).map(b=>cover(b)).join('')}</div>`, nt=`<p class="intro">${L(`In copertina rigida e in ebook. Ogni volume tratta argomenti che cominciano e finiscono al suo interno, e si può leggere da solo.`,`In hardcover and as an ebook. Each volume covers subjects that begin and end within it, and can be read on its own.`)}</p>`;
      const it=`<div class="h2">${L(`I libri`,`In Italian`)}</div>${cv('it')}`, en=`<div class="h2">${L(`Nell'edizione inglese`,`In English`)}</div>${cv('en')}`; return LANG==='en'?en+nt+it:it+nt+en; })()}
    <div class="h2">${L(`I preprint su Zenodo`,`The preprints on Zenodo`)}</div>
    <p class="intro" style="margin:-6px 0 10px">${L(`Ogni volume è preceduto da un preprint in inglese, depositato su Zenodo e consultabile gratuitamente, perché chiunque possa leggerlo, valutarlo e, se del caso, confutarlo.`,`Each volume is preceded by a preprint in English, deposited on Zenodo and free to consult, so that anyone can read it, assess it and, if need be, refute it.`)}</p>
    <div class="pps">${O.preprint.map(([n,t,d])=>`<a class="pp" href="https://doi.org/${d}" target="_blank" rel="noopener"><span class="pn">${esc(n)}</span><span><b>${esc(t)}</b><small>DOI ${esc(d)}</small></span>${chev}</a>`).join('')}</div>
    <p class="foot">AHDI Pro · Giuseppe Trovato · ORCID 0000-0002-3045-990X</p>
  </main>`,dir);
  nav({t:'Home',h:'/'},null);
}

function info(dir){
  screen(`<header class="top"><div class="wrap"><span class="pill">${L(`Guida`,`Guide`)}</span><h1 class="dname">${L(`Come si usa`,`How to use it`)}</h1><p class="under">${L(`Si cerca la malattia, si arriva al suo gruppo, si sceglie la sezione.`,`Search for the disease, reach its group, choose the section.`)}</p></div></header>
  <main class="wrap s1">
   <div class="card"><div class="lab">${L(`La ricerca</div><p>Nella casella <b>Cerca patologia</b> bastano poche lettere, anche dentro la parola: «reum» trova l'artrite reumatoide, la febbre reumatica e la polimialgia reumatica. Si cerca anche con i nomi che la malattia porta nelle diverse specialità.`,`Search</div><p>In the <b>Search a disease</b> box a few letters are enough, even from inside the word: “rheum” finds rheumatoid arthritis, rheumatic fever and polymyalgia rheumatica. You can also search by the names a disease carries in the different specialties.`)}</p>
   <div class="fld"><div class="lab">${L(`Il gruppo e le sezioni</div><p>Scelta la malattia, si apre la pagina del suo gruppo funzionale con quattro pulsanti colorati: Clinica, Diagnostica, Terapia, Monitoraggio.`,`The group and the sections</div><p>Once the disease is chosen, the page opens with its functional group and four colored buttons: Clinical, Diagnostics, Treatment, Monitoring.`)}</p></div>
   <div class="fld"><div class="lab">${L(`I pulsanti in basso</div><p><b>Indietro</b> e <b>Avanti</b> scorrono le sezioni nell'ordine; la casetta riporta all'inizio per scegliere un'altra patologia.`,`The buttons below</div><p><b>Back</b> and <b>Next</b> move through the sections in order; the house takes you back to the start to choose another disease.`)}</p></div>
   <div class="fld"><div class="lab">${L(`Le sigle`,`The abbreviations`)}</div><p>${Object.entries(MODS).map(([k,v])=>`<b>${mk(k)}</b> ${v}`).join(' · ')} · <b>◆</b> ${L(`prova di rimozione documentata: tolta la fonte, la malattia si risolve.`,`removal evidence documented: once the source is removed, the disease resolves.`)}</p></div>
   <div class="fld"><div class="lab">${L(`La lingua`,`Language`)}</div><p>${L(`I pulsanti <b>IT</b> e <b>EN</b>, in alto in ogni pagina, passano dall'italiano all'inglese. L'app ricorda la scelta.`,`The <b>IT</b> and <b>EN</b> buttons, at the top of every page, switch between Italian and English. The app remembers your choice.`)}</p></div></div>
   <p class="foot">AHDI Pro · ${L(`versione 1.2 · dicembre 2026`,`version 1.2 · December 2026`)}</p></main>`,dir);
  nav({t:'Home',h:'/'},null);
}

function render(r){
  let dir; const k=STACK.lastIndexOf(r);
  if(k>=0&&k<STACK.length-1){ STACK.length=k+1; dir='b'; } else { if(STACK[STACK.length-1]!==r) STACK.push(r); dir=depth(r)>=depth(curRoute)?'f':'b'; }
  if(r==='/'||r==='') STACK=['/'];
  const first=!curRoute; curRoute=r; const dd=first?'':dir; let m;
  if(r==='/'||r===''){ home(dd); if(location.hash) history.replaceState(null,'',location.pathname+location.search); }
  else if(m=r.match(/^\/g\/(\d)$/)) groupList(+m[1],dd);
  else if(r==='/az') az(dd);
  else if(r==='/info') info(dd);
  else if(r==='/opere') opere(dd);
  else if(r==='/ahdi') ahdi(dd);
  else if(m=r.match(/^\/pick\/(\d+)$/)) pick(+m[1],dd);
  else if(m=r.match(/^\/m\/([^/]+)\/(\w+)$/)) section(m[1],m[2],dd);
  else if(m=r.match(/^\/m\/([^/]+)$/)) hub(m[1],dd);
  else home(dd);
}
(()=>{ let l=null; const p=new URLSearchParams(location.search).get('lang');
  try{ l=localStorage.getItem('ahdi-lang'); if(p==='it'||p==='en'){ l=p; localStorage.setItem('ahdi-lang',p); } }catch(e){ l=p; }
  if(p) history.replaceState(null,'',location.pathname+location.hash);
  setData(l==='en'?'en':'it'); chrome(); })();
render(fromH(location.hash));
if('serviceWorker' in navigator && location.protocol==='https:'){ navigator.serviceWorker.register('sw.js').catch(()=>{}); }
})();
