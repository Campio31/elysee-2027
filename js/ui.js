// Élysée 2027 · interface
const K='elysee2027-v2';
const esc=v=>String(v).replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
const lum=h=>{const v=[1,3,5].map(i=>{const x=parseInt(h.substr(i,2),16)/255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]};
const inkOn=col=>lum(col)>.18?'#0f1530':'#ffffff';
const dots=n=>'●'.repeat(clamp(n,0,5))+'○'.repeat(5-clamp(n,0,5));
const pl=(n,w)=>`${n} ${w}${n>1?'s':''}`;
const fresh=()=>({phase:'setup',setup:{name:'Alex Morel',prof:'dep',party:'cap',ori:0,mv:'Nouvel Élan',lvl:'nor',tuto:true}});
// sauvegardes manuelles : trois emplacements, indépendants de la sauvegarde automatique
const KS='elysee2027-saves',NSLOT=3;
function getSlots(){let a=null;try{a=JSON.parse(localStorage.getItem(KS)||'null')}catch(e){a=null}a=Array.isArray(a)?a:[];while(a.length<NSLOT)a.push(null);return a.slice(0,NSLOT)}
function putSlots(a){try{localStorage.setItem(KS,JSON.stringify(a));return true}catch(e){return false}}
const validSave=st=>!!(st&&st.phase&&st.setup&&(st.phase==='setup'||st.v===3));
function slotLabel(st){
 if(!st.me)return 'Partie pas encore lancée';
 const ph={play:`Semaine du ${wk(st.week)}`,out:'Campagne terminée',r1:'Soirée du 1er tour',r2:'Entre-deux-tours',fin:'Soirée du 2nd tour'}[st.phase]||'';
 const sc=st.P&&st.P.nat&&st.phase==='play'?` · ${f1(st.P.nat.me)} %`:'';
 const lv=(LEVELS.find(l=>l.id===st.setup.lvl)||LEVELS[1]).l;
 return `${st.me.name} · ${st.me.party==='mov'?(st.setup.mv||'Nouvel Élan'):(pObj(st.me.party)||{}).name} · ${ph}${sc} · ${lv}`;
}
function saveSlot(i){const a=getSlots(),st=JSON.parse(JSON.stringify(s));st.modal=null;a[i]={at:Date.now(),st};return putSlots(a)}
function loadSlot(i){const x=getSlots()[i];if(!x||!validSave(x.st))return false;s=JSON.parse(JSON.stringify(x.st));s.modal=null;return true}
function delSlot(i){const a=getSlots();a[i]=null;putSlots(a)}
const TABS=[['qg','QG'],['elec','Électorat'],['prog','Programme'],['pays','Le pays'],['pv','Le pouvoir'],['team','Équipe'],['adv','Adversaires'],['log','Journal']];
let histRO=null;

// Portrait généré (Lot 5) : graine stable tirée du nom, mêmes traits à chaque partie
function av(seed,col,sz){
 let h=7;for(const ch of seed)h=(h*31+ch.charCodeAt(0))>>>0;
 let q=h||1;const rnd=()=>{q=(q+0x6D2B79F5)>>>0;let t=q;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296},P=L=>L[Math.floor(rnd()*L.length)],n=x=>x.toFixed(1);
 const sk=P(['#f6d7c3','#f1c7a5','#e0ac85','#c68a62','#a26a45','#6f4630']),hr=P(['#2b1d14','#4a3020','#6b4226','#b07a3b','#1a1a1a','#8f8f8f','#cfcfcf','#d8b26e']),ja=P(['#2d3142','#1f2a44','#3b3b48','#4a4e5a','#5b4636']);
 const fw=6.4+rnd()*1.4,fh=7.8+rnd()*1.1,hs=Math.floor(rnd()*6),gl=rnd()<.28,br=hs!==2&&hs!==3&&rnd()<.22,tie=rnd()<.55,sm=.4+rnd()*1.4,cx=20,cy=18.5,L=cx-fw,R=cx+fw,T=cy-fh;
 const top=`M${n(L-.4)} ${n(cy-.5)}C${n(L-.7)} ${n(T-2.6)} ${n(R+.7)} ${n(T-2.6)} ${n(R+.4)} ${n(cy-.5)}C${n(R-1)} ${n(cy-4)} ${n(cx+(hs===1?-1:2))} ${n(T+1.9)} ${n(cx+(hs===1?-2.5:0))} ${n(T+2.2)}C${n(cx-3)} ${n(T+2)} ${n(L+1)} ${n(cy-4)} ${n(L-.4)} ${n(cy-.5)}Z`;
 let back='',front='';
 if(hs===0||hs===1)front=`<path d="${top}" fill="${hr}"/>`;
 else if(hs===2){back=`<path d="M${n(L-1.3)} ${n(cy+7.5)}C${n(L-2.8)} ${n(T-3.2)} ${n(R+2.8)} ${n(T-3.2)} ${n(R+1.3)} ${n(cy+7.5)}Z" fill="${hr}"/>`;front=`<path d="${top}" fill="${hr}"/>`}
 else if(hs===3){back=`<circle cx="${cx}" cy="${n(T-1.6)}" r="3.1" fill="${hr}"/>`;front=`<path d="${top}" fill="${hr}"/>`}
 else if(hs===4)front=`<path d="M${n(L-.2)} ${n(cy+1)}C${n(L-.6)} ${n(cy-4)} ${n(L+1)} ${n(T+1.2)} ${n(L+2.6)} ${n(T+.8)}M${n(R+.2)} ${n(cy+1)}C${n(R+.6)} ${n(cy-4)} ${n(R-1)} ${n(T+1.2)} ${n(R-2.6)} ${n(T+.8)}" fill="none" stroke="${hr}" stroke-width="2.2" stroke-linecap="round"/>`;
 else front=[-3,-2,-1,0,1,2,3].map(i=>`<circle cx="${n(cx+i*fw/3.3)}" cy="${n(T+.6+Math.abs(i)*.75)}" r="2.7" fill="${hr}"/>`).join('');
 const ey=cy+.3,face=`<circle cx="${n(L)}" cy="${n(cy+1)}" r="1.6" fill="${sk}"/><circle cx="${n(R)}" cy="${n(cy+1)}" r="1.6" fill="${sk}"/><ellipse cx="${cx}" cy="${cy}" rx="${n(fw)}" ry="${n(fh)}" fill="${sk}"/>`;
 const feat=`<circle cx="${n(cx-2.6)}" cy="${n(ey)}" r=".9" fill="#2a2522"/><circle cx="${n(cx+2.6)}" cy="${n(ey)}" r=".9" fill="#2a2522"/><path d="M${n(cx-3.8)} ${n(ey-2)}l2.4-.5M${n(cx+3.8)} ${n(ey-2)}l-2.4-.5" stroke="${hr==='#cfcfcf'?'#9a9a9a':hr}" stroke-width=".9" stroke-linecap="round"/><path d="M${cx} ${n(ey+.6)}l-.6 2.2h1.1" fill="none" stroke="rgb(0 0 0/.22)" stroke-width=".6" stroke-linecap="round"/>`;
 const beard=br?`<path d="M${n(L+.4)} ${n(cy+1.5)}C${n(L+1)} ${n(cy+fh+1.5)} ${n(R-1)} ${n(cy+fh+1.5)} ${n(R-.4)} ${n(cy+1.5)}C${n(R-1.5)} ${n(cy+4.4)} ${n(L+1.5)} ${n(cy+4.4)} ${n(L+.4)} ${n(cy+1.5)}Z" fill="${hr}" opacity=".9"/>`:'';
 const mouth=`<path d="M${n(cx-2.3)} ${n(cy+4.3)}q2.3 ${n(sm)} 4.6 0" fill="none" stroke="${br?'#f3e3d6':'#8a4b3c'}" stroke-width=".9" stroke-linecap="round"/>`;
 const glasses=gl?`<g fill="none" stroke="#222" stroke-width=".7"><circle cx="${n(cx-2.7)}" cy="${n(ey)}" r="2.1"/><circle cx="${n(cx+2.7)}" cy="${n(ey)}" r="2.1"/><path d="M${n(cx-.6)} ${n(ey)}h1.2"/></g>`:'';
 const body=`<rect x="17.4" y="${n(cy+fh-2.5)}" width="5.2" height="6" fill="${sk}"/><path d="M5 41c1.4-7.6 7-10.8 15-10.8s13.6 3.2 15 10.8z" fill="${ja}"/><path d="M16.3 30.4l3.7 6.4l3.7-6.4z" fill="#fff"/>${tie?`<path d="M19.2 31.6h1.6l.9 6.2l-1.7 1.6l-1.7-1.6z" fill="${col}" stroke="#fff" stroke-width=".3"/>`:''}`;
 return `<svg class="av" width="${sz}" height="${sz}" viewBox="0 0 40 40" aria-hidden="true"><defs><clipPath id="avc"><circle cx="20" cy="20" r="20"/></clipPath></defs><g clip-path="url(#avc)"><circle cx="20" cy="20" r="20" fill="${col}"/>${back}${body}${face}${beard}${feat}${mouth}${glasses}${front}</g></svg>`;
}
function rowH(k,v,max,d,showD){
 return `<div class="row${k.me?' me':''}">${av(k.name,k.col,34)}<div class="who"><b>${esc(k.name)}${k.me?' (vous)':''}</b><span>${esc(pName(k.party))}</span></div><div class="bar"><i style="width:${clamp(v/max*100,0,100).toFixed(1)}%;background:${k.col}"></i></div><div class="val">${f1(v)} %${showD?`<small class="${d>.05?'up':d<-.05?'dn':''}">${Math.abs(d)<.05?'stable':sg(d)}</small>`:''}</div></div>`;
}
// carte : projection simple (longitude × cos 46,5°), centre de gravité de chaque région pour l'étiquette
const MAPK=56,prj=([lo,la])=>[(lo+5.2)*.688*MAPK,(51.3-la)*MAPK];
const MAPG=(()=>{const o={};for(const id in CARTE){const P=CARTE[id].split(' ').map(n=>prj(CPTS[n]));let A=0,cx=0,cy=0;P.forEach((p,i)=>{const q=P[(i+1)%P.length],c=p[0]*q[1]-q[0]*p[1];A+=c;cx+=(p[0]+q[0])*c;cy+=(p[1]+q[1])*c});A/=2;o[id]={d:'M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z',c:[cx/(6*A),cy/(6*A)]}}o.om={c:[58,492]};return o})();
const MAPOFF={idf:[0,2],cor:[-2,0],paca:[6,4],hdf:[0,6],ge:[8,0]};
function mapH(mode,reg){
 const ids=Object.keys(reg);
 const tiles=REGS.map((r,ri)=>{
  let fill,txt,ink='var(--ink)';
  if(mode==='me'){const v=reg.me?reg.me[r.id]:0,t=Math.round(10+clamp(v/40,0,1)*85);fill=`color-mix(in srgb,${s.me.col} ${t}%,var(--bg))`;txt=f1(v)+' %';if(t>=65&&lum(s.me.col)<.18)ink='#fff'}
  else{let best=null,bv=-1,sec=-1;ids.forEach(id=>{if(id==='div')return;const v=reg[id][r.id];if(v>bv){sec=bv;bv=v;best=id}else if(v>sec)sec=v});
   const k=cand(best),t=Math.round(45+clamp((bv-sec)/12,0,1)*55);fill=`color-mix(in srgb,${k.col} ${t}%,var(--bg))`;txt=f1(bv)+' %';if(t>=70&&lum(k.col)<.18)ink='#fff'}
  const G=MAPG[r.id]||{c:[0,0]},o=MAPOFF[r.id]||[0,0],X=G.c[0]+o[0],Y=G.c[1]+o[1],sh=(r.id==='cor'?`<circle cx="${G.c[0].toFixed(0)}" cy="${G.c[1].toFixed(0)}" r="40" fill="transparent" stroke="none"/>`:'')+(G.d?`<path d="${G.d}" style="fill:${fill}"/>`:`<rect x="8" y="446" width="100" height="92" rx="12" style="fill:${fill}" stroke-dasharray="7 5"/>`);
  return `<g class="tile${s.sel===r.id?' sel':''}" style="--i:${ri}" data-reg="${r.id}" tabindex="0" role="button" aria-label="${esc(r.l)} : ${txt}">${sh}<text x="${X.toFixed(0)}" y="${(Y-3).toFixed(0)}" class="tc" style="fill:${ink}">${r.c}</text><text x="${X.toFixed(0)}" y="${(Y+16).toFixed(0)}" class="tv" style="fill:${ink}">${txt}</text></g>`});
 return `<svg class="map" viewBox="0 0 580 565" role="group" aria-label="Carte des régions">${tiles.join('')}</svg>`;
}
// ===== Cartogramme des départements (lot E) =====
function cartoPos(deps){const n=deps.length,P=deps.map(d=>DEP_LL[d.code]||[0,0]);const xs=P.map(p=>p[0]),ys=P.map(p=>p[1]);
 const x0=Math.min(...xs),x1=Math.max(...xs),y0=Math.min(...ys),y1=Math.max(...ys),G=Math.max(2,Math.ceil(Math.sqrt(n)*1.3)),k=Math.cos(46*Math.PI/180);
 const sp=Math.max((x1-x0)*k,y1-y0)||1,used={},out={};
 deps.map((d,i)=>({d,i})).sort((a,b)=>b.d.population-a.d.population).forEach(({d,i})=>{const gx=(P[i][0]-x0)*k/sp*(G-1),gy=(y1-P[i][1])/sp*(G-1);let best=null;
  for(let x=0;x<G+2;x++)for(let y=0;y<G+2;y++){if(used[x+','+y])continue;const e=(x-gx)**2+(y-gy)**2;if(!best||e<best.e)best={x,y,e}}used[best.x+','+best.y]=1;out[d.code]=best});
 const mx=Math.min(...Object.values(out).map(p=>p.x)),my=Math.min(...Object.values(out).map(p=>p.y));for(const c in out){out[c].x-=mx;out[c].y-=my}return out}
function cartoH(rid){const deps=DEPS.filter(d=>d.region===rid);if(!deps.length)return '';const D=parrD(),pos=rid==='om'?Object.fromEntries(deps.map((d,i)=>[d.code,{x:i,y:0}])):cartoPos(deps);
 const W=Math.max(...Object.values(pos).map(p=>p.x))+1,H=Math.max(...Object.values(pos).map(p=>p.y))+1,clos=s.week>DEADLINE;
 const tl=deps.map(d=>{const n=D[d.code]||0,p=pos[d.code],cls=n>=PARR_MAX?'full':n>0?'some':'';
  return `<li class="dt ${cls}" style="grid-column:${p.x+1};grid-row:${p.y+1};--f:${Math.min(1,n/PARR_MAX).toFixed(2)}" title="${esc(d.nom)} : ${n} parrainage${n>1?'s':''}, ${d.communes} communes, ${d.population.toLocaleString('fr-FR')} habitants"><b>${d.code}</b><span>${esc(d.nom)}</span><i>${n}${n>PARR_MAX?' ⚠':''}</i></li>`}).join('');
 const vs=VILLES.filter(v=>v.reg===rid),M=maires();
 const mv=vs.map(v=>{const k=M[v.id].sup,kc=k&&cand(k);return `<li><b>${esc(v.nom)}</b> · ${esc(v.maire)} (${v.party==='div'?'sans étiquette':esc(pName(v.party))})<span class="sub">${k==='me'?'vous soutient':kc?'soutient '+esc(kc.name):'ne soutient personne'}</span></li>`}).join('');
 return `<div class="carto"><h4>Vos parrainages dans la région${clos?' (clos)':''}</h4><ol class="dts" style="--w:${W};--h:${H}" aria-label="Parrainages par département">${tl}</ol><p class="sub">Au-delà de ${PARR_MAX} signatures dans un département, elles ne comptent plus (⚠).${clos?'':' Une tournée des maires vise la région sélectionnée.'}</p>${mv?`<h4>Maires des grandes villes</h4><ul class="mrs">${mv}</ul>`:''}</div>`}
function regPanel(reg){
 const r=RG(s.sel),ids=Object.keys(reg),top=ids.map(id=>({k:cand(id),v:reg[id][r.id]})).filter(x=>x.k).sort((a,b)=>b.v-a.v).slice(0,3);
 return `<div class="regp"><div><h3>${esc(r.l)}</h3><p class="sub">${f1(r.pop).replace(',0','')} millions d’habitants${s.me.home===r.id?' · votre fief':''}</p>
 <ol class="mini">${top.map(x=>`<li><i class="sw" style="background:${x.k.col}"></i>${esc(x.k.name)}${x.k.me?' (vous)':''}<b>${f1(x.v)} %</b></li>`).join('')}</ol></div>
 <div class="compo">${SEGS.map(g=>`<div><span>${g.s}</span><i style="width:${(COMP[r.id][g.id]*100/0.4*100/100).toFixed(0)}%"></i><b>${Math.round(COMP[r.id][g.id]*100)} %</b></div>`).join('')}</div>${cartoH(r.id)}</div>`;
}
// mini-courbe des six dernières semaines (lot A) pour une valeur suivie dans s.hist
function spark(key,cur){const v=[...s.hist.slice(-6).map(h=>h[key]).filter(x=>x!=null),cur];if(v.length<3)return '';const lo=Math.min(...v),hi=Math.max(...v),r=hi-lo||1,W=54,H=16;
 const d=v.map((x,i)=>`${(i*W/(v.length-1)).toFixed(1)},${(H-1-(x-lo)/r*(H-2)).toFixed(1)}`).join(' '),up=v[v.length-1]>=v[0];return `<svg class="spk ${up?'up':'dn'}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${d}"/></svg>`}
function chip(l,v,cls,why,sp){return why?`<button class="chip${cls?' '+cls:''}" data-why="${why}" aria-label="${l} : ${String(v).replace(/<[^>]*>/g,'')}. Pourquoi ?"><span>${l} <i class="q" aria-hidden="true">?</i></span><b>${v}</b>${sp||''}</button>`:`<div class="chip${cls?' '+cls:''}"><span>${l}</span><b>${v}</b></div>`}

function metaH(){
 const sv='<button class="new" data-saves>Sauvegardes</button>';
 if(s.phase==='setup')return `<span>Partis et personnages fictifs</span>${sv}`;
 const me=s.me,nb=`${sv}<button class="new" data-ask>Nouvelle partie</button>`;
 const who=`<span class="mewho">${av(me.name,me.col,30)}<span><b>${esc(me.name)}</b><br>${esc(pName(me.party))}</span></span>`;
 if(s.phase==='play')return `${who}<span>Semaine du ${wk(s.week)} ${wkDate(s.week).getFullYear()}<br>1<sup>er</sup> tour dans ${pl(TURNS-s.week,'semaine')}</span><span class="pa" aria-label="Actions restantes : ${SLOTS.filter(S=>(s.sl||{})[S.id]).map(S=>S.l.toLowerCase()).join(', ')||'aucune'}">${SLOTS.map(S=>`<i class="${(s.sl||{})[S.id]?'on':''}" title="${S.l}"></i>`).join('')}</span>${nb}`;
 const lab={out:'Fin de campagne',r1:'1er tour · dimanche 18 avril 2027',r2:'Entre-deux-tours',fin:'2nd tour · dimanche 2 mai 2027'}[s.phase];
 return `${who}<span>${lab}</span>${nb}`;
}

function vSetup(){
 const su=s.setup,mov=su.party==='mov',P=mov?null:pObj(su.party),col=mov?MOVCOL:P.col,pr=PROFILES.find(p=>p.id===su.prof);
 return `<div class="setup"><div class="sform">
 <h2 class="big">Qui veut l’Élysée&nbsp;?</h2>
 <p class="lead">Lundi 14 décembre 2026. Dix-huit semaines avant le premier tour, le 18 avril. Gagnez la primaire de votre parti ou lancez votre mouvement, réunissez 500 parrainages, bâtissez un programme qui parle aux bons électeurs, tenez votre équipe et vos finances, puis rassemblez au second tour.</p>
 <label for="nm">Nom de votre candidat·e</label><input type="text" id="nm" maxlength="28" value="${esc(su.name)}" autocomplete="off">
 <h3>Votre parcours</h3><div class="pick">${PROFILES.map(p=>`<button class="opt${p.id===su.prof?' sel':''}" data-prof="${p.id}" aria-pressed="${p.id===su.prof}"><b>${p.name}</b><span>${p.d}</span></button>`).join('')}</div>
 <h3>Votre camp</h3><div class="pick">${PARTIES.map(p=>`<button class="opt${p.id===su.party?' sel':''}" data-party="${p.id}" aria-pressed="${p.id===su.party}"><b><i class="sw" style="background:${p.col}"></i>${p.name}</b><span>${p.fam} · primaire face à ${p.cand}</span><span class="diff">Difficulté : ${p.diff.toLowerCase()}</span></button>`).join('')}<button class="opt${mov?' sel':''}" data-party="mov" aria-pressed="${mov}"><b><i class="sw" style="background:${MOVCOL}"></i>Créer mon mouvement</b><span>Pas de primaire, programme à écrire, zéro parrainage</span><span class="diff">Difficulté : difficile</span></button></div>
 ${mov?`<label for="mv">Nom du mouvement</label><input type="text" id="mv" maxlength="28" value="${esc(su.mv)}" autocomplete="off"><div class="pick">${ORIS.map(o=>`<button class="opt${o.x===su.ori?' sel':''}" data-ori="${o.x}" aria-pressed="${o.x===su.ori}"><b>${o.l}</b></button>`).join('')}</div>`:''}
 <h3>Niveau de jeu</h3><p class="sub">Indépendant du camp choisi : un camp difficile en niveau Découverte reste jouable, un camp facile en niveau Chevronné ne l’est plus tant.</p><div class="pick">${LEVELS.map(l=>`<button class="opt${l.id===(su.lvl||'nor')?' sel':''}" data-lvl="${l.id}" aria-pressed="${l.id===(su.lvl||'nor')}"><b>${l.l}</b><span>${l.d}</span></button>`).join('')}</div>
 <div class="pick"><button class="opt${su.tuto!==false?' sel':''}" data-tutoset aria-pressed="${su.tuto!==false}"><b>${su.tuto!==false?'☑':'☐'} Tutoriel guidé</b><span>Un pas-à-pas pendant la première semaine de campagne</span></button></div>
 <div><button class="btn" data-start>Lancer la campagne</button></div></div>
 <aside class="poster" style="background:${col};color:${inkOn(col)}" aria-label="Votre affiche de campagne"><i class="ring"></i><i class="ring2"></i>
 <small>Élection présidentielle 2027</small><div class="pav">${av(su.name||'Alex Morel',col,120)}</div>
 <div><h2 id="pname">${esc(su.name||'Alex Morel')}</h2><p id="pparty">${esc(mov?(su.mv||'Nouvel Élan'):P.name)} · ${pr.name}</p><div class="flag"></div></div></aside></div>`;
}

// tutoriel de la première semaine : s.tuto = numéro d'étape, null quand terminé ou refusé
const TUTO=[
 {hl:'poll',t:'Bienvenue au QG',p:()=>`Voici les intentions de vote. Votre ligne est encadrée. Pour être élu·e, il faut finir dans les deux premiers le 18 avril, puis gagner le duel du 2 mai.`},
 {hl:'map',t:'La carte électorale',p:()=>`Chaque case est une région, colorée selon le candidat en tête. Touchez-en une : votre prochain meeting s’y tiendra. Visez les régions peuplées ou celles où votre camp est déjà fort.`},
 {hl:'chips',t:'Vos chiffres',p:()=>`Énergie, image, argent, parrainages… Touchez n’importe quelle pastille pour savoir d’où vient le chiffre et comment l’améliorer.`},
 {hl:'acts',t:'Votre agenda',p:()=>`Chaque semaine : une action pour vous, une pour votre équipe, une pour votre parti. ${inPrim()?`D’abord la primaire, le ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))} : une « Tournée des fédérations » convainc les adhérents.`:s.me.party==='mov'?'Un mouvement se structure d’abord : la « Convention fondatrice » apporte militants et notoriété.':'Pensez aux parrainages : il en faut 500 avant mars.'} Jouez une action maintenant.`},
 {hl:'acts',t:'Programme et alliances',p:()=>`L’onglet Programme rassemble trente mesures chiffrées : proposez-en, opposez-vous à d’autres, choisissez jusqu’à trois mesures phares. Plus tard, un petit parti pourra « Proposer une union » à un voisin idéologique, et tout candidat pourra négocier des ralliements contre un ministère.`},
 {hl:'acts',t:'Fin de semaine',p:()=>`Une fois vos actions jouées, touchez « Terminer la semaine ». Adversaires et événements entrent alors en jeu, et la une du samedi fait le bilan. Bonne campagne !`}
];
const tutoOn=()=>s.phase==='play'&&s.tuto!=null&&s.tuto<TUTO.length&&s.tab==='qg';
const tutoHl=()=>tutoOn()?TUTO[s.tuto].hl:'';
function tutoH(){
 if(!tutoOn())return '';const T=TUTO[s.tuto],last=s.tuto===TUTO.length-1;
 return `<section class="card tuto" aria-live="polite"><p class="kick">Tutoriel · étape ${s.tuto+1} sur ${TUTO.length}</p><h2 class="h2">${T.t}</h2><p>${T.p()}</p><div class="row2"><button class="btn sm alt" data-tuto="next">${last?'Terminer le tutoriel':'Suivant'}</button><button class="btn sm ghost" data-tuto="skip">Passer le tutoriel</button></div></section>`;
}
const tutoAdv=from=>{if(s.tuto===from)s.tuto++};

// « pourquoi ? » : explication de chaque chiffre à partir de l'état réel de la partie
const recent=re=>s.log.filter(e=>e.w>=s.week-1&&re.test(e.t)).slice(0,5);
const ul=a=>a.length?`<ul class="whyl">${a.map(x=>`<li>${x}</li>`).join('')}</ul>`:'';
const sondLine=()=>{const M=sondMoy();return `<p class="sub tight">Moyenne des ${SONDEURS.length} instituts : <b>${f1(M.m)} %</b> (de ${f1(M.lo)} à ${f1(M.hi)} % selon la méthode). <button class="whyb" data-why="instituts">Les instituts</button></p>`};
function whyH(id){
 const me=s.me,P=s.P,st=s.st;
 if(id==='debat'){const T=Object.entries(s.saillance).sort((a,b)=>b[1]-a[1]);
  return {t:'Au cœur du débat',b:`<p>Chaque thème a un poids dans la campagne : les mesures d’un thème très discuté comptent davantage dans le choix des électeurs, pour vous comme pour vos adversaires.</p>${ul(T.map(([t,v])=>`<b>${esc(MTH_L[t]||t)}</b> ×${f1(v)}`))}<p class="sub">Une mesure phare ajoute 0,25 au poids de son thème ; un événement de 0,15 à 0,4. Le poids revient vers 1 de 15 % par semaine. Parler de vos thèmes forts, c’est choisir le terrain du combat.</p>`}}
 if(id==='parti'){const p=s.pt,mov=s.me.party==='mov';
  return {t:`${mov?'Votre mouvement':'Votre parti'} : santé ${sante()}/100`,b:`<p>La santé du parti rend ses actions plus ou moins efficaces (×${f1(pf())}). Elle combine quatre éléments :</p>${ul([`Militants : <b>${Math.round(s.st.mil*1000).toLocaleString('fr-FR')}</b> (35 points au plus, plein à 14 000)`,`Unité : <b>${Math.round(p.unite)}/100</b> (25 points). Elle baisse avec les ruptures de ligne, les revirements et les apports à la campagne ; elle remonte avec les conventions et les consultations. Sous 35, des frondes éclatent.`,`Trésorerie du parti : <b>${eur(p.cash)}</b> (20 points, plein à 2,5 M€). Les cotisations des militants et des élus la remplissent chaque semaine.`,`Élus locaux : <b>${p.elus.toLocaleString('fr-FR')}</b> (20 points, plein à 500)`])}<p class="sub">Les actions du parti menées pour votre campagne (porte-à-porte, affichage, convention) comptent dans le plafond légal des dépenses.</p>`}}
 if(id==='cote'){const P=s.pv,maj=majC();return {t:`Cote de popularité du président : ${Math.round(P.cote)} %`,b:`<p>Chiffre fictif, propre à la partie. Chaque semaine, l’exécutif prend une décision (réforme, décret, 49.3, déplacement, crise) qui fait monter ou baisser sa cote et met des thèmes au cœur du débat. La cote revient lentement vers ${PRES.cote0} %.</p>${ul([`Elle porte ou freine le candidat de la majorité sortante (${esc(pName(PRES.party))})${maj?`, aujourd’hui ${maj===s.me?'vous':esc(maj.name)}, à ${Math.round((1-P.dist)*100)} %`:''}.`,'Sous 28 %, la tension monte au Parlement : remaniements et motions de censure deviennent probables.','Vos questions au gouvernement (action du parti) font baisser la cote.'])}`}}
 if(id==='instituts'){const L=sondages(),cs=actives().filter(k=>k.id!=='div').sort((a,b)=>P.nat[b.id]-P.nat[a.id]).slice(0,4);
  return {t:'Les instituts de sondage',b:`<p>Quatre instituts fictifs interrogent les électeurs chaque semaine. Leur méthode touche plus ou moins bien certains publics et chaque enquête a sa marge d’erreur : les chiffres diffèrent d’un institut à l’autre. Les barres du QG montrent l’estimation de votre équipe, sans ces biais.</p><div class="scroll"><table><tr><th>Institut</th>${cs.map(k=>`<th>${esc(k.me?'Vous':k.name)}</th>`).join('')}</tr>${L.map(x=>`<tr><td><b>${esc(x.I.l)}</b><br><small>${esc(x.I.m)}</small></td>${cs.map(k=>`<td>${f1(x.v[k.id])}</td>`).join('')}</tr>`).join('')}</table></div>${ul(SONDEURS.map(I=>{const b=Object.entries(I.b);return `<b>${esc(I.l)}</b> : ${b.length?b.map(([g,v])=>`${SEGS.find(x=>x.id===g).s} ${v>1?'sur':'sous'}-représentés`).join(', '):'échantillon équilibré'}`}))}<p class="sub">Un écart de deux ou trois points entre instituts est normal : regardez la tendance plutôt qu’un chiffre isolé.</p>`}}
 if(id==='sondage'){
  const L=levers(),pos=L.filter(x=>x.v>.005).sort((a,b)=>b.v-a.v),neg=L.filter(x=>x.v<-.005).sort((a,b)=>a.v-b.v);
  const sg2=SEGS.map(g=>({g,v:P.seg.me[g.id]})).sort((a,b)=>b.v-a.v),d=P.nat.me-s.prev.nat.me;
  return {t:`${f1(P.nat.me)} % des intentions de vote`,b:`<p>${Math.abs(d)<.05?'Stable depuis lundi.':`${sg(d)} point${Math.abs(d)>=2?'s':''} depuis lundi.`} Votre score part de votre socle électoral, puis chaque levier ci-dessous le pousse ou le freine (échelle ×10).</p>
   ${pos.length?`<h4>Ce qui vous porte</h4>${ul(pos.map(x=>`<b>${x.l}</b> ${sg(x.v*10)} · ${x.h}`))}`:''}${neg.length?`<h4>Ce qui vous freine</h4>${ul(neg.map(x=>`<b>${x.l}</b> ${sg(x.v*10)} · ${x.h}`))}`:''}
   <h4>Où sont vos électeurs</h4><p>Points forts : ${sg2.slice(0,2).map(x=>`${x.g.s.toLowerCase()} (${f1(x.v)} %)`).join(', ')}. Points faibles : ${sg2.slice(-2).map(x=>`${x.g.s.toLowerCase()} (${f1(x.v)} %)`).join(', ')}.</p>
   ${small(me.party)&&!inPrim()&&unionsDone()<UNI_N?'<p class="sub">Petit parti : une union avec un camp voisin peut changer la donne.</p>':''}`}}
 if(id==='image'){const pv=s.prev.img,c0=recent(/image [−+]\d/);
  return {t:`Image : ${Math.round(me.img)} sur 100`,b:`<p>L’image mesure la confiance que vous inspirez. Au-dessus de 50, elle vous rapporte des voix dans toutes les catégories ; au-dessous, elle vous en coûte.${pv!=null?` Lundi : ${Math.round(pv)}.`:''}</p>
   ${c0.length?`<h4>Ces deux dernières semaines</h4>${ul(c0.map(e=>esc(e.t)))}`:''}<h4>Ce qui la fait bouger</h4>${ul(['Gaffes télévisées, scandales, attaques contre vos adversaires (−2) et revirements de programme : en baisse','Ralliements « contre-nature » et marchandages : en baisse','Posture présidentielle, refus des compromissions, sérénité en débat : en hausse'])}`}}
 if(id==='not'){const pv=s.prev.not,c0=recent(/notoriété \+\d/);
  return {t:`Notoriété : ${Math.round(me.not)} sur 100`,b:`<p>Un candidat inconnu ne recueille pas de voix, même avec un bon programme. La notoriété ne baisse jamais.${pv!=null&&Math.round(pv)!==Math.round(me.not)?` Lundi : ${Math.round(pv)}.`:''}${s.week<OFFICIAL?` À partir de la campagne officielle (semaine du ${wk(OFFICIAL)}), l’égalité du temps de parole la porte à 55 au moins.`:''}</p>
   ${c0.length?`<h4>Récemment</h4>${ul(c0.map(e=>esc(e.t)))}`:''}<h4>Pour la faire monter</h4>${ul(['Matinale et plateau télé : +4 (moitié moins pendant la trêve des confiseurs)','Campagne numérique : +3','Meeting en région : +1, convention fondatrice : +4'])}`}}
 if(id==='energie'){const g=gaffeP();
  return {t:`Énergie : ${Math.round(s.energy)} sur 100`,b:`<p>Chaque action coûte de l’énergie (de 5 à 15). Vous récupérez 30 points chaque semaine, 35 avec une journée de repos.</p>${ul([`Risque actuel de gaffe à la télévision : <b>${Math.round(g*100)} %</b>`,`Sous 35 d’énergie, ce risque grimpe de 15 points`,`Un bon porte-parole le réduit de 4 points par niveau`])}`}}
 if(id==='cash'){const F=weekFin(),n=F.dons-F.costs,w=s.flags.wfin;
  return {t:`Trésorerie : ${eur(st.cash)}`,b:`<p>Chaque samedi, les dons de vos militants et sympathisants arrivent, et l’équipe est payée.</p>${ul([`Dons attendus : <b>${eur(F.dons)}</b> (militants et notoriété)`,`Frais d’équipe : <b>${eur(F.costs)}</b> (${pl(s.lts.length,'lieutenant')})`,`Solde hebdomadaire : <b class="${n>=0?'up':'dn'}">${n>=0?'+':''}${eur(n)}</b>`])}${w?`<p class="sub">Semaine dernière : dons ${eur(w.dons)}, frais ${eur(w.costs)}.</p>`:''}<h4>Trouver de l’argent</h4>${ul(['Levée de fonds : environ 0,3 à 0,45 M€, davantage avec un trésorier','Prêt bancaire (sans action) : à partir de la 3e semaine et de 7 % dans les sondages, deux au plus','Sous zéro, les salaires sont payés en retard et la loyauté de l’équipe baisse'])}`}}
 if(id==='dep'){const ok=P.nat.me>=5,ceil=CEIL1*(ok?.475:.0475);
  return {t:`Dépenses : ${eur(st.spent)} sur ${f1(CEIL1)} M€`,b:`<p>La loi plafonne les dépenses de campagne à 16,851 M€ au premier tour (22,509 M€ pour les deux finalistes). Au plafond, plus aucune action payante n’est possible.</p>${ul([`Reste avant le plafond : <b>${eur(Math.max(0,CEIL1-st.spent))}</b>`,`L’État rembourse jusqu’à 47,5 % du plafond au-delà de 5 % des voix, 4,75 % en dessous`,`Avec votre score actuel (${f1(P.nat.me)} %), remboursement estimé : <b>${eur(Math.min(st.spent,ceil))}</b>`])}`}}
 if(id==='dette'){const ok=P.nat.me>=5,re=Math.min(st.spent,CEIL1*(ok?.475:.0475)),bal=st.cash+re-st.debt;
  return {t:`Dette : ${eur(st.debt)}`,b:`<p>${pl(st.loans,'prêt')} bancaire${st.loans>1?'s':''} à rembourser après l’élection, grâce au remboursement de l’État.</p>${ul([`Remboursement estimé avec votre score actuel : ${eur(re)}`,`Solde final estimé si l’élection avait lieu aujourd’hui : <b class="${bal>=0?'up':'dn'}">${eur(bal)}</b>`,'Sous 5 % des voix, le remboursement chute à 4,75 % du plafond : gare à la dette'])}`}}
 if(id==='mil'){const g=.3+.25*c('terr');
  return {t:`${Math.round(st.mil*1000).toLocaleString('fr-FR')} militants`,b:`<p>Les militants financent la campagne et grossissent d’eux-mêmes chaque semaine.</p>${ul([`Recrutement spontané : environ ${Math.round(g*1000).toLocaleString('fr-FR')} par semaine${c('terr')?' grâce à votre responsable du terrain':', davantage avec un responsable du terrain'}`,`Leurs dons : ${eur(st.mil*.009)} par semaine`,'Meetings, convention, sondage dramatisé : en hausse ; rupture avec la ligne du parti : en baisse'])}`}}
 if(id==='parr'){const left=Math.max(0,DEADLINE-s.week+1),y=28+12*c('elus')+(s.setup.prof==='mai'?18:0)+9,V=parrV(),need=Math.max(0,500-V.valid);
  const byR=REGS.map(g=>{const ds=DEPS.filter(d=>d.region===g.id);return {g,n:ds.reduce((a,d)=>a+(parrD()[d.code]||0),0),k:ds.filter(d=>parrD()[d.code]>0).length,t:ds.length}});
  return {t:s.week>DEADLINE?'Parrainages validés':`${V.valid} parrainages valables sur 500`,b:s.week>DEADLINE?'<p>Le Conseil constitutionnel a validé votre candidature.</p>':`<p>Il faut 500 signatures d’élus, venant d’au moins 30 départements, avant le vendredi ${fmtD(new Date(START[0],START[1],START[2]+7*DEADLINE+4))}. Au-delà de 50 dans un même département, les signatures sont publiées mais ne comptent pas. Sans elles, pas de candidature.</p>${ul([`<b>${V.valid}</b> signatures valables sur ${V.tot} reçues${V.over?` (${V.over} en trop dans des départements déjà à 50)`:''}`,`<b>${V.deps}</b> départements sur 30 au moins${V.deps>=PARR_DEP?' : condition remplie':''}`,`Il en manque <b>${need}</b>, il reste ${pl(left,'semaine')}`,`Une tournée des maires en rapporte environ ${y}${c('elus')?'':' (davantage avec un responsable des relations avec les élus)'}`,need?`Soit environ <b>${pl(Math.ceil(need/y),'tournée')}</b> à caser d’ici là`:'Objectif atteint : gardez une marge de sécurité','Sélectionnez une région sur la carte pour y concentrer la prochaine tournée ; le soutien d’un maire de grande ville apporte aussi des signatures'])}<table class="wt"><tr><th>Région</th><th>Signatures</th><th>Départements</th></tr>${byR.map(x=>`<tr><td>${esc(x.g.l)}</td><td>${x.n}</td><td>${x.k} / ${x.t}</td></tr>`).join('')}</table><p class="sub">Règle : ${esc(TER.meta.regle_parrainages.texte)} Source : <a href="${TER.meta.regle_parrainages.source.url}" target="_blank" rel="noopener">${esc(TER.meta.regle_parrainages.source.organisme)}</a>. Départements : ${esc(TER.meta.source_departements.organisme)}, populations de référence 2023.</p>`}}
 if(id==='prim'){
  return {t:`Primaire : ${Math.round(s.prim.me)} % estimés`,b:`<p>Les adhérents de ${esc(pName(me.party))} votent le ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))}. Il faut plus de 50 %, avec une marge d’erreur de quelques points.</p>${ul([`Tournée des fédérations : +${f1(4+c('terr')*.8+c('elus')*.4)} environ`,`Sondages au-dessus de votre niveau de départ : +1,5 par semaine, en dessous : −1,5`,'Mesure en rupture avec la ligne du parti : −3','Le débat de la primaire et un baron influent peuvent aussi peser'])}`}}
 return {t:'Pourquoi ?',b:''};
}

function misH(){const L=(s.missions||[]).map(x=>({x,M:MIS(x.id)})).filter(o=>o.M);if(!L.length)return '';
 return `<div class="mis"><h3>Missions en cours</h3><ul>${L.map(({x,M})=>{const n=x.until-s.week;return `<li><span class="mtag ${x.src}">${x.src==='parti'?(s.me.party==='mov'?'Mouvement':'Parti'):'Campagne'}</span><b>${esc(M.t(x.p))}</b><span class="sub">${esc(M.pr(x.p))} · ${n<=0?'dernière semaine':'encore '+pl(n+1,'semaine')} · récompense : ${RW[M.rw].l}${x.src==='parti'?' · échec : unité −4':''}</span></li>`}).join('')}</ul></div>`}
function actBtn(x){const w=why(x),cost=x.pcost!=null&&x.pcost?`${eur(x.pcost)} du parti`:x.cost?eur(x.cost):'Gratuit',lab=x.id==='meet'||x.id==='pap'?`${x.t} · ${RG(s.sel).l}`:x.t;
 return `<button class="act" data-act="${x.id}"${w?' disabled':''}><b>${esc(lab)}</b><span>${w?esc(w):x.d}</span><em>${(x.ap??1)?'':'Sans action · '}${cost}${x.en?` · énergie −${x.en}`:''}${x.role||SLOT_OF[x.id]==='eq'&&{spot:1,fonds:1,maires:1}[x.id]?` · risque d’échec ${Math.round(teamFail(x.role||{spot:'pp',fonds:'tre',maires:'elus'}[x.id])*100)} %`:''}</em></button>`}
function vQG(){
 const P=s.P,cs=actives(),rows=cs.map(k=>({k,v:P.nat[k.id]})).sort((a,b)=>b.v-a.v),max=rows[0].v*1.04;
 const real=rows.filter(r=>r.k.id!=='div'),qual=real.slice(0,2).some(r=>r.k.me),second=real[1]?real[1].v:0;
 const a=ACTS,acts=visibleActs(),hl=tutoHl();
 const primBox=inPrim()?`<div class="prim"><div class="primh"><b>Primaire de ${esc(pName(s.me.party))}</b><span>Vote des adhérents le dimanche ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))}</span></div><div class="duelbar"><i style="width:${s.prim.me.toFixed(0)}%;background:${s.me.col}"></i></div><div class="primh"><span>Vous ${Math.round(s.prim.me)} %</span><span>${esc(s.prim.rival)} ${Math.round(100-s.prim.me)} %</span></div><p class="sub">Estimation interne. Les adhérents récompensent la fidélité à la ligne du parti et les bons sondages. <button class="whyb" data-why="prim">Pourquoi ?</button></p></div>`:'';
 return `${tutoH()}<p class="debat"><b>Au cœur du débat cette semaine :</b> ${topThemes(3).map(t=>esc(MTH_L[t]||t)).join(' · ')||'aucun thème ne domine encore'} <button class="whyb" data-why="debat">Pourquoi ?</button></p><div class="main">
 <section class="card a-poll${hl==='poll'?' hl':''}"><h2 class="h2">Intentions de vote au 1<sup>er</sup> tour</h2><p class="sub">${inPrim()?'Hypothèse où vous êtes le candidat de votre parti. ':''}Variation depuis lundi.</p>
 <div class="poll">${rows.map(r=>rowH(r.k,r.v,max,r.v-(s.prev.nat[r.k.id]??r.v),true)).join('')}</div>
 <p class="sub tight">${qual?'Vous seriez qualifié·e pour le second tour.':`Qualification : ${f1(second)} %, il vous manque ${f1(second-P.nat.me)} points.`} <button class="whyb" data-why="sondage">Pourquoi ce score ?</button></p>${sondLine()}${primBox}</section>
 <section class="card a-map${hl==='map'?' hl':''}"><div class="cardh"><h2 class="h2">Carte électorale</h2><div class="seg2"><button data-mm="lead" aria-pressed="${s.mapMode==='lead'}">Qui mène</button><button data-mm="me" aria-pressed="${s.mapMode==='me'}">Votre score</button></div></div>
 <div class="mapw">${mapH(s.mapMode,P.reg)}${regPanel(P.reg)}</div><p class="sub">Carte simplifiée, outre-mer en encadré. Touchez une région pour la cibler avec un meeting ou une tournée des maires, et voir ses départements.</p></section>
 <section class="card a-acts${hl==='acts'?' hl':''}"><div class="acthead"><div><h2 class="h2">Agenda de la semaine</h2><p class="sub">Une action pour vous, une pour votre équipe, une pour votre parti · ${pl(s.ap,'action')} restante${s.ap>1?'s':''}${TREVE.includes(s.week)?' · trêve des confiseurs : médias à moitié efficaces':''}${s.week>=OFFICIAL?' · campagne officielle : temps de parole égal':''}</p></div><button class="btn" data-end>${s.ap>0?'Terminer la semaine':'Semaine suivante'}</button></div>
 <div class="chips${hl==='chips'?' hl':''}">${chip('Énergie',Math.round(s.energy),s.energy<35?'warn':'','energie')}${chip('Image',Math.round(s.me.img),s.me.img<35?'warn':'','image',spark('img',s.me.img))}${chip('Notoriété',Math.round(s.me.not),'','not')}${chip('Trésorerie',eur(s.st.cash),s.st.cash<.3?'warn':'','cash',spark('cash',s.st.cash))}${chip('Dépenses',`${eur(s.st.spent)} / ${f1(CEIL1)}`,'','dep')}${s.st.debt?chip('Dette',eur(s.st.debt),'','dette'):''}${chip('Militants',Math.round(s.st.mil*1000).toLocaleString('fr-FR'),'','mil')}${chip(s.me.party==='mov'?'Mouvement':'Parti',sante()+' / 100',sante()<40?'warn':'','parti')}${chip('Parrainages',s.week>DEADLINE?'Validés':`${parrV().valid} / 500`,s.week<=DEADLINE&&!parrOK()&&DEADLINE-s.week<=3?'warn':'','parr',s.week<=DEADLINE?spark('parr',s.st.parr):'')}</div>
 ${misH()}
 ${SLOTS.map(S=>{const L=acts.filter(x=>slotsOf(x)[0]===S.id),left=(s.sl||{})[S.id]||0;return `<div class="slot3${left?'':' done'}"><div class="slh"><h3>${S.l}</h3><span class="slb">${left?'1 action disponible':'Action faite'}</span></div><p class="sub">${S.d}${S.id==='eq'?` · loyauté moyenne ${f1(avgLoy())}/5`:S.id==='pa'?` · santé du parti ${sante()}/100`:''}${S.id==='me'?' · une mesure peut aussi être portée par le parti':''}</p><div class="acts">${L.map(actBtn).join('')}</div></div>`}).join('')}</section>
 </div>`;
}
function vElec(){
 const P=s.P,L=levers(),cs=actives();
 const lv=L.map(x=>{const w=clamp(Math.abs(x.v)/.6*50,0,50);return `<div class="lev"><span><b>${x.l}</b><br><small>${x.h}</small></span><div class="lbar"><i class="${x.v<0?'neg':''}" style="width:${w.toFixed(1)}%;${x.v<0?`right:50%`:`left:50%`}"></i><em></em></div><b class="lv ${x.v>.005?'up':x.v<-.005?'dn':''}">${sg(x.v*10)}</b></div>`}).join('');
 const mxS=Math.max(10,...SEGS.flatMap(g=>cs.map(k=>P.seg[k.id][g.id])))*1.08;
 const rows=SEGS.map(g=>{const v=P.seg.me[g.id],d=v-(s.prev.seg.me?.[g.id]??v),ld=cs.filter(k=>k.id!=='div').sort((a,b)=>P.seg[b.id][g.id]-P.seg[a.id][g.id])[0],lv=P.seg[ld.id][g.id];
  const key=THEMES.map(t=>({t,sa:PREF[g.id][t.id][1],pr:PREF[g.id][t.id][0]})).sort((a,b)=>b.sa-a.sa).slice(0,3).map(x=>{const p=s.me.pos[x.t.id];const st=p==null?'muet':Math.abs(p-x.pr)<=1?'ok':Math.abs(p-x.pr)>=2?'ko':'mid';return `<span class="th ${st}">${esc(x.t.l)}</span>`}).join('');
  return `<div class="sgr"><div class="sgh"><b>${g.l}</b><span class="sub">${Math.round(g.w*100)} % des électeurs · participation ${Math.round(g.t*100)} %</span></div>
  <div class="sgb" role="img" aria-label="${esc(g.l)} : vous ${f1(v)} %, ${ld.me?'en tête':esc(ld.name)+' en tête à '+f1(lv)+' %'}"><i style="width:${(v/mxS*100).toFixed(1)}%;background:${s.me.col}"></i>${ld.me?'':`<em style="left:${(lv/mxS*100).toFixed(1)}%;background:${ld.col}"></em>`}</div>
  <div class="sgv"><span><b>Vous ${f1(v)} %</b> <small class="${d>.05?'up':d<-.05?'dn':''}">${Math.abs(d)<.05?'stable':sg(d)}</small></span><span class="sub">${ld.me?'Vous êtes en tête':`En tête : ${esc(ld.name)} ${f1(lv)} %`}</span></div><div class="ths">${key}</div></div>`}).join('');
 return `<div class="cols"><section class="card"><h2 class="h2">Pourquoi vous montez ou baissez</h2><p class="sub">Contribution de chaque levier à votre attractivité, par rapport à un candidat moyen. Échelle ×10.</p><div class="levs">${lv}</div></section>
 <section class="card"><h2 class="h2">Votre électorat</h2><p class="sub">Votre score dans chaque catégorie (barre) et celui du candidat en tête (trait de couleur). Les thèmes clés sont colorés selon votre position : en phase, à mi-chemin, en décalage, ou sans position.</p>
 <div class="sgs">${rows}</div>
 <p class="legend"><span class="th ok">En phase</span><span class="th mid">À mi-chemin</span><span class="th ko">En décalage</span><span class="th muet">Sans position</span></p></section></div>`;
}
// ===== Chiffrage et onglet « Le pays » (SPEC-mesures §6) =====
const numFr=v=>typeof v==='number'?v.toLocaleString('fr-FR',{maximumFractionDigits:2}):String(v);
const unitFr=u=>u&&u.startsWith('%')?' '+u:u?' '+u:'';
const valFr=I=>numFr(I.valeur)+(typeof I.valeur==='number'?unitFr(I.unite):'');
const STATUT_I={constate:'Constaté',prevision:'Prévision',objectif:'Objectif',calcul:'Calcul'};
const srcH=src=>src&&src.url?`<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer">${esc(src.organisme)}${src.titre?' · '+esc(src.titre):''}</a>`:src?esc(src.organisme||''):'';
// Indicateurs du programme (lot A) : une phrase-bilan, trois jauges, l'effet sur l'opinion ; les instituts en détail repliable
const REF3={organisme:'Traités européens, protocole n° 12 sur la procédure concernant les déficits excessifs',url:'https://eur-lex.europa.eu/legal-content/FR/TXT/?uri=CELEX:12016E/PRO/12'};
const srcMini=src=>src&&src.url?`<a href="${esc(src.url)}" target="_blank" rel="noopener noreferrer" title="${esc(src.organisme+(src.titre?' · '+src.titre:''))}">source</a>`:'';
function credTxt(c){return c>=75?'les économistes le jugent crédible':c>=55?'les économistes le jugent plutôt crédible':c>=40?'les économistes émettent des doutes':'les économistes le jugent peu crédible'}
function bilanTxt(ch,prog){const c=-ch.sol,b=DEF_BASE();
 return `${Math.abs(c)<1?'Votre programme est à peu près neutre pour les finances publiques':c>0?`Votre programme coûte ${f1(c)} Md€ par an`:`Votre programme rapporte ${f1(-c)} Md€ par an`}. ${Math.abs(ch.def-b)<.05?`Le déficit 2027 resterait à ${f1(b)} % du PIB`:`Il porterait le déficit 2027 à ${f1(ch.def)} % du PIB, contre ${f1(b)} % prévu sans lui`} ; ${credTxt(prog.credibilite)}.`}
function opinionH(prog){const v={};SEGS.forEach(g=>v[g.id]=0);
 for(const id in prog.pos){const p=prog.pos[id],m=MIDX[id];if(!p||!m)continue;const es=PJ(m).effet_segments,k=(p==='pour'?1:-1)*(prog.phare.includes(id)?1.4:1);SEGS.forEach(g=>v[g.id]+=k*(es[g.id]||0))}
 const mx=Math.max(4,...Object.values(v).map(Math.abs));
 return `<div class="opi">${SEGS.map(g=>{const x=v[g.id],w=Math.abs(x)/mx*50;return `<div class="opr"><span>${g.s}</span><div class="opb"><i class="${x<0?'neg':''}" style="width:${w.toFixed(1)}%;${x<0?'right:50%':'left:50%'}"></i><em></em></div><b class="${x>.05?'up':x<-.05?'dn':''}">${Math.abs(x)<.05?'neutre':x>0?'séduits':'refroidis'}</b></div>`}).join('')}</div>`}
function chiffrageH(prog,brief){
 const ch=chiffrage(prog),inv=progIds(prog,'pour').some(id=>MIDX[id]&&isInvest(MIDX[id])),cost=-ch.sol,base=DEF_BASE(),cred=Math.round(prog.credibilite);
 const notes=INSTITUTS.map(I=>`<li><b>${esc(I.l)}</b> <span class="note-${ch[I.id].note}">${ch[I.id].note}</span><span class="sub"> · déficit ${f1(ch[I.id].d)} % · ${esc(I.b)} : ${esc(I.h)}</span></li>`).join('');
 const def=indic('credits_defense_2026'),pc=def?Math.abs(cost)/def.valeur*100:0,stab=indic('deficit_stabilisant_dette');
 const SC=Math.max(60,Math.abs(cost)*1.15),cw=Math.abs(cost)/SC*50,DM=Math.max(8,ch.def+1,base+1),P=x=>(clamp(x,0,DM)/DM*100).toFixed(1);
 const nc=NOTES.indexOf(ch.comite.note),pts=8*(2-nc);
 return `<div class="chf"><p class="bilan">${bilanTxt(ch,prog)}</p>
 <div class="gauges">
  <div class="gauge"><h4>Coût par an</h4><p class="gv ${cost>.5?'dn':cost<-.5?'up':''}">${Math.abs(cost)<.05?'0':cost>0?f1(cost)+' Md€ de dépenses nettes':f1(-cost)+' Md€ de recettes nettes'}</p>
   <div class="gbar div" role="img" aria-label="Solde du programme : ${sg(ch.sol)} milliards d’euros par an"><i class="${cost>0?'neg':''}" style="width:${cw.toFixed(1)}%;${cost>0?'right:50%':'left:50%'}"></i><em></em></div><div class="gax"><span>coûte</span><span>rapporte</span></div>
   <p class="sub">Fourchette des estimations publiées : ${sg(ch.bas)} à ${sg(ch.haut)} Md€.${def&&Math.abs(cost)>=1?` Repère : ${Math.round(pc)} % du budget de la Défense (${numFr(def.valeur)} Md€ en 2026, calcul).`:''}</p></div>
  <div class="gauge"><h4>Déficit public 2027</h4><p class="gv ${ch.def>base+.05?'dn':ch.def<base-.05?'up':''}">${f1(ch.def)} % du PIB</p>
   <div class="gbar" role="img" aria-label="Déficit 2027 : ${f1(ch.def)} % du PIB avec votre programme, ${f1(base)} % sans"><i class="${ch.def>base+.05?'neg':ch.def<base-.05?'pos':''}" style="width:${P(ch.def)}%"></i><b class="mk base" style="left:${P(base)}%"></b><b class="mk ref" style="left:${P(3)}%"></b></div>
   <ul class="gleg"><li><i class="mk base"></i>Sans votre programme : ${f1(base)} % (${srcMini(indic('deficit_public_2027').source)})</li><li><i class="mk ref"></i>Valeur de référence européenne : 3 % (${srcMini(REF3)})</li>${stab?`<li>Pour stabiliser la dette, il aurait fallu ${numFr(stab.valeur)} % en 2025 (${srcMini(stab.source)})</li>`:''}</ul></div>
  <div class="gauge"><h4>Crédibilité</h4><p class="gv">${cred} / 100</p>
   <div class="gbar" role="img" aria-label="Crédibilité ${cred} sur 100"><i class="pos" style="width:${cred}%"></i><b class="mk ref" style="left:60%"></b></div>
   <ul class="gleg"><li>Point de départ : 60</li><li>Note du Comité (déficit projeté ${f1(ch.def)} %) : ${ch.comite.note}, soit ${pts>=0?'+':'−'}${Math.abs(pts)}</li><li>Accord des trois instituts : écart de ${f1(ch.ecart)} point${ch.ecart>=2?'s':''}, ${ch.ecart<=.4?'+5':'aucun bonus'}</li></ul></div>
 </div>
 <h4>Qui est séduit, qui est refroidi</h4><p class="sub">Effet de vos positions sur chaque catégorie d’électeurs. C’est un réglage du jeu, pas une étude d’impact.</p>${opinionH(prog)}
 ${brief?'':`<details class="chfi"><summary>Le détail des trois instituts</summary><ul class="insts">${notes}</ul><p class="sub">Les trois instituts sont fictifs. Ils retiennent des hypothèses différentes dans la fourchette publiée pour chaque mesure ; les économies sont prises à leur estimation centrale. Barème : A jusqu’à 4 % de déficit, B jusqu’à 4,8 %, C jusqu’à 5,5 %, D jusqu’à 6,5 %, E au-delà.</p></details>`}
 ${inv?'<p class="sub">Les investissements chiffrés en coût total (comme un programme de réacteurs) sont étalés sur 10 ans.</p>':''}
 <p class="sub">1 point de PIB ≈ ${numFr(PT_PIB())} Md€ (${srcH(FP.meta.conversion_utile.source)}). Montants issus des sources publiques citées dans chaque mesure.</p></div>`}
function indH(I){const F=s.fict[I.id];
 return `<div class="ind"><div class="indh"><b>${esc(I.libelle)}</b><span class="badge">${STATUT_I[I.statut]||esc(I.statut)}</span></div>
 <p class="indv">${esc(valFr(I))} <small class="sub">${esc(I.periode||'')}</small></p>
 ${F?`<p class="note warn"><span class="badge ko">Fiction</span> ${esc(numFr(F.v))}${esc(unitFr(I.unite))} · ${esc(F.why)}</p>`:''}
 ${I.note?`<p class="sub">${esc(I.note)}</p>`:''}<p class="src">${srcMini(I.source)}</p></div>`}
// Onglet « Le pays » (lot A) : six tuiles essentielles, puis le détail par thème en sections repliables
const myMes=ids=>progIds(s.prog,'pour').concat(progIds(s.prog,'contre')).filter(id=>MIDX[id]&&(MIDX[id].indicateurs_lies||[]).some(x=>ids.includes(x)));
const TILES=[
 {t:'Déficit public',ids:['deficit_public_2025','deficit_public_2026','deficit_public_2027'],w:'Ce que l’État et les administrations dépensent de plus que ce qu’ils encaissent, chaque année. Il s’ajoute à la dette.'},
 {t:'Dette publique',ids:['dette_publique_2025','dette_publique_t2_2026','dette_publique_2027'],w:'Le total des emprunts accumulés. Plus elle est haute, plus les intérêts pèsent sur le budget.'},
 {t:'Croissance',ids:['croissance_2025','croissance_t3_2026'],w:'L’évolution de la richesse produite. Elle fait rentrer des impôts et crée des emplois.'},
 {t:'Chômage',ids:['chomage_t3_2026','chomage_jeunes_t3_2026'],w:'La part des actifs qui cherchent un emploi sans en trouver.'},
 {t:'Prix',ids:['inflation_nov_2026','inflation_energie_nov_2026'],w:'La hausse des prix sur un an : elle rogne le pouvoir d’achat si les revenus ne suivent pas.'},
 {t:'Climat',ids:['ges_2024','ges_2025_estimation','ges_objectif_2030'],w:'Les émissions de gaz à effet de serre et l’objectif fixé pour 2030.'}];
const pct1=I=>I?numFr(I.valeur)+(typeof I.valeur==='number'&&I.unite&&I.unite.startsWith('%')?' %':''):'';
// mini-courbe à points : l'axe ne part pas de zéro, chaque valeur est écrite
function miniBars(L,unit){const W=240,H=92,lo=Math.min(...L.map(x=>x.v)),hi=Math.max(...L.map(x=>x.v)),r=(hi-lo)||1,X=i=>30+i*(W-60)/(L.length-1),Y=v=>26+(1-(v-lo)/r)*34;
 const main=L.filter(x=>!x.me),me=L.findIndex(x=>x.me);
 return `<svg class="mline" viewBox="0 0 ${W} ${H}" role="img" aria-label="${L.map(x=>x.l+' : '+f1(x.v)+unit).join(', ')}"><polyline points="${main.map((x,i)=>X(i)+','+Y(x.v).toFixed(1)).join(' ')}"/>${me>0?`<line class="me" x1="${X(me-1)}" y1="${Y(L[me-1].v).toFixed(1)}" x2="${X(me)}" y2="${Y(L[me].v).toFixed(1)}"/>`:''}
 ${L.map((x,i)=>`<circle cx="${X(i)}" cy="${Y(x.v).toFixed(1)}" r="${x.me?5:4}" class="${x.me?'me':''}"/><text x="${X(i)}" y="${(Y(x.v)-10).toFixed(1)}" class="mv${x.me?' me':''}">${f1(x.v)}${unit}</text><text x="${X(i)}" y="${H-4}" class="ml">${x.l}</text>`).join('')}</svg>`}
function tileH(T){const I=T.ids.map(indic),ch=chiffrage(s.prog),fx=T.ids.find(id=>s.fict[id]),n=myMes(T.ids).length;let big='',extra='';
 if(T.t==='Déficit public'){big=`${pct1(I[0])} du PIB <small>en 2025</small>`;extra=miniBars([{l:'2025',v:I[0].valeur},{l:'2026',v:I[1].valeur},{l:'2027 cible',v:I[2].valeur},{l:'avec vous',v:ch.def,me:1}],' %')}
 else if(T.t==='Dette publique'){const dv=I[2].valeur+(ch.def-DEF_BASE());big=`${pct1(I[1])} du PIB <small>mi-2026</small>`;extra=miniBars([{l:'fin 2025',v:I[0].valeur},{l:'mi-2026',v:I[1].valeur},{l:'2027 prév.',v:I[2].valeur},{l:'avec vous',v:dv,me:1}],' %')+'<p class="sub">« Avec vous » : prévision 2027 corrigée de l’écart de déficit de votre programme (calcul).</p>'}
 else if(T.t==='Croissance'){big=`${pct1(I[0])} <small>en 2025</small>`;extra=`<p class="sub">${esc(I[1].libelle)} : <b>${numFr(I[1].valeur)} %</b> sur le trimestre.</p>`}
 else if(T.t==='Chômage'){big=`${pct1(I[0])} <small>${esc(I[0].periode)}</small>`;extra=`<p class="sub">Chez les 15-24 ans : <b>${pct1(I[1])}</b>.</p>`}
 else if(T.t==='Prix'){big=`${pct1(I[0])} <small>sur un an</small>`;extra=`<p class="sub">Énergie : <b>${numFr(I[1].valeur)} %</b> sur un an.</p>`}
 else {const e=I[1].valeur,o=I[2].valeur,s0=I[0].valeur,p=clamp((s0-e)/(s0-o),0,1);big=`${numFr(e)} Mt <small>en 2025 (estimation)</small>`;extra=`<div class="gbar" role="img" aria-label="Chemin parcouru vers l’objectif 2030 : ${Math.round(p*100)} %"><i class="pos" style="width:${(p*100).toFixed(0)}%"></i></div><p class="sub">Objectif 2030 : ${numFr(o)} Mt. Chemin parcouru depuis 2024 : ${Math.round(p*100)} % (calcul).</p>`}
 return `<article class="tile2"><h3>${T.t}</h3><p class="tbig">${big}</p>${extra}
  ${fx?`<p class="note warn"><span class="badge ko">Fiction</span> ${esc(indic(fx).libelle)} : ${esc(numFr(s.fict[fx].v))}${esc(unitFr(indic(fx).unite))} · ${esc(s.fict[fx].why)}</p>`:''}
  <p class="sub">${T.w}</p><p class="tfoot">${n?`<b>${n} mesure${n>1?'s':''} de votre programme agi${n>1?'ssent':'t'} ici.</b> `:''}Sources : ${[...new Map(I.filter(x=>x&&x.source&&x.source.url).map(x=>[x.source.organisme.replace(/\s*\(.*\)/,''),x.source])).entries()].slice(0,3).map(([o,sr])=>`<a href="${esc(sr.url)}" target="_blank" rel="noopener noreferrer" title="${esc(sr.titre||'')}">${esc(o)}</a>`).join(' · ')}</p></article>`}
// ===== Onglet « Le pouvoir » (lot C) =====
const grpCol=g=>g==='div'?'#8a8f98':PARTIES.find(p=>p.id===g).col;
const grpName=g=>g==='div'?'Non-inscrits et divers':pName(g);
function hemi(seats,rows,label){const tot=Object.values(seats).reduce((a,b)=>a+b,0),R0=34,R1=92,rad=[];for(let i=0;i<rows;i++)rad.push(R0+i*(R1-R0)/(rows-1));
 const sr=rad.reduce((a,b)=>a+b,0);let ns=rad.map(r=>Math.round(tot*r/sr));ns[rows-1]+=tot-ns.reduce((a,b)=>a+b,0);
 const dots=[];rad.forEach((r,i)=>{const n=ns[i];for(let j=0;j<n;j++){const a=Math.PI*(1-j/(n-1));dots.push({a,x:100+r*Math.cos(a),y:98-r*Math.sin(a)})}});
 dots.sort((p,q)=>q.a-p.a);const cols=[];for(const g of HEMI_ORD)for(let i=0;i<(seats[g]||0);i++)cols.push(grpCol(g));
 const dr=Math.min(2.6,62/(rows*2.3));
 return `<svg class="hemi" viewBox="0 0 200 102" role="img" aria-label="${esc(label)}">${dots.map((d,i)=>`<circle cx="${d.x.toFixed(1)}" cy="${d.y.toFixed(1)}" r="${dr.toFixed(2)}" fill="${cols[i]}"/>`).join('')}<text x="100" y="94" text-anchor="middle" class="hemt">${tot}</text></svg>`}
function hemiLeg(seats){return `<ul class="hleg">${HEMI_ORD.filter(g=>seats[g]).map(g=>`<li><i style="background:${grpCol(g)}"></i>${esc(grpName(g))}<b>${seats[g]}</b></li>`).join('')}</ul>`}
function coteCurve(){const v=s.hist.map(h=>h.cote).filter(x=>x!=null);if(s.pv)v.push(Math.round(s.pv.cote));if(v.length<2)return '';const W=300,H=90,lo=Math.min(...v,PRES.cote0)-4,hi=Math.max(...v,PRES.cote0)+4,y=x=>(H-6-(x-lo)/(hi-lo)*(H-12)).toFixed(1),X=i=>(4+i*(W-8)/(v.length-1)).toFixed(1);
 return `<svg class="cotec" viewBox="0 0 ${W} ${H}" role="img" aria-label="Cote de popularité du président, de ${v[0]} % à ${v[v.length-1]} %"><line x1="0" x2="${W}" y1="${y(PRES.cote0)}" y2="${y(PRES.cote0)}" class="cref"/><text x="${W-4}" y="${+y(PRES.cote0)-3}" text-anchor="end" class="ctx">départ ${PRES.cote0} %</text><text x="4" y="10" class="ctx">${Math.round(hi)} %</text><text x="4" y="${H-2}" class="ctx">${Math.round(lo)} %</text><polyline points="${v.map((x,i)=>X(i)+','+y(x)).join(' ')}"/><circle cx="${X(v.length-1)}" cy="${y(v[v.length-1])}" r="3.5"/></svg>`}
function vPv(){const P=s.pv,maj=majC(),me=s.me.party===PRES.party,pp=PARTIES.find(p=>p.id===PRES.party);
 const ten=P.ten>=2?'Forte':P.ten>=1?'Moyenne':'Faible';
 const poids=maj?`<p class="note">Son bilan pèse sur ${me?'vous':esc(maj.name)} (${esc(pName(PRES.party))}) à <b>${Math.round((1-P.dist)*100)} %</b>${me?' : une bonne cote vous porte, une mauvaise vous freine. L’action « Prendre vos distances » réduit ce poids.':'.'}</p>`:`<p class="note">${esc(pName(PRES.party))} n’a plus de candidat : le bilan du président ne pèse sur personne.</p>`;
 return `<section class="card"><h2 class="h2">Le pouvoir en place</h2>
 <div class="pres">${av(PRES.name,pp.col,64)}<div><b>${esc(PRES.name)}</b><span class="sub">Président de la République · ${esc(pName(PRES.party))} · ne peut pas se représenter (deux mandats consécutifs au plus)</span></div></div>
 <div class="chips">${chip('Cote de popularité',Math.round(P.cote)+' %',P.cote<28?'warn':'','cote',spark('cote',Math.round(P.cote)))}${chip('Premier ministre',esc(pmName()))}${chip('Tension au Parlement',ten,P.ten>=2?'warn':'')}${chip('Gouvernements renversés',P.chutes)}</div>
 ${poids}${coteCurve()}
 <h3 class="h3">Dernières décisions</h3>${P.log.length?`<ul class="pvlog">${P.log.slice(0,8).map(l=>`<li><span class="sub">${wk(l.w)}</span> ${esc(l.t)}${l.c?` <span class="badge ${l.c>0?'ok':'ko'}">cote ${l.c>0?'+':'−'}${Math.abs(l.c)}</span>`:''}</li>`).join('')}</ul>`:'<p class="sub">L’exécutif agira à la fin de la semaine.</p>'}</section>
 <section class="card"><h2 class="h2">Le gouvernement</h2><ul class="gouv">${P.gouv.map(g=>`<li>${av(g.n,pp.col,34)}<div><b>${esc(g.n)}</b><span class="sub">${esc(g.l)}</span></div></li>`).join('')}</ul></section>
 <section class="card"><h2 class="h2">Le Parlement</h2><p class="sub">Compositions fictives. Comme dans la réalité, ${N_DEP} députés et ${N_SEN} sénateurs ; une motion de censure doit réunir ${MAJ_ABS} députés.</p>
 <div class="hemis"><div><h3 class="h3">Assemblée nationale</h3>${hemi(AN_SEATS,12,'Assemblée nationale : '+N_DEP+' députés')}${hemiLeg(AN_SEATS)}</div><div><h3 class="h3">Sénat</h3>${hemi(SEN_SEATS,9,'Sénat : '+N_SEN+' sénateurs')}${hemiLeg(SEN_SEATS)}</div></div>
 <h3 class="h3">Vos propositions de loi</h3>${P.ppl.length?`<ul class="pvlog">${P.ppl.slice().reverse().map(x=>{const m=MIDX[x.id];return `<li>« ${esc(m.titre)} » · ${x.res==null?`vote la semaine du ${wk(x.w)}`:x.res?`<span class="badge ok">adoptée</span> ${x.pour} pour, ${x.contre} contre`:`<span class="badge ko">rejetée</span> ${x.pour} pour, ${x.contre} contre`}</li>`}).join('')}</ul>`:`<p class="sub">${s.me.party==='mov'?'Un mouvement n’a pas encore de députés.':'Action du parti « Proposition de loi » : vos députés déposent une de vos mesures, votée deux semaines plus tard. Chaque groupe vote selon l’accueil que son camp réserve à la mesure.'}</p>`}</section>`}
// ===== Atouts et entreprises (lot E) =====
const nbr=v=>Number(v).toLocaleString('fr-FR',{maximumFractionDigits:1});
const atvI=I=>I?`<p class="atv"><b>${nbr(I.valeur)}</b> ${esc(I.unite)} <span class="sub">(${esc(I.periode)}) · ${srcMini(I.source)}</span></p>`:'';
const mesL=ids=>ids.map(id=>(s.prog.pos[id]==='contre'?'contre ':'')+'« '+esc(MIDX[id].titre)+' »').join(' ; ');
function atoutH(a){const pr=a.renforce.filter(id=>s.prog.pos[id]==='pour').concat(a.affaiblit.filter(id=>s.prog.pos[id]==='contre')),co=a.affaiblit.filter(id=>s.prog.pos[id]==='pour').concat(a.renforce.filter(id=>s.prog.pos[id]==='contre'));
 return `<article class="atout"><h3>${esc(a.nom)}</h3>${atvI(a.indicateur)}${a.autre?atvI(a.autre):''}<p class="sub">${esc(a.pourquoi)}</p>
 ${pr.length?`<p class="note up">Votre programme le renforce : ${mesL(pr)}.</p>`:''}${co.length?`<p class="note warn">Votre programme le fragilise : ${mesL(co)}.</p>`:''}${!pr.length&&!co.length&&(a.renforce.length||a.affaiblit.length)?`<p class="sub">Mesures liées : ${mesL(a.renforce.concat(a.affaiblit))}.</p>`:''}</article>`}
const ENT_L=v=>v>=ENT_SEUIL?['Enthousiaste','up']:v>=1?['Plutôt favorable','up']:v<=-ENT_SEUIL?['Hostile','dn']:v<=-1?['Réservée','dn']:['Neutre',''];
function entH(e){const v=entOp(e),[l,c]=ENT_L(v),S=SECX(e.secteur),ks=Object.keys(e.att).sort((a,b)=>Math.abs(e.att[b])-Math.abs(e.att[a]));
 return `<article class="ent"><h3>${esc(e.nom)}</h3><p class="sub">${esc(S?S.nom:e.secteur)} · PDG : ${esc(e.patron)}</p>${S?atvI(S.indicateur):''}
 <p>Avis sur votre programme : <b class="${c}">${l}</b></p><ul class="ea">${ks.map(id=>{const p=s.prog.pos[id]??null,x=e.att[id]*posV(p);return `<li><span>${esc(MIDX[id].titre)}</span><b class="${x>0?'up':x<0?'dn':''}">${e.att[id]>0?'souhaitée':'redoutée'}${p?` · vous : ${p}`:''}</b></li>`}).join('')}</ul></article>`}
function vPays(){
 return `<section class="card"><h2 class="h2">Le pays</h2><p class="sub">${esc(FP.meta.titre)}, au ${new Date(FP.meta.date_de_reference).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}. Chiffres réels et sourcés ; ce qui est calculé par le jeu est signalé.</p>
 <div class="tiles2">${TILES.map(tileH).join('')}</div></section>
 <section class="card"><h2 class="h2">Ce que votre programme change</h2>${chiffrageH(s.prog)}</section>
 <section class="card"><h2 class="h2">Les atouts du pays</h2><p class="sub">Chiffres réels et sourcés. Le lien entre un atout et les mesures est un réglage du jeu.</p><div class="atouts">${ATOUTS.map(atoutH).join('')}</div></section>
 <section class="card"><h2 class="h2">Grandes entreprises</h2><p class="sub">Entreprises et patrons <b>fictifs</b>, un par grand secteur ; les chiffres du secteur sont réels. Leurs patrons réagissent à votre programme par des tribunes ou des menaces ; ils ne peuvent pas financer une campagne (code électoral, art. L52-8).</p><div class="atouts">${ENTREPRISES.map(entH).join('')}</div></section>
 <section class="card"><h2 class="h2">Tous les chiffres, par thème</h2><p class="sub">Touchez un thème pour l’ouvrir. Chaque chiffre a sa source.</p>
 ${FP.sections.map(S=>{const n=myMes(S.indicateurs.map(i=>i.id)).length;return `<details class="psec"><summary><span>${esc(S.titre)}</span><small>${S.indicateurs.length} chiffres${n?` · ${n} mesure${n>1?'s':''} de votre programme`:''}</small></summary><div class="inds">${S.indicateurs.map(indH).join('')}</div></details>`}).join('')}
 <p class="sub">${esc(FP.meta.avertissement)}</p></section>`;
}
// ===== Catalogue des mesures (SPEC-mesures §7) =====
const FIAB_L={elevee:'Fiabilité élevée',moyenne:'Fiabilité moyenne',faible:'Fiabilité faible'};
const DOM_L={climat:'Climat',defense:'Défense',droit:'Droit',economie:'Économie',education:'Éducation',efficacite:'Efficacité',emploi:'Emploi',energie:'Énergie',finances:'Finances',industrie:'Industrie',inegalites:'Inégalités',innovation:'Innovation',institutions:'Institutions',justice:'Justice',pauvrete:'Pauvreté',pouvoir_achat:'Pouvoir d’achat',prix:'Prix',retours:'Retours',sante:'Santé',societe:'Société'};
const normTxt=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const MAXS=Math.max(...MES.map(m=>Math.max(...Object.values(m.budget.solde_md).map(v=>Math.abs(v/annual(m))))));
const catSt=()=>s.cat||(s.cat={th:'',ty:'',vue:'tous',q:'',open:null});
const holders=id=>s.ai.filter(a=>!a.out&&a.prog.pos[id]);
function catOk(m){const C=catSt();if(C.th&&m.theme!==C.th)return false;if(C.ty&&m.type!==C.ty)return false;
 if(C.vue==='moi'&&!s.prog.pos[m.id])return false;if(C.vue==='adv'&&!holders(m.id).length)return false;
 if(C.q&&!normTxt(m.titre+' '+m.description+' '+(MTH_L[m.theme]||'')).includes(normTxt(C.q)))return false;return true}
const posBadge=(p,ph)=>p==='pour'?`<span class="badge ok">✓ Pour${ph?' · phare':''}</span>`:p==='contre'?'<span class="badge ko">✗ Contre</span>':'<span class="badge">Sans position</span>';
function mesBtns(id){const cur=s.prog.pos[id]??null,ops=cur==null?['pour','contre']:cur==='pour'?(s.prog.phare.includes(id)?['retirer','contre']:['phare','retirer','contre']):['retirer','pour'];
 return ops.map(op=>{const w=mesWhy(id,op);return `<button class="btn sm${op==='phare'||op===(cur==null?'pour':'')?'':' alt'}" data-mes="${id}" data-op="${op}"${w?` disabled title="${esc(w)}"`:''}>${OP_L[op]}</button>`}).join('')+(ops.some(op=>mesWhy(id,op))?`<p class="sub">${esc(ops.map(op=>mesWhy(id,op)).find(Boolean))}</p>`:'')}
function costBar(m){const v=Object.values(m.budget.solde_md).map(x=>x/annual(m)),lo=Math.min(...v),hi=Math.max(...v),ce=m.budget.solde_md.central/annual(m),X=x=>(50+50*x/MAXS).toFixed(1);
 return `<div class="cbar" role="img" aria-label="Solde public de ${f1(lo)} à ${f1(hi)} Md€ par an, estimation centrale ${f1(ce)}"><i class="z"></i><i class="r ${ce<0?'neg':'pos'}" style="left:${X(lo)}%;width:${Math.max(.8,X(hi)-X(lo))}%"></i><i class="c" style="left:${X(ce)}%"></i></div>
 <p class="cbl"><span>Dégrade le solde</span><span>Améliore le solde</span></p>`}
function mesDetail(m){const PJm=PJ(m),hs=holders(m.id),b=m.budget,ce=b.solde_md.central/annual(m);
 const fi=FIAB_L[m.fiabilite_chiffrage]||m.fiabilite_chiffrage,fiH=(MR.meta.fiabilite_chiffrage||{})[m.fiabilite_chiffrage]||'';
 return `<div class="mesd"><p>${esc(m.description)}</p>${m.etat_actuel?`<p class="sub"><b>Aujourd’hui :</b> ${esc(m.etat_actuel)}</p>`:''}
 <h4>Coût pour les finances publiques</h4>${costBar(m)}
 <p><b>${sg(ce)} Md€ par an</b> en estimation centrale, soit ${sg(ce/PT_PIB())} point de PIB · fourchette ${['bas','central','haut'].map(k=>f1(b.solde_md[k]/annual(m))).join(' / ')} Md€${isInvest(m)?' · investissement total étalé sur 10 ans dans le chiffrage':''}.</p>
 ${b.note?`<p class="sub">${esc(b.note)}</p>`:''}${b.statut==='calcul'?`<p class="sub"><span class="badge">Calcul</span> ${esc(b.methode||'')}</p>`:''}<p><span class="badge fi-${esc(m.fiabilite_chiffrage)}" title="${esc(fiH)}">${esc(fi)}</span> <span class="sub">${esc(fiH)}</span></p>
 ${(m.autres_impacts||[]).length?`<h4>Autres impacts</h4><ul class="imp">${m.autres_impacts.map(x=>`<li><b>${esc(DOM_L[x.domaine]||x.domaine)} :</b> ${esc(x.texte)}${x.source?` <span class="src">(${srcH(x.source)})</span>`:''}</li>`).join('')}</ul>`:''}
 ${(m.indicateurs_lies||[]).length?`<h4>Indicateurs liés</h4><ul class="imp">${m.indicateurs_lies.map(indic).filter(Boolean).map(I=>`<li>${esc(I.libelle)} : ${esc(valFr(I))} (${esc(I.periode||'')})${s.fict[I.id]?` · <span class="badge ko">Fiction</span> ${esc(numFr(s.fict[I.id].v))}${esc(unitFr(I.unite))}`:''}</li>`).join('')}</ul>`:''}
 <h4>Dans la campagne</h4><p>Accueil de votre camp : <b>${STATUT_L[statut(s.me.camp,m.id)]}</b>.</p>
 <p>${hs.length?hs.map(a=>`<span class="pill"><i style="background:${a.col}"></i>${esc(a.name)} : ${a.prog.pos[m.id]==='pour'?'pour':'contre'}${a.prog.phare.includes(m.id)?' (phare)':''}</span>`).join(' '):'<span class="sub">Aucun adversaire ne s’est prononcé.</span>'}</p>
 <details class="args"><summary>Arguments pour et contre</summary><div class="cols2"><div><h4>Pour</h4><ul>${(m.debat.arguments_pour||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div><div><h4>Contre</h4><ul>${(m.debat.arguments_contre||[]).map(t=>`<li>${esc(t)}</li>`).join('')}</ul></div></div><p class="sub">${esc(MR.meta.neutralite||'')}</p></details>
 <details class="args"><summary>Sources (${(m.sources||[]).length})</summary><ul class="imp">${(m.sources||[]).map(x=>`<li>${srcH(x)}</li>`).join('')}</ul></details>
 <div class="mesa">${mesBtns(m.id)}</div></div>`}
// ===== Dossiers à crans (lot D) =====
function cranCost(c){if(!c.mesure)return 0;const m=MIDX[c.mesure];return m.budget.solde_md.central/annual(m)}
function dosH(d){const cur=dosCran(s.prog,d),sq=dosSq(d),mx=Math.max(1,...d.crans.map(c=>Math.abs(cranCost(c))));
 const cr=d.crans.map((c,i)=>{const m=c.mesure&&MIDX[c.mesure],v=cranCost(c),on=i===cur,w=dosWhy(d.id,i);
  return `<li class="${on?'on':''}${i===sq?' sq':''}"><button data-dos="${d.id}" data-k="${i}" aria-pressed="${on}"${w&&!on?` title="${esc(w)}"`:''}><i class="dot" aria-hidden="true"></i><b>${esc(c.libelle)}</b><span class="dc ${v<0?'neg':v>0?'pos':''}">${m?sg(v)+' Md€/an':'Statu quo'}</span><i class="db" aria-hidden="true"><i class="${v<0?'neg':'pos'}" style="width:${(Math.abs(v)/mx*100).toFixed(0)}%"></i></i></button></li>`}).join('');
 const sel=cur>=0?d.crans[cur]:null,m=sel&&sel.mesure&&MIDX[sel.mesure];
 const txt=cur===-1?'Vous n’avez pas encore pris position.':cur===-2?'Positions partielles : choisissez un cran pour clarifier.':m?`<b>${esc(sel.libelle)}</b> : ${sg(cranCost(sel))} Md€ par an pour les finances publiques (${esc((FIAB_L[m.fiabilite_chiffrage]||'').toLowerCase())}${m.budget.statut==='calcul'?', calcul du jeu':''}) · source : ${esc((m.sources[0]||{}).organisme||'')}.`:`<b>${esc(sel.libelle)}</b> : vous défendez la situation actuelle.`;
 return `<article class="dos"><div class="dosh"><h3>${esc(d.titre)}</h3><span class="sub">${esc(MTH_L[d.theme]||d.theme)} · ${esc(d.question)}</span></div>
 <ol class="crans" style="--n:${d.crans.length}">${cr}</ol><p class="dost">${txt}</p>
 <div class="dosa">${m?`<button class="btn sm alt" data-copen="${m.id}" data-gocat>Fiche de la mesure</button>`:''}${cur!==-1?`<button class="btn sm alt" data-dos="${d.id}" data-k="-1">Ne plus prendre position</button>`:''}</div></article>`}
function recapH(w){const P=s.prog,ch=chiffrage(P),n=Object.values(P.pos).filter(Boolean).length;
 return `<div class="recap ${w}" role="status"><span><b>${n}</b> mesure${n>1?'s':''}</span><span>Coût <b>${-ch.sol>=0?f1(-ch.sol):'−'+f1(ch.sol)} Md€/an</b></span><span>Déficit <b>${f1(ch.def)} %</b></span><span>Crédibilité <b>${Math.round(P.credibilite)}</b></span></div>`}
function vProg(){
 const C=catSt(),P=s.prog,top=topThemes(3),list=MES.filter(catOk),opt=(v,l,cur)=>`<option value="${v}"${v===cur?' selected':''}>${esc(l)}</option>`;
 const rows=list.map(m=>{const p=P.pos[m.id]??null,ph=P.phare.includes(m.id),hs=holders(m.id),open=C.open===m.id,ce=m.budget.solde_md.central/annual(m);
  return `<article class="mes${open?' open':''}"><button class="mesb" data-copen="${m.id}" aria-expanded="${open}"><span class="mest"><b>${esc(m.titre)}</b><span class="sub">${esc(MTYPE_L[m.type]||m.type)} · ${esc(MTH_L[m.theme]||m.theme)}${DOS_OF[m.id]?` · dossier « ${esc(DOS_OF[m.id].d.titre)} »`:''}${top.includes(m.theme)?' · au cœur du débat':''} · ${sg(ce)} Md€/an · ${esc((FIAB_L[m.fiabilite_chiffrage]||'').toLowerCase())}</span></span>
  <span class="mesr">${posBadge(p,ph)}${hs.length?`<span class="dots" aria-label="${hs.length} adversaire${hs.length>1?'s':''} se sont prononcés">${hs.map(a=>`<i style="background:${a.col}" title="${esc(a.name)} : ${a.prog.pos[m.id]}"></i>`).join('')}</span>`:''}</span></button>${open?mesDetail(m):''}</article>`}).join('');
 return `<section class="card cat"><h2 class="h2">Votre programme</h2><p class="sub">${MES.length} mesures chiffrées à partir de sources publiques, dont ${DOS.length} grands dossiers à crans. Proposer ou s’opposer coûte une action ; une mesure phare (trois au plus) pèse davantage et met son thème au cœur du débat ; changer d’avis coûte de l’image. Chaque choix passe par un aperçu.</p>
 ${s.me.party==='mov'&&s.week>=4&&Object.values(P.pos).filter(Boolean).length<5?`<p class="note warn">Programme mince : à partir de la semaine du ${wk(6)}, moins de cinq positions vous pénalise (« candidat flou »).</p>`:''}
 ${recapH("rc-top")}
 <div class="filt"><label>Thème<select data-catf="th">${opt('','Tous les thèmes',C.th)}${MTHEMES.map(t=>opt(t,`${MTH_L[t]||t} (×${f1(sal(t))})`,C.th)).join('')}</select></label>
 <label>Type<select data-catf="ty">${opt('','Tous les types',C.ty)}${Object.keys(MTYPE_L).map(t=>opt(t,MTYPE_L[t],C.ty)).join('')}</select></label>
 <label>Recherche<input id="catq" type="search" value="${esc(C.q)}" placeholder="Mot-clé" autocomplete="off"></label></div>
 <div class="seg2 vues">${[['tous','Toutes'],['moi','Mon programme'],['adv','Portées par mes adversaires']].map(([v,l])=>`<button data-catv="${v}" aria-pressed="${C.vue===v}">${l}</button>`).join('')}</div>
 <details class="chfd" open><summary>Ce que coûte votre programme</summary>${chiffrageH(P)}</details>
 <h3 class="h3">Les grands dossiers</h3><p class="sub">Sur ces sujets, les mesures s’excluent : choisissez un cran. Chaque cran garde le chiffrage sourcé de sa mesure, sans interpolation entre les crans. Choisir un cran coûte une action, comme une mesure.</p><div class="doss">${DOS.filter(d=>!C.th||d.theme===C.th).map(dosH).join('')}</div>
 <h3 class="h3">Toutes les mesures</h3>
 <p class="sub">${list.length} mesure${list.length>1?'s':''} affichée${list.length>1?'s':''}.</p><div class="mesl">${rows||'<p>Aucune mesure ne correspond à ces filtres.</p>'}</div>${recapH("rc-bot")}</section>`;
}
function vTeam(){
 const rf=ROLES.filter(r=>!lt(r.id)),prom=Object.entries(s.promises),a=ACTS.find(x=>x.id==='recruit'),w=why(a);
 return `<div class="cols"><section class="card"><h2 class="h2">Vos lieutenants</h2><p class="sub">Un lieutenant dans sa spécialité compte un point de compétence de plus. Bien plus ambitieux que loyal, il peut trahir ; deux rivaux en poste finissent par s’écharper.</p><div class="lts">
 ${s.lts.length?s.lts.map(l=>`<div class="lt">${av(l.name,'#6b7299',40)}<div><b>${esc(l.name)}</b>${l.prom?'<span class="tag">Ministère promis</span>':''}<div class="tr">Spécialité : ${ROLES.find(r=>r.id===l.spec).l}${l.rival&&LT(l.rival)?` · en froid avec ${esc(LT(l.rival).name)}`:''}</div><div class="tr">Compétence ${dots(l.comp)} · Loyauté ${dots(l.loy)} · Ambition ${dots(l.amb)}</div>${l.amb-l.loy>=2?'<div class="tr risk">Risque de trahison</div>':''}</div><select data-role="${l.id}" aria-label="Rôle de ${esc(l.name)}"><option value="">Sans rôle</option>${ROLES.map(r=>`<option value="${r.id}"${l.role===r.id?' selected':''}>${r.l}</option>`).join('')}</select></div>`).join(''):'<p class="sub">Votre équipe est vide.</p>'}</div>
 ${rf.length?`<p class="note">Rôles vacants : ${rf.map(r=>r.l).join(', ')}.</p>`:''}
 <h3 class="h3">Rôles</h3><ul class="roles">${ROLES.map(r=>`<li><b>${r.l}</b> · ${r.h}${lt(r.id)?` · <em>${esc(lt(r.id).name)}, niveau ${c(r.id)}</em>`:''}</li>`).join('')}</ul></section>
 <section class="card"><h2 class="h2">Recruter</h2><p class="sub">Une action, plus des frais d’arrivée. Les talents ne rejoignent que les candidats assez hauts dans les sondages.${w?` <b>${esc(w)}.</b>`:''}</p><div class="recs">
 ${s.recruits.map(id=>{const r=recruitObj(id),okp=s.P.nat.me>=r.min,okc=s.st.cash>=r.cost,can=!w&&okp&&okc;return `<div class="rec"><div><b>${r.name}</b><div class="tr">${r.bio}</div><div class="tr">${ROLES.find(x=>x.id===r.spec).l} · Compétence ${dots(r.comp)} · Loyauté ${dots(r.loy)} · Ambition ${dots(r.amb)}</div><div class="tr">${eur(r.cost)}${r.min?` · exige ${r.min} % dans les sondages`:''}</div></div><button class="btn sm alt" data-rec="${r.id}"${can?'':' disabled'}>${!okp?'Pas intéressé·e':!okc?'Trop cher':'Recruter'}</button></div>`}).join('')||'<p class="sub">Plus personne à recruter.</p>'}</div>
 <h3 class="h3">${s.me.party==='mov'?'Votre mouvement':'Votre parti'} · santé ${sante()}/100 <button class="whyb" data-why="parti">Pourquoi ?</button></h3><div class="chips">${chip('Militants',Math.round(s.st.mil*1000).toLocaleString('fr-FR'))}${chip('Unité',Math.round(s.pt.unite)+' / 100',s.pt.unite<35?'warn':'')}${chip('Trésorerie du parti',eur(s.pt.cash))}${chip('Élus locaux',s.pt.elus.toLocaleString('fr-FR'))}</div>
 <h3 class="h3">Ministères promis</h3>${prom.length?`<ul class="roles">${prom.map(([k,v])=>`<li><b>${POSTS.find(p=>p.id===k).l}</b> · ${esc(v.name)}</li>`).join('')}</ul>`:'<p class="sub">Aucun pour l’instant. Il y a six grands ministères à distribuer.</p>'}</section></div>`;
}
function vAdv(){
 const P=s.P;
 return `<section class="card"><h2 class="h2">Évolution des intentions de vote</h2><div class="fig" id="hist" tabindex="0" role="img"></div><p class="sub">Trait épais : vous. Zone colorée : écart entre instituts. Pointillés : score de la 2<sup>e</sup> place, à dépasser pour se qualifier. Points en bas : faits marquants.</p></section>
 <div class="advs">${s.ai.map(a=>{const v=P.nat[a.id];return `<section class="card adv${a.out?' out':''}"><div class="advh">${av(a.name,a.col,48)}<div><h3>${esc(a.name)}</h3><p class="sub">${esc(pName(a.party))} · ${pObj(a.party).fam}</p></div><b class="big2">${a.out?'Retiré·e':f1(v)+' %'}</b></div>
 ${a.out?`<p class="sub">${s.rallied.includes(a.id)?'S’est rallié·e à vous.':a.allied?`${esc(a.allied.l)} : s’est retiré·e au profit de ${esc(cand(a.allied.by).name)}.`:'A quitté la course.'}</p>`:`<div class="chips">${chip('Dynamique',sg(a.elan),a.elan<0?'warn':'')}${chip('Image',Math.round(a.img))}${chip('Notoriété',Math.round(a.not))}${chip('Rancune envers vous',a.grudge?dots(Math.min(5,a.grudge)):'Aucune',a.grudge>=2?'warn':'')}${a.dette?chip('Vous en sait gré',dots(Math.min(5,a.dette))):''}</div>${a.tr?`<p class="sub">${Object.keys(TRAIT_L).map(x=>`${TRAIT_L[x]} ${a.tr[x]>=.6?'forte':a.tr[x]<=.35?'faible':'moyenne'}`).join(' · ')}</p>`:''}
 <ul class="roles">${THEMES.filter(t=>Math.abs(a.pos[t.id])===2).slice(0,3).map(t=>`<li><b>${t.l}</b> · ${pole(t,a.pos[t.id])}</li>`).join('')}</ul>`}</section>`}).join('')}</div>`;
}
function vLog(){
 const by={};s.log.forEach(e=>(by[e.w]=by[e.w]||[]).push(e.t));
 return `<section class="card"><h2 class="h2">Journal de campagne</h2>${Object.keys(by).sort((a,b)=>b-a).map(w=>`<h3 class="h3">Semaine du ${wk(+w)}</h3><ul class="logl">${by[w].map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`).join('')||'<p class="sub">Rien pour l’instant.</p>'}
 <details><summary>Règles en bref</summary><p>Chaque semaine, une action pour vous, une pour votre équipe et une pour votre parti, puis la presse, les adversaires et les événements. Votre score se calcule catégorie par catégorie et région par région : il dépend de votre socle électoral, de votre programme comparé à ce que veulent les électeurs, de votre dynamique (qui retombe chaque semaine), de votre image, de votre notoriété et de votre présence sur le terrain. Primaire au 3 janvier si vous êtes dans un parti. 500 parrainages avant le vendredi ${fmtD(new Date(START[0],START[1],START[2]+7*DEADLINE+4))}. Plafond légal de dépenses de 16,851 M€ ; au-dessus de 5 % au premier tour, l’État rembourse jusqu’à 47,5 % de ce plafond, sinon 4,75 %. Six ministères seulement à promettre, entre alliés et fidèles. Les petits partis peuvent sceller jusqu’à deux unions avec un voisin idéologique (une seule pour un mouvement). Le niveau de jeu, choisi au lancement, règle la vigueur des adversaires indépendamment du camp.</p></details></section>`;
}
function vPlay(){
 const v={qg:vQG,elec:vElec,prog:vProg,pays:vPays,pv:vPv,team:vTeam,adv:vAdv,log:vLog}[s.tab]||vQG;
 return `<nav class="tabs scroll" aria-label="Sections">${TABS.map(([id,l])=>`<button data-tab="${id}" aria-current="${s.tab===id?'page':'false'}">${l}</button>`).join('')}</nav>${v()}`;
}
function vOut(){
 const t=s.outWhy==='prim'?{h:'La primaire vous a échappé',p:`Les adhérents ont choisi ${esc(s.prim.rival)} (${f1(100-s.prim.score)} % contre ${f1(s.prim.score)} %). Vous vous rangez derrière le vainqueur.`,c:'Tournées des fédérations, fidélité à la ligne et bons sondages font gagner une primaire.'}:{h:'Pas sur la ligne de départ',p:(()=>{const V=parrV();return V.valid<500?`À la clôture, vous n’aviez que <b>${V.valid}</b> parrainages valables sur les 500 exigés${V.over?` (${V.over} signatures en trop dans des départements déjà à 50)`:''}. Le Conseil constitutionnel ne retient pas votre candidature.`:`Vous aviez ${V.valid} signatures valables, mais venues de <b>${V.deps}</b> départements seulement, au lieu de 30. Le Conseil constitutionnel ne retient pas votre candidature.`})(),c:'Confiez les relations avec les élus à un lieutenant compétent et multipliez les tournées des maires avant mars.'};
 return `<section class="card endc"><p class="kick">Fin de campagne</p><h2 class="big">${t.h}</h2><p>${t.p}</p><p class="sub">${t.c}</p><p><button class="btn" data-reset>Rejouer</button></p></section>`;
}
function finH(F){
 return `<div class="money"><div>${chip('Dépenses',eur(s.st.spent))}${chip('Remboursement de l’État',eur(F.reimb))}${chip('Emprunts',eur(s.st.debt))}${chip('Solde final',eur(F.bal),F.bal<0?'warn':'')}</div><p class="sub">${F.bal<0?`Votre camp termine avec une dette de ${eur(-F.bal)}.`:'Les comptes de campagne sont à l’équilibre.'} Le remboursement atteint 47,5 % du plafond au-dessus de 5 % des voix, 4,75 % en dessous.</p></div>`;
}
// Sons (Lot 5) : WebAudio, désactivés par défaut ; le réglage est gardé hors de l'état de partie
const SON_KEY='elysee2027-son';let actx=null;
const sonOn=()=>{try{return localStorage.getItem(SON_KEY)==='1'}catch(e){return false}};
function sfx(k){if(!sonOn()||typeof window==='undefined')return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;actx=actx||new AC();const t0=actx.currentTime;
 const tone=(f,at,d,ty,v)=>{const o=actx.createOscillator(),g=actx.createGain();o.type=ty||'sine';o.frequency.value=f;g.gain.setValueAtTime(0,t0+at);g.gain.linearRampToValueAtTime(v||.1,t0+at+.02);g.gain.exponentialRampToValueAtTime(.001,t0+at+d);o.connect(g).connect(actx.destination);o.start(t0+at);o.stop(t0+at+d+.05)};
 if(k==='test'){tone(523,0,.15);tone(659,.12,.25)}
 else if(k==='nuit'){[0,.7,1.4].forEach(a=>tone(880,a,.08,'square',.04));[392,523,659].forEach(f=>tone(f,2.1,1.3,'triangle',.07))}
 else if(k==='win')[523,659,784,1047].forEach((f,i)=>tone(f,i*.13,.7,'triangle',.07));
 else if(k==='lose')[440,415,392].forEach((f,i)=>tone(f,i*.28,.6,'sine',.06))}catch(e){}}
// Soirée électorale (Lot 5) : jouée une fois par tour ; avec prefers-reduced-motion, tout s'affiche d'emblée
function nuitAnim(k){if(s.flags.nuitVu===k)return false;s.flags.nuitVu=k;const end=k==='fin'?(s.fin.win?'win':'lose'):null;setTimeout(()=>{sfx('nuit');if(end)setTimeout(()=>sfx(end),2900)},0);return true}
const cdH=()=>`<div class="cd" aria-hidden="true">${['19:57','19:58','19:59','20 h'].map((t,i)=>`<span style="--i:${i}">${t}</span>`).join('')}</div>`;
const listeFr=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' et '+a[a.length-1];
function discours(k){
 const me=s.me,r1=s.r1,mv=r1.nat.find(r=>r.me),th=topThemes(2).map(t=>(MTH_L[t]||t).toLowerCase()),ph=s.prog.phare.map(id=>MIDX[id]).filter(Boolean)[0];
 if(k==='r1q'){const O=cand(r1.q.find(id=>id!=='me')),el=r1.nat.filter(r=>!r.me&&r.id!==O.id&&r.id!=='div').slice(0,2).map(r=>esc(cand(r.id).name)),rk=r1.nat.indexOf(mv)+1;
  return `Mes chers compatriotes, ce soir vous m’avez placé·e ${rk===1?'en tête':'au second tour'} avec ${f1(mv.v)} % des voix. Rien n’est joué : face à ${esc(O.name)}, je veux rassembler.${el.length?` Aux électeurs de ${listeFr(el)}, je dis : vos attentes${th.length?` sur ${listeFr(th)}`:''} seront entendues.`:''}${ph?` Je porterai « ${esc(ph.titre)} » jusqu’au bout.`:''} Rendez-vous le 2 mai.`}
 if(k==='r1e'){const F=r1.q.map(cand),near=F.filter(x=>dist(x.x,me.x)<.45).sort((a,b)=>dist(a.x,me.x)-dist(b.x,me.x))[0];
  return `Ce soir, notre voix n’a pas suffi : ${f1(mv.v)} %. Merci à toutes celles et ceux qui ont fait campagne à mes côtés. ${near?`Au second tour, j’appellerai à voter pour ${esc(near.name)}, le plus proche de nos convictions.`:'Au second tour, chacun votera en conscience : je ne donnerai pas de consigne.'} Nos idées, elles, continuent leur chemin.`}
 const O=opp(),p=s.fin.p;
 if(k==='win')return `Françaises, Français, vous m’avez confié la plus haute charge de l’État, avec ${f1(p)} % des voix. Je serai le président ou la présidente de tous, y compris de celles et ceux qui ont voté pour ${esc(O.name)}.${ph?` Dès cet été, « ${esc(ph.titre)} » sera présentée au Parlement.`:''} Vive la République, vive la France.`;
 return `Les Français ont choisi ${esc(O.name)}, et je lui ai adressé mes félicitations républicaines. Avec ${f1(p)} % des voix, nous avons fait entendre une autre voie${th.length?` sur ${listeFr(th)}`:''}. Le combat continue, dès les législatives.`}
const speechH=k=>`<blockquote class="speech"><p class="kick">Votre discours</p><p>« ${discours(k)} »</p></blockquote>`;
function vR1(){
 const r1=s.r1,max=r1.nat[0].v*1.04,q=r1.q.includes('me'),me=r1.nat.find(r=>r.me),o=r1.q.find(id=>id!=='me'),O=cand(o),an=nuitAnim('r1');
 return `<div class="nuit${an?' anim':''}">${an?cdH():''}<div class="nr"><div class="cols"><section class="card"><h2 class="h2">Résultats du premier tour</h2><p class="sub">Dimanche 18 avril 2027, estimations à 20 h.</p><div class="poll">${r1.nat.map(r=>rowH(cand(r.id),r.v,max,0,false)).join('')}</div></section>
 <section class="card"><p class="kick">${q?'Qualifié·e':'Éliminé·e'}</p><h2 class="big">${q?`Second tour face à ${esc(O.name)}`:'La campagne s’arrête ici'}</h2>
 <p>${q?'Deux semaines pour rassembler : les éliminés attendent vos offres, et le grand débat télévisé approche.':`Vous terminez ${r1.nat.indexOf(me)+1}<sup>e</sup> avec ${f1(me.v)} %. Le second tour opposera ${esc(cand(r1.q[0]).name)} et ${esc(cand(r1.q[1]).name)}.`}</p>
 ${speechH(q?'r1q':'r1e')}${mapH('lead',r1.reg)}${q?'':finH(s.fin)}<p>${q?'<button class="btn" data-r2>Ouvrir l’entre-deux-tours</button>':'<button class="btn" data-reset>Rejouer</button>'}</p></section></div></div></div>`;
}
function vR2(){
 const o=opp(),me=s.r1.nat.find(r=>r.me),ov=s.r1.nat.find(r=>r.id===o.id),el=s.r1.nat.filter(r=>!r.me&&r.id!==o.id&&r.id!=='div'),fp=freePosts(),post=POSTS.find(p=>p.id===s.r2.post);
 const n=s.r2.deb.length,w=STY[o.party]||STY.mov,top=SK[w.indexOf(Math.max(...w))];
 const negB=(x,mode,l,dis)=>`<button class="btn sm${mode==='post'?' alt':''}" data-neg="${x.id}" data-mode="${mode}"${dis?' disabled':''}>${l} · ${Math.round(negChance(x.id,mode==='mes'?null:post,mode!=='post')*100)} %</button>`;
 const neg=`<section class="card"><h2 class="h2">Négociations</h2><p class="sub">Promettez un ministère, reprenez une ou deux mesures de l’éliminé, ou les deux, pour obtenir une consigne de vote. Report estimé sans accord.</p>
 ${fp.length?`<p><label for="npost" class="lab">Ministère proposé</label><br><select id="npost" data-npost>${fp.map(p=>`<option value="${p.id}"${p.id===s.r2.post?' selected':''}>${p.l} · ${p.d}</option>`).join('')}</select></p>`:'<p class="sub">Plus aucun ministère à offrir.</p>'}
 <div class="negs">${el.map(x=>{const st=s.r2.neg[x.id],pv=st?null:negPreview(x.id);
  return `<div class="negc"><p><b>${esc(x.name)} · ${f1(x.v)} %</b> <span class="sub">${esc(pName(x.party))} · report vers vous ${Math.round(natTransfer(x.id)*100)} %${st==='ok'?' · accord conclu':st==='non'?' · refus':''}</span></p>
  ${pv?`<p class="sub">Exige de reprendre ${pv.ms.map(m=>`« ${esc(MIDX[m].titre)} »`).join(' et ')} : report ${Math.round(pv.t0*100)} → ${Math.round(pv.t1*100)} % · déficit projeté ${f1(pv.d0)} → ${f1(pv.d1)} %${pv.img?` · revirement, image −${f1(pv.img)}`:''}.</p>`:''}
  ${st?'':`<div class="mesa">${negB(x,'post','Ministère',!post)}${pv?negB(x,'mes','Ses mesures',false)+negB(x,'both','Les deux',!post):''}</div>`}</div>`}).join('')||'<p class="sub">Aucun candidat à démarcher.</p>'}</div></section>`;
 const t=s.r2.topics[n];
 const deb=`<section class="card"><h2 class="h2">Le débat télévisé</h2><p class="sub">Quatre séquences sur les thèmes du moment, trois répliques à chaque fois. Attaquer l’emporte sur Rassembler, Expliquer sur Attaquer, Rassembler sur Expliquer. Expliquer paie si votre mesure plaît aux électeurs encore indécis et si votre programme est crédible ; Attaquer, si la mesure visée leur déplaît. Un chiffrage fragile peut être vérifié en direct.</p>
 <p>${c('pp')>=4?`Votre porte-parole a étudié ${esc(o.name)} : son style favori est « ${STYL[top]} ».`:`D’après votre équipe, ${esc(o.name)} devrait plutôt « ${STYL[top].toLowerCase()} », sans certitude.`}</p>
 ${s.r2.deb.map(d=>`<p class="sub"><b>${esc(MTH_L[d.t]||d.t)}</b> : vous « ${STYL[d.k]} », votre adversaire « ${STYL[d.o]} ». ${d.g>.4?'Séquence gagnée':d.g<-.2?'Séquence perdue':'Match nul'} (${sg(d.g)}).${d.fc==='me'?' La vérification en direct conteste votre chiffre.':d.fc==='opp'?' La vérification en direct conteste le chiffre de votre adversaire.':''}</p>`).join('')}
 ${n<4?(()=>{const R0=(s.r2.reps||[])[n]||{};return `<div class="seq"><p><b>Séquence ${n+1} · ${esc(MTH_L[t]||t)}</b></p><p class="sub">${R0.om?`${esc(o.name)} défend « ${esc(MIDX[R0.om].titre)} ». `:''}Avantage de votre projet auprès des indécis : ${sg(fitAdv(t))}.</p></div><div class="ch">${SK.map(k=>`<button data-deb="${k}"><b>${STYL[k]}</b><span>« ${esc((R0[k]||{}).t||'')} »</span>${k==='exp'&&R0.exp&&R0.exp.fi==='faible'?'<span class="sub">Chiffrage fragile : risque de vérification.</span>':''}</button>`).join('')}</div>`})():`<p><button class="btn" data-fin>Soirée électorale</button></p>`}</section>`;
 return `<section class="card duelc"><div class="duelh"><div>${av(s.me.name,s.me.col,56)}<b>${esc(s.me.name)}</b><span>${f1(me.v)} % au 1<sup>er</sup> tour</span></div><p class="vs">contre</p><div>${av(o.name,o.col,56)}<b>${esc(o.name)}</b><span>${f1(ov.v)} % au 1<sup>er</sup> tour</span></div></div><p class="sub">Tout se jouera sur les reports de voix, catégorie par catégorie, sur votre image (${Math.round(s.me.img)} contre ${Math.round(o.img)}) et sur le débat.</p></section><div class="cols">${neg}${deb}</div>`;
}
function vFin(){
const F=s.fin,me=s.me,o=opp(),pc=F.p,an=nuitAnim('fin'),N0=`<div class="nuit${an?' anim':''}">${an?cdH():''}<div class="nr">`,lab=F.seats>=289?'Majorité absolue':F.seats>=200?'Majorité relative : il faudra négocier texte par texte':'Cohabitation probable';
 const duel=`<div class="names"><span>${esc(me.name)}</span><span>${esc(o.name)}</span></div><div class="duel"><div style="flex-basis:${pc.toFixed(1)}%;background:${me.col};color:${inkOn(me.col)}">${f1(pc)} %</div><div style="flex-basis:${(100-pc).toFixed(1)}%;background:${o.col};color:${inkOn(o.col)}">${f1(100-pc)} %</div><i class="mid"></i></div>`;
 if(!F.win)return `${N0}<section class="card endc"><p class="kick">Second tour · estimation à 20 h</p><h2 class="big">${esc(o.name)} est élu·e</h2>${duel}${speechH('lose')}<p>Vous échouez aux portes de l’Élysée. Reports de voix, image et débat : rejouez en soignant vos alliances.</p>${finH(F)}<p><button class="btn" data-reset>Rejouer</button></p></section></div></div>`;
 const opts=['',...s.lts.map(l=>l.name),'Une personnalité d’ouverture'],chosen=Object.values(F.gov);
 const angry=s.lts.filter(l=>l.prom&&!chosen.includes(l.name)).map(l=>esc(l.name));
 const dup=chosen.some((v,i)=>v&&v!=='Une personnalité d’ouverture'&&chosen.indexOf(v)!==i);
 return `${N0}<section class="card endc"><p class="kick">Second tour · estimation à 20 h</p><h2 class="big">${esc(me.name)} élu·e président·e de la République</h2>${duel}${speechH('win')}</section></div></div>
 <div class="cols"><section class="card"><h2 class="h2">Votre premier gouvernement</h2><p class="sub">Les ministères promis sont réservés. Placez vos fidèles sur les autres.</p><div class="gov">
 ${POSTS.map(p=>{const pr=s.promises[p.id];return `<div class="lt"><div><b>${p.l}</b><div class="tr">${p.d}</div></div>${pr?`<div class="tr right"><b>${esc(pr.name)}</b><br>allié·e · ${esc(pName(pr.party))}</div>`:`<select data-gov="${p.id}" aria-label="${p.l}">${opts.map(v=>`<option value="${esc(v)}"${F.gov[p.id]===v?' selected':''}>${v?esc(v):'À désigner'}</option>`).join('')}</select>`}</div>`}).join('')}</div>
 ${angry.length?`<p class="note warn">Promesse non tenue : ${angry.join(', ')} attend toujours son ministère.</p>`:''}${dup?'<p class="note warn">Un même lieutenant ne peut pas occuper deux ministères.</p>':''}</section>
 <section class="card"><h2 class="h2">Les législatives</h2><p class="sub">Projection pour votre camp et vos alliés, sur 577 sièges.</p><div class="seats"><i style="width:${(F.seats/577*100).toFixed(1)}%;background:${me.col}"></i><span class="mk"></span></div><p><b class="big2">${F.seats} sièges</b> · ${lab}</p><p class="sub">La ligne rouge marque la majorité absolue (289 sièges).</p>${finH(F)}<p><button class="btn" data-reset>Nouvelle campagne</button></p></section></div>`;
}

function uneH(){
 const H=headline(),d=s.P.nat.me-s.prev.nat.me,sat=new Date(START[0],START[1],START[2]+7*s.week+5);
 const mv=SEGS.map(g=>({g,d:s.P.seg.me[g.id]-(s.prev.seg.me?.[g.id]??s.P.seg.me[g.id])})).sort((a,b)=>Math.abs(b.d)-Math.abs(a.d)).slice(0,3);
 const nxt=s.week+1>=TURNS?'Vivre la soirée du premier tour':`Commencer la semaine du ${wk(s.week+1)}`;
 const fin=s.flags.wfin;
 return `<div class="une"><div class="mast"><b>${PAPER}</b><span>Samedi ${fmtD(sat)} ${sat.getFullYear()}</span></div><h3 class="hl">${esc(H.h.replace(/\.$/,''))}</h3><p class="dek">${esc(H.sub)}</p>
 <div class="ucols"><div><h4>Votre semaine</h4><ul>${s.wlog.map(t=>`<li>${esc(t)}</li>`).join('')||'<li>Une semaine sans initiative.</li>'}</ul></div>
 <div><h4>Pendant ce temps</h4><ul>${s.feed.filter((f,i,a)=>a.findIndex(x=>x.t===f.t)===i).slice(0,6).map(f=>`<li${f.big?' class="bigf"':''}>${esc(f.t)}</li>`).join('')||'<li>Calme plat chez vos adversaires.</li>'}</ul></div>
 <div><h4>Le sondage</h4><p class="bigd ${d>.05?'up':d<-.05?'dn':''}">${f1(s.P.nat.me)} % <small>${sg(d)}</small></p>${(()=>{const M=sondMoy();return `<p class="sub">Moyenne des sondages : ${f1(M.m)} %, écart de ${f1(M.hi-M.lo)} point${M.hi-M.lo>=2?'s':''} entre instituts.</p>`})()}<ul>${mv.map(x=>`<li>${x.g.s} : ${sg(x.d)}</li>`).join('')}</ul>${fin?`<p class="sub">Finances : dons ${eur(fin.dons)}, frais d’équipe ${eur(fin.costs)}.</p>`:''}</div></div>
 <p class="unechf"><b>Le chiffrage${s.flags.progWk===s.week?' de votre programme remanié':''}</b> : ${INSTITUTS.map(I=>`${esc(I.l)} ${chiffrage(s.prog)[I.id].note}`).join(' · ')} · déficit projeté ${f1(chiffrage(s.prog).def)} % du PIB.</p></div>
 <button class="btn wide" data-une>${nxt}</button>`;
}
function modalH(){
 const q=s.queue&&s.queue[0];
 if(s.phase==='play'&&q&&!(s.modal&&['saves','reset'].includes(s.modal.k))){
  if(q.k==='une')return uneH();
  if(q.k==='prim'){const pr=primResult();return `<p class="kick">Primaire · dimanche ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))}</p><h3>${pr.res==='win'?`Vous remportez la primaire avec ${f1(pr.score)} %`:`${esc(pr.rival)} remporte la primaire`}</h3><p>${pr.res==='win'?`${esc(pr.rival)} reconnaît sa défaite et appelle au rassemblement. Vous êtes officiellement le candidat de ${esc(pName(s.me.party))}.`:`Vous obtenez ${f1(pr.score)} % des voix des adhérents. Deux options s’offrent à vous.`}</p><div class="ch">${pr.res==='win'?'<button data-prim="go"><b>Entrer en campagne</b></button>':`<button data-prim="leave"><b>Claquer la porte et lancer votre mouvement</b><span>Votre ancien parti garde son candidat, vous repartez avec une partie de vos soutiens</span></button><button data-prim="quit"><b>Accepter le verdict</b><span>Fin de partie</span></button>`}</div>`}
  if(q.k==='ev'){const E=EV(q.id),p=q.p||{};return `<p class="kick">Événement · semaine du ${wk(s.week)}</p><h3>${esc(E.t)}</h3><p>${esc(E.d(p))}</p><div class="ch">${E.a.map((a,i)=>`<button data-ch="${i}"><b>${esc(typeof a.l==='function'?a.l(p):a.l)}</b><span>${esc(a.sub)}</span></button>`).join('')}</div>`}
 }
 const m=s.modal;if(!m)return '';
 const cancel='<button class="btn alt" data-close>Annuler</button>';
 if(m.k==='saves'){const sl=getSlots(),canSave=s.phase!=='setup';
  return `<p class="kick">Sauvegardes</p><h3>Trois emplacements</h3><p class="sub">La partie en cours est aussi enregistrée automatiquement à chaque action. Les emplacements restent dans ce navigateur.</p><div class="slots">${sl.map((x,i)=>{const ok=x&&validSave(x.st);
   return `<div class="slot"><div><b>Emplacement ${i+1}</b><div class="tr">${ok?`${esc(slotLabel(x.st))}<br>Enregistré le ${new Date(x.at).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}`:'Vide'}</div></div><div class="slotb">${canSave?`<button class="btn sm" data-save="${i}">${ok?'Écraser':'Enregistrer'}</button>`:''}${ok?`<button class="btn sm alt" data-load="${i}">Charger</button>`:''}${ok?(m.del===i?`<button class="btn sm ghost" data-delok="${i}">Confirmer l’effacement</button>`:`<button class="btn sm ghost" data-del="${i}">Effacer</button>`):''}</div></div>`}).join('')}</div>${m.msg?`<p class="note">${esc(m.msg)}</p>`:''}<h3>Réglages</h3><p><button class="btn sm alt" data-son aria-pressed="${sonOn()}">Sons : ${sonOn()?'activés':'désactivés'}</button></p><p class="sub">Petits signaux sonores pendant les soirées électorales. Désactivés par défaut.</p><div class="row2"><button class="btn alt" data-close>Fermer</button></div>`}
 if(m.k==='why'){const W=whyH(m.id);return `<p class="kick">Pourquoi ?</p><h3>${esc(W.t)}</h3><div class="why">${W.b}</div><div class="row2"><button class="btn alt" data-close>Compris</button></div>`}
 if(m.k==='union'){const P=s.P,ks=unionCands().sort((a,b)=>P.nat[b.id]-P.nat[a.id]),fp=[...freePosts()].sort((x,y)=>y.w-x.w)[0];
  return `<p class="kick">Union · 1 action</p><h3>Avec qui faire candidature commune&nbsp;?</h3><p class="sub">Réservée aux petits partis proches les uns des autres. Votre partenaire se retire derrière vous : ses électeurs vous suivent mieux qu’après un simple ralliement, sans procès en « tambouille ». En échange, programme commun : sur chaque thème où vous êtes aux antipodes, vous faites un pas vers lui${fp?`, et ${fp.l} lui est promis`:''}.</p>
  <div class="ch">${ks.map(a=>{const bl=unionBlock(a),ch=Object.keys(s.prog.pos).filter(id=>s.prog.pos[id]&&a.prog.pos[id]&&s.prog.pos[id]!==a.prog.pos[id]).length;return `<button data-union="${a.id}"${bl?' disabled':''}><b>${esc(a.name)} · ${f1(P.nat[a.id])} %</b><span>${esc(pName(a.party))} · ${bl?esc(bl):`chances ${Math.round(unionChance(a)*100)} % · environ ${Math.round(unionShare(a)*100)} % de ses électeurs vous suivraient${ch?` · ${pl(ch,'position')} à abandonner`:''}`}</span></button>`}).join('')||'<p class="sub">Aucun partenaire possible.</p>'}</div>${cancel}`}
 if(m.k==='reset')return `<h3>Recommencer&nbsp;?</h3><p>La campagne en cours sera perdue.</p><div class="ch"><button data-reset><b>Oui, nouvelle partie</b></button><button data-close><b>Continuer la campagne</b></button></div>`;
 if(m.k==='media')return `<p class="kick">Interview · 1 action</p><h3>Quel média&nbsp;?</h3><p class="sub">Chaque titre interroge surtout sur ses thèmes et parle à son public. Répondre selon votre programme rapporte ; vous contredire coûte de l’image et offre une attaque à vos adversaires.</p><div class="ch">${MEDIAS.map(M=>`<button data-media="${M.id}"><b>${esc(M.l)}</b><span>${esc(M.d)} · thèmes : ${M.th.map(t=>esc(MTH_L[t]||t).toLowerCase()).join(', ')} · public : ${M.seg.map(g=>SG(g).s.toLowerCase()).join(', ')}${M.reg?` · région ciblée : ${esc(RG(s.sel).l)}`:''}</span></button>`).join('')}</div>${cancel}`;
 if(m.k==='itw'){const M=MEDIA(m.md),q=m.qs[m.i],Mq=MIDX[q.id],p=s.prog.pos[q.id]??null;
  return `<p class="kick">${esc(M.l)} · question ${m.i+1} sur ${m.qs.length}</p><h3>« Que pensez-vous de cette mesure : ${esc(Mq.titre)}&nbsp;? »</h3><p class="sub">Votre programme : ${p==='pour'?'vous la proposez':p==='contre'?'vous vous y opposez':'pas encore de position'}.</p>
  <div class="ch">${q.r.map((r,j)=>`<button data-itw="${j}"><b>${esc(r.t)}</b><span>${r.k==='pour'?'Argument en sa faveur':r.k==='contre'?'Argument contre':'Esquive'}${p&&r.k!=='esq'&&r.k!==p?' · contredit votre programme':''}</span></button>`).join('')}</div>`}
 if(m.k==='seg')return `<p class="kick">Déplacement ciblé · ${eur(.1)}</p><h3>Qui aller convaincre&nbsp;?</h3><div class="ch">${SEGS.map(g=>`<button data-seg="${g.id}"><b>${VISITS[g.id]}</b><span>${g.l} · ${Math.round(g.w*100)} % de l’électorat · vous y êtes à ${f1(s.P.seg.me[g.id])} %</span></button>`).join('')}</div>${cancel}`;
 if(m.k==='mes'){const M=MIDX[m.id],op=m.op,pv=mesPreview(m.id,op),w=mesWhy(m.id,op),A=MES_OPS[op];
  const segs=pv.segs.map(x=>`<li><span>${x.g.s}</span><b class="${x.d>.05?'up':x.d<-.05?'dn':''}">${pv.exact?sg(x.d):x.d>.3?'▲ hausse':x.d<-.3?'▼ baisse':'≈ stable'}</b></li>`).join('');
  return `<p class="kick">${OP_L[op]} · ${A.cost?eur(A.cost)+' · ':''}1 action</p><h3>${esc(M.titre)}</h3>
  <div class="prev"><p><b>Effet estimé sur votre score : ${pv.exact?sg(pv.nat)+' pt':pv.nat>.3?'en hausse':pv.nat<-.3?'en baisse':'faible'}</b>${pv.exact?'':' · estimation grossière : confiez le programme à un lieutenant compétent pour un chiffrage précis'}</p><ul class="pseg">${segs}</ul>
  <p>Déficit projeté : ${f1(pv.def0)} → ${f1(pv.def1)} % du PIB · note du comité ${pv.note0} → ${pv.note1} · crédibilité ${Math.round(pv.cred0)} → ${Math.round(pv.cred1)}</p>
  ${pv.rev?`<p class="note warn">Revirement : image −${f1(pv.cost)}${pv.ctx?' (coût réduit : l’actualité rend l’évolution défendable)':''}. Vos adversaires pourront vous traiter de girouette pendant trois semaines${pv.gir?', et la fenêtre est déjà ouverte':''}.</p>`:''}${op==='phare'?`<p>Le thème « ${esc(MTH_L[M.theme])} » gagnera en poids dans le débat (+0,25).</p>`:''}${pv.socle?'<p class="note warn">Rupture avec la ligne du parti : militants −1 000'+(inPrim()?', soutien interne −3':'')+'.</p>':''}</div>
  <div class="row2"><button class="btn" data-mesok${w?` disabled title="${esc(w)}"`:''}>Confirmer</button>${cancel}</div>`}
 if(m.k==='dos'){const d=DOSX(m.id),c=d.crans[m.i],pv=dosPreview(m.id,m.i),w=dosWhy(m.id,m.i),ch=dosCh(m.id,m.i);
  const segs=pv.segs.map(x=>`<li><span>${x.g.s}</span><b class="${x.d>.05?'up':x.d<-.05?'dn':''}">${pv.exact?sg(x.d):x.d>.3?'▲ hausse':x.d<-.3?'▼ baisse':'≈ stable'}</b></li>`).join('');
  const lst=Object.keys(ch).map(j=>`<li>${esc(MIDX[j].titre)} : <b>${ch[j]==='pour'?'pour':ch[j]==='contre'?'contre':'sans position'}</b></li>`).join('');
  return `<p class="kick">Dossier · ${m.i<0?'':eur(MES_OPS.pour.cost)+' · '}1 action</p><h3>${esc(d.titre)} : ${m.i<0?'sans position':esc(c.libelle)}</h3>
  <ul class="imp">${lst}</ul>
  <div class="prev"><p><b>Effet estimé sur votre score : ${pv.exact?sg(pv.nat)+' pt':pv.nat>.3?'en hausse':pv.nat<-.3?'en baisse':'faible'}</b>${pv.exact?'':' · estimation grossière : confiez le programme à un lieutenant compétent pour un chiffrage précis'}</p><ul class="pseg">${segs}</ul>
  <p>Déficit projeté : ${f1(pv.def0)} → ${f1(pv.def1)} % du PIB · note du comité ${pv.note0} → ${pv.note1} · crédibilité ${Math.round(pv.cred0)} → ${Math.round(pv.cred1)}</p>
  ${pv.rev?`<p class="note warn">Revirement : image −${f1(pv.cost)}${pv.ctx?' (coût réduit : l’actualité rend l’évolution défendable)':''}. Vos adversaires pourront vous traiter de girouette pendant trois semaines.</p>`:''}${pv.socle?'<p class="note warn">Rupture avec la ligne du parti : militants −1 000'+(inPrim()?', soutien interne −3':'')+'.</p>':''}</div>
  <div class="row2"><button class="btn" data-dosok${w?` disabled title="${esc(w)}"`:''}>Confirmer</button>${cancel}</div>`}
 if(m.k==='recruit')return `<h3>Recruter</h3><p>Rendez-vous dans l’onglet Équipe pour comparer les profils.</p><div class="ch"><button data-tab="team"><b>Ouvrir l’équipe</b></button></div>${cancel}`;
 if(m.k==='attack'){const P=s.P;return `<p class="kick">Attaque · image −2</p><h3>Qui viser&nbsp;?</h3><div class="ch">${s.ai.filter(a=>!a.out).sort((a,b)=>P.nat[b.id]-P.nat[a.id]).map(a=>`<button data-atk="${a.id}"><b>${esc(a.name)} · ${f1(P.nat[a.id])} %</b><span>Dynamique ${sg(a.elan)}${a.grudge?' · vous en veut déjà':''}</span></button>`).join('')}</div>${cancel}`}
 if(m.k==='maire'){const M=maires();return `<p class="kick">Maires · 1 action</p><h3>Quel maire convaincre&nbsp;?</h3><p class="sub">Le soutien d’un maire de grande ville porte dans sa région, et son réseau d’élus apporte des parrainages jusqu’à la clôture. Villes et populations réelles (Insee, 2023) ; maires fictifs.</p>
  <div class="ch">${VILLES.slice().sort((a,b)=>b.population-a.population).map(v=>{const x=M[v.id],k=x.sup&&x.sup!=='me'?cand(x.sup):null,bl=x.sup==='me'?'Vous soutient déjà':x.cd>s.week?'A décliné récemment':'';
   return `<button data-mair="${v.id}"${bl?' disabled':''}><b>${esc(v.nom)} · ${esc(v.maire)}</b><span>${v.population.toLocaleString('fr-FR')} habitants · ${v.party==='div'?'sans étiquette':esc(pName(v.party))} · ${bl?esc(bl):`${k?'soutient '+esc(k.name):'libre'} · chances ${Math.round(maireChance(v)*100)} %`}</span></button>`}).join('')}</div>${cancel}`}
 if(m.k==='rally'){const post=POSTS.find(p=>p.id===m.post)||freePosts()[0],P=s.P;return `<p class="kick">Ralliement · 1 action</p><h3>Qui convaincre de se retirer&nbsp;?</h3><p class="sub">Le candidat se retire et appelle à voter pour vous, contre un ministère. Une partie de ses électeurs vous suit.</p>
  <p><label for="mpost" class="lab">Ministère proposé</label><br><select id="mpost" data-mpost>${freePosts().map(p=>`<option value="${p.id}"${p.id===post.id?' selected':''}>${p.l} · ${p.d}</option>`).join('')}</select></p>
  <div class="ch">${s.ai.filter(a=>!a.out).sort((a,b)=>P.nat[b.id]-P.nat[a.id]).map(a=>{const d=dist(a.x,s.me.x);const bl=rallyBlock(a);return `<button data-rally="${a.id}"${bl?' disabled':''}><b>${esc(a.name)} · ${f1(P.nat[a.id])} %</b><span>${esc(pName(a.party))} · ${bl?esc(bl):`chances ${Math.round(rallyChance(a,post)*100)} %`}${d>.55?' · alliance contre-nature':''}</span></button>`}).join('')}</div>${cancel}`}
 return '';
}

// Courbe des intentions de vote (lot A) : noms en bout de ligne, bande des instituts, ligne de la 2e place,
// repères d'événements, infobulle au toucher, à la souris ou au clavier (flèches).
const shortName=k=>k.me?'Vous':k.id==='div'?'Divers':k.name.split(' ').slice(-1)[0];
function histData(){const H=s.hist,cur={w:s.week,nat:s.P.nat,now:1};if(s.phase==='play'&&s.sondN){const M=sondMoy();cur.lo=M.lo;cur.hi=M.hi}
 const pts=[...H,cur],ids=actives().map(k=>k.id);
 return {pts,ids,sec:pts.map(p=>{const v=Object.entries(p.nat).filter(([k])=>k!=='div'&&ids.includes(k)).map(x=>x[1]).sort((x,y)=>y-x);return v[1]||0})}}
function drawHist(el){
 if(!el)return;const W=el.clientWidth,H=el.clientHeight;if(!W||!H)return;
 const {pts,ids,sec}=histData(),n=pts.length,ks=actives(),narrow=W<520;
 const mx=Math.max(10,...pts.flatMap(p=>ids.map(id=>Math.max(p.nat[id]||0,p.hi||0))))*1.1,L=30,Rm=narrow?78:128,T=12,B=34;
 const X=i=>L+(n<2?(W-L-Rm)/2:i*(W-L-Rm)/(n-1)),Y=v=>T+(1-v/mx)*(H-T-B),st=mx>40?10:5;
 let g='';for(let v=0;v<=mx;v+=st)g+=`<line x1="${L}" x2="${W-Rm}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}" class="gl"/><text x="${L-6}" y="${(Y(v)+4).toFixed(1)}" class="ax" text-anchor="end">${v}</text>`;
 const bi=pts.map((p,i)=>p.lo!=null?i:-1).filter(i=>i>=0);
 const band=bi.length>1?`<polygon class="hband" points="${bi.map(i=>X(i).toFixed(1)+','+Y(pts[i].hi).toFixed(1)).join(' ')} ${[...bi].reverse().map(i=>X(i).toFixed(1)+','+Y(pts[i].lo).toFixed(1)).join(' ')}" style="fill:${s.me.col}"/>`:'';
 const thr=n>1?`<polyline class="hthr" points="${sec.map((v,i)=>X(i).toFixed(1)+','+Y(v).toFixed(1)).join(' ')}"/>`:'';
 const lines=ks.map(k=>{const d=pts.map((p,i)=>p.nat[k.id]==null?null:`${X(i).toFixed(1)},${Y(p.nat[k.id]).toFixed(1)}`).filter(Boolean).join(' ');
  return `<polyline points="${d}" fill="none" stroke="${k.col}" stroke-width="${k.me?4:2.2}" stroke-opacity="${k.me?1:.55}" stroke-linejoin="round" stroke-linecap="round"/>${n===1?`<circle cx="${X(0)}" cy="${Y(pts[0].nat[k.id]||0)}" r="${k.me?5:3.5}" fill="${k.col}"/>`:''}`}).join('');
 // étiquettes en bout de ligne, écartées pour ne pas se chevaucher
 const lab=ks.map(k=>({k,v:pts[n-1].nat[k.id]||0})).map(o=>({...o,y:Y(o.v)})).sort((x,y)=>x.y-y.y),gap=14;
 for(let i=1;i<lab.length;i++)if(lab[i].y-lab[i-1].y<gap)lab[i].y=lab[i-1].y+gap;
 const over=lab.length?lab[lab.length-1].y-(H-B+4):0;if(over>0)lab.forEach(o=>o.y-=over);
 for(let i=lab.length-2;i>=0;i--)if(lab[i+1].y-lab[i].y<gap)lab[i].y=lab[i+1].y-gap;
 const labs=lab.map(o=>`<text x="${(X(n-1)+8).toFixed(1)}" y="${(o.y+4).toFixed(1)}" class="hlab${o.k.me?' me':''}" style="fill:${o.k.me?'var(--ink)':o.k.col}">${esc(narrow?shortName(o.k).slice(0,8):shortName(o.k))} ${Math.round(o.v)}</text>`).join('');
 const evs=pts.map((p,i)=>p.ev?`<circle class="hev" cx="${X(i).toFixed(1)}" cy="${H-B+12}" r="3.5"/>`:'').join('');
 const x0=pts[0].w,ax=`<text x="${L}" y="${H-4}" class="ax">${wk(x0)}</text><text x="${W-Rm}" y="${H-4}" class="ax" text-anchor="end">maintenant</text>`;
 el.innerHTML=`<svg width="${W}" height="${H}" aria-hidden="true">${g}${band}${thr}${lines}${labs}${evs}<line class="hguide" x1="0" x2="0" y1="${T}" y2="${H-B}" style="display:none"/>${ax}</svg><div class="htip" hidden></div>`;
 el.setAttribute('aria-label',`Évolution des intentions de vote sur ${n} semaine${n>1?'s':''}. Vous êtes à ${f1(pts[n-1].nat.me)} %. Touchez la courbe ou utilisez les flèches pour le détail d’une semaine.`);
 const tip=el.querySelector('.htip'),gd=el.querySelector('.hguide');
 const show=i=>{i=clamp(i,0,n-1);el.dataset.i=i;const p=pts[i],x=X(i);gd.setAttribute('x1',x);gd.setAttribute('x2',x);gd.style.display='';
  const rows=ks.map(k=>({k,v:p.nat[k.id]})).filter(o=>o.v!=null).sort((a,b)=>b.v-a.v).slice(0,narrow?5:7);
  tip.innerHTML=`<b>${p.now?'Maintenant':'Semaine du '+wk(p.w)}</b>${rows.map(o=>`<span class="${o.k.me?'me':''}"><i style="background:${o.k.col}"></i>${esc(shortName(o.k))} ${f1(o.v)} %</span>`).join('')}${p.lo!=null?`<small>Instituts : ${f1(p.lo)} à ${f1(p.hi)} %</small>`:''}${(p.ev||[]).map(e=>`<small class="ev">• ${esc(e)}</small>`).join('')}`;
  tip.hidden=false;const tw=tip.offsetWidth;tip.style.left=clamp(x+12+tw>W?x-12-tw:x+12,0,Math.max(0,W-tw))+'px'};
 const pick=e=>{const r=el.getBoundingClientRect(),x=e.clientX-r.left;show(Math.round((x-L)/((W-L-Rm)/Math.max(1,n-1))))};
 el.onpointermove=pick;el.onclick=pick;el.onpointerleave=()=>{if(document.activeElement!==el){tip.hidden=true;gd.style.display='none'}};
 el.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show((el.dataset.i!=null?+el.dataset.i:n-1)+(e.key==='ArrowLeft'?-1:1))}else if(e.key==='Escape'){tip.hidden=true;gd.style.display='none'}};
 el.onblur=()=>{tip.hidden=true;gd.style.display='none'};
}

function render(){
 if(!s)return;migre();
 if(s.phase==='play')polls();
 document.getElementById('meta').innerHTML=metaH();
 const v={setup:vSetup,play:vPlay,out:vOut,r1:vR1,r2:vR2,fin:vFin}[s.phase]||vSetup;
 document.getElementById('app').innerHTML=v();
 if(s.phase==='play'&&s.queue)cleanQueue();
 const ov=document.getElementById('ov'),mh=modalH();
 const paper=s.queue&&s.queue[0]&&s.queue[0].k==='une'&&s.phase==='play'&&!(s.modal&&['saves','reset'].includes(s.modal.k));
 ov.innerHTML=mh?`<div class="dlg${paper?' paper':''}" role="dialog" aria-modal="true">${mh}</div>`:'';
 ov.classList.toggle('on',!!mh);
 if(mh){const d=ov.querySelector('.dlg');if(d)d.scrollTop=0;const b=ov.querySelector('button:not([disabled])');if(b)b.focus({preventScroll:true})}
 if(histRO){histRO.disconnect();histRO=null}
 const h=document.getElementById('hist');if(h&&typeof ResizeObserver!=='undefined'){histRO=new ResizeObserver(()=>drawHist(h));histRO.observe(h)}
 try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}
}
function top0(){try{window.scrollTo(0,0)}catch(e){}}

document.addEventListener('click',e=>{
 const tile=e.target.closest&&e.target.closest('[data-reg]');
 if(tile&&s&&s.phase==='play'){s.sel=tile.dataset.reg;tutoAdv(1);render();return}
 const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||!s)return;const d=b.dataset;
 if(d.tab){s.tab=d.tab;s.modal=null;render();top0();return}
 if(d.act){doAct(d.act);if(s.ap<3)tutoAdv(3)}
 else if(d.why){s.modal={k:'why',id:d.why};tutoAdv(2)}
 else if(d.tuto){s.tuto=d.tuto==='skip'||s.tuto>=TUTO.length-1?null:s.tuto+1}
 else if(d.union)doUnion(d.union);
 else if('saves' in d){s.modal={k:'saves'}}
 else if(d.save!=null){const ok=saveSlot(+d.save);s.modal={k:'saves',msg:ok?`Partie enregistrée dans l’emplacement ${+d.save+1}.`:'Impossible d’enregistrer : le stockage du navigateur est indisponible ou plein.'}}
 else if(d.load!=null){if(loadSlot(+d.load))top0();else s.modal={k:'saves',msg:'Cette sauvegarde est illisible.'}}
 else if(d.del!=null){s.modal={k:'saves',del:+d.del}}
 else if(d.delok!=null){delSlot(+d.delok);s.modal={k:'saves',msg:`Emplacement ${+d.delok+1} effacé.`}}
 else if(d.lvl){s.setup.lvl=d.lvl}
 else if('tutoset' in d){s.setup.tuto=s.setup.tuto===false}
 else if('end' in d)endWeek();
 else if('ch' in d)choose(+d.ch);
 else if('son' in d){try{localStorage.setItem(SON_KEY,sonOn()?'0':'1')}catch(e){}sfx('test')}
 else if('une' in d)startWeek();
 else if(d.prim)primContinue(d.prim==='leave');
 else if(d.seg)doVisit(d.seg);
 else if(d.media)itwStart(d.media);
 else if(d.itw!=null&&s.modal&&s.modal.k==='itw')itwAnswer(+d.itw);
 else if(d.mes){s.modal={k:'mes',id:d.mes,op:d.op}}
 else if(d.dos){const i=+d.k;if(dosCran(s.prog,DOSX(d.dos))===i)return;s.modal={k:'dos',id:d.dos,i}}
 else if('dosok' in d&&s.modal&&s.modal.k==='dos')doDos(s.modal.id,s.modal.i);
 else if(d.copen){const C=catSt();C.open=C.open===d.copen?null:d.copen}
 else if(d.catv){catSt().vue=d.catv}
 else if('mesok' in d&&s.modal&&s.modal.k==='mes')doMes(s.modal.id,s.modal.op);
 else if(d.rec){doRecruit(d.rec)}
 else if(d.atk)doAttack(d.atk);
 else if(d.rally)doRally(d.rally);
 else if(d.mair)doMaire(d.mair);
 else if(d.mm){s.mapMode=d.mm}
 else if('close' in d){s.modal=null}
 else if('ask' in d){s.modal={k:'reset'}}
 else if('reset' in d){s=fresh();top0()}
 else if(d.prof){s.setup.prof=d.prof}
 else if(d.party){s.setup.party=d.party}
 else if(d.ori!=null&&d.ori!==''){s.setup.ori=+d.ori}
 else if('start' in d){newGame(s.setup);top0()}
 else if('r2' in d){startR2();top0()}
 else if(d.neg)doNeg(d.neg,d.mode);
 else if(d.deb)debate(d.deb);
 else if('fin' in d){finish();top0()}
 render();
});
document.addEventListener('keydown',e=>{
 const t=e.target;if(t&&t.dataset&&t.dataset.reg&&(e.key==='Enter'||e.key===' ')){e.preventDefault();s.sel=t.dataset.reg;render();return}
 if(e.key==='Escape'&&s&&s.modal&&s.modal.k!=='itw'){s.modal=null;render()}
});
document.addEventListener('change',e=>{
 const t=e.target,d=t.dataset;if(!s)return;
 if(d.role!=null){const l=LT(d.role);if(!l)return;if(t.value)s.lts.forEach(o=>{if(o!==l&&o.role===t.value)o.role=''});l.role=t.value}
 else if('mpost' in d&&s.modal)s.modal.post=t.value;
 else if('npost' in d)s.r2.post=t.value;
 else if(d.gov)s.fin.gov[d.gov]=t.value;
 else if(d.catf)catSt()[d.catf]=t.value;
 else return;
 render();
});
document.addEventListener('input',e=>{
 const t=e.target;if(!s)return;
 if(t.id==='catq'&&s.phase==='play'){catSt().q=t.value;render();const q=document.getElementById('catq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}return}
 if(s.phase!=='setup')return;
 if(t.id==='nm'){s.setup.name=t.value;const p=document.getElementById('pname');if(p)p.textContent=t.value||'Alex Morel'}
 else if(t.id==='mv'){s.setup.mv=t.value;const p=document.getElementById('pparty');if(p)p.textContent=(t.value||'Nouvel Élan')+' · '+PROFILES.find(x=>x.id===s.setup.prof).name}
 try{localStorage.setItem(K,JSON.stringify(s))}catch(er){}
});

function boot(data){
 let st=data&&data.phase?data:null;
 if(!st){try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(e){st=null}}
 s=st&&st.phase&&st.setup&&(st.phase==='setup'||st.v===3)?st:fresh();
 render();
 try{if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>s)}catch(e){}
}
try{window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{})}catch(e){boot({})}
