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
const validSave=st=>!!(st&&st.phase&&st.setup&&(st.phase==='setup'||st.v===4));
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
const TABS=[['sond','Accueil','🏠'],['profil','Profil','🙂'],['elec','Électorat','👥'],['prog','Programme','📜'],['lois','Lois','⚖️'],['pays','Le pays','📊'],['monde','Le monde','🌍'],['medias','Médias','📺'],['pv','Le pouvoir','🏛️'],['team','Équipe','🧑‍💼'],['parti','Le parti','🎗️'],['argent','Argent','💶'],['adv','Adversaires','⚔️']];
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
// départements : contours approximatifs dessinés pour le jeu (cellules de Voronoï autour du chef-lieu, découpées dans le contour de la région)
const clipHP=(P,a,b)=>{const f=p=>(p[0]-a[0])**2+(p[1]-a[1])**2-(p[0]-b[0])**2-(p[1]-b[1])**2,o=[];
 for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length],fp=f(p),fq=f(q);if(fp<=0)o.push(p);if((fp<=0)!==(fq<=0)){const t=fp/(fp-fq);o.push([p[0]+t*(q[0]-p[0]),p[1]+t*(q[1]-p[1])])}}return o};
const MAPD=(()=>{const o={};for(const rid in CARTE){const R=CARTE[rid].split(' ').map(n=>prj(CPTS[n])),ds=DEPS.filter(d=>d.region===rid&&DEP_LL[d.code]),pts=ds.map(d=>prj(DEP_LL[d.code]));
  ds.forEach((d,i)=>{let P=R;pts.forEach((q,j)=>{if(j!==i&&P.length)P=clipHP(P,pts[i],q)});o[d.code]={d:P.length>2?'M'+P.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join('L')+'Z':'',c:pts[i],r:rid}})}
 // outre-mer : petites tuiles dans l'encadré
 DEPS.filter(d=>d.region==='om').forEach((d,i)=>{const x=14+(i%3)*31,y=452+Math.floor(i/3)*42;o[d.code]={d:`M${x} ${y}h28v36h-28Z`,c:[x+14,y+18],r:'om'}});return o})();
// grandes villes : position approximative (longitude, latitude), pour la carte seulement
const VILLE_LL={paris:[2.35,48.86],marseille:[5.37,43.3],lyon:[4.84,45.76],toulouse:[1.44,43.6],nice:[7.27,43.7],nantes:[-1.55,47.22],montpellier:[3.88,43.61],strasbourg:[7.75,48.58],bordeaux:[-.58,44.84],lille:[3.06,50.63],rennes:[-1.68,48.11],toulon:[5.93,43.12],reims:[4.03,49.26],saint_etienne:[4.39,45.43],le_havre:[.11,49.49],dijon:[5.04,47.32],tours:[.69,47.39],orleans:[1.91,47.9],ajaccio:[8.74,41.93]};
function villesH(){const M=maires();return VILLES.map(v=>{const p=VILLE_LL[v.id]?prj(VILLE_LL[v.id]):v.dep==='974'?[(MAPD['974']||{c:[60,470]}).c[0],(MAPD['974']||{c:[60,470]}).c[1]+12]:null;if(!p)return '';
  const k=(M[v.id]||{}).sup,kc=k&&cand(k),t=`${v.nom} · ${v.maire} (${v.party==='div'?'sans étiquette':pName(v.party)})${k==='me'?' · vous soutient':kc?' · soutient '+kc.name:''}`;
  return `<circle class="city${mselIs('vil',v.id)?' on':''}" data-vil="${v.id}" tabindex="0" cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(3.5+3*v.poids).toFixed(1)}" style="fill:${pCol(v.party)}" data-reg="${v.reg}" role="img" aria-label="${esc(t)}"><title>${esc(t)}</title></circle>`}).join('')}
// couleur d'une zone selon la vue
function zoneFill(mode,reg,rid,code){
 if(mode==='parr'){const D=parrD();let n,mx;if(code){n=D[code]||0;mx=PARR_MAX}else{n=DEPS.filter(d=>d.region===rid).reduce((a,d)=>a+Math.min(D[d.code]||0,PARR_MAX),0);mx=Math.max(20,...REGS.map(r=>DEPS.filter(d=>d.region===r.id).reduce((a,d)=>a+Math.min(D[d.code]||0,PARR_MAX),0)))}
  const t=n?Math.round(14+clamp(n/mx,0,1)*81):4;return {fill:`color-mix(in srgb,${s.me.col} ${t}%,var(--bg))`,txt:n+(code?'':' parr.'),ink:t>=65&&lum(s.me.col)<.18?'#fff':'var(--ink)',v:n}}
 if(mode==='me'){const v=reg.me?reg.me[rid]:0,t=Math.round(10+clamp(v/40,0,1)*85);return {fill:`color-mix(in srgb,${s.me.col} ${t}%,var(--bg))`,txt:f1(v)+' %',ink:t>=65&&lum(s.me.col)<.18?'#fff':'var(--ink)'}}
 let best=null,bv=-1,sec=-1;Object.keys(reg).forEach(id=>{if(id==='div')return;const v=reg[id][rid];if(v>bv){sec=bv;bv=v;best=id}else if(v>sec)sec=v});
 const k=cand(best),t=Math.round(45+clamp((bv-sec)/12,0,1)*55);return {fill:`color-mix(in srgb,${k.col} ${t}%,var(--bg))`,txt:f1(bv)+' %',ink:t>=70&&lum(k.col)<.18?'#fff':'var(--ink)',who:k.name}}
function mapH(mode,reg,scale){
 if(scale==='dep'){const cells=DEPS.map(d=>{const G=MAPD[d.code];if(!G||!G.d)return '';const r=RG(d.region),F=zoneFill(mode,reg,d.region,mode==='parr'?d.code:null);
   const t=`${d.nom} (${d.code}) · ${mode==='parr'?F.v+' parrainage'+(F.v>1?'s':''):mode==='me'?'votre score dans la région : '+F.txt:'en tête dans la région : '+F.who+', '+F.txt}`;
   return `<g class="tile dep${s.sel===d.region?' sel':''}${mselIs('dep',d.code)?' on':''}" data-reg="${d.region}" data-dep="${d.code}" tabindex="0" role="button" aria-label="${esc(t)}"><path d="${G.d}" style="fill:${F.fill}"/><title>${esc(t)}</title></g>`}).join('');
  const outl=REGS.map(r=>MAPG[r.id]&&MAPG[r.id].d?`<path class="rout${s.sel===r.id?' sel':''}" d="${MAPG[r.id].d}"/>`:'').join('');
  return `<svg class="map" viewBox="0 0 580 565" role="group" aria-label="Carte des départements">${cells}<g aria-hidden="true">${outl}<rect class="rout" x="8" y="446" width="100" height="92" rx="12" stroke-dasharray="7 5"/></g>${villesH()}</svg>`}
 const tiles=REGS.map((r,ri)=>{const F=zoneFill(mode,reg,r.id,null),fill=F.fill,txt=F.txt,ink=F.ink;
  const G=MAPG[r.id]||{c:[0,0]},o=MAPOFF[r.id]||[0,0],X=G.c[0]+o[0],Y=G.c[1]+o[1],sh=(r.id==='cor'?`<circle cx="${G.c[0].toFixed(0)}" cy="${G.c[1].toFixed(0)}" r="40" fill="transparent" stroke="none"/>`:'')+(G.d?`<path d="${G.d}" style="fill:${fill}"/>`:`<rect x="8" y="446" width="100" height="92" rx="12" style="fill:${fill}" stroke-dasharray="7 5"/>`);
  return `<g class="tile${s.sel===r.id?' sel':''}" style="--i:${ri}" data-reg="${r.id}" tabindex="0" role="button" aria-label="${esc(r.l)} : ${txt}">${sh}<text x="${X.toFixed(0)}" y="${(Y-3).toFixed(0)}" class="tc" style="fill:${ink}">${r.c}</text><text x="${X.toFixed(0)}" y="${(Y+16).toFixed(0)}" class="tv" style="fill:${ink}">${txt}</text></g>`});
 return `<svg class="map" viewBox="0 0 580 565" role="group" aria-label="Carte des régions">${tiles.join('')}${scale?villesH():''}</svg>`;
}
// ===== Détail de la carte : région, département ou ville touchée =====
function mselIs(t,id){const m=s.msel;return !!m&&m.t===t&&m.id===id}
// taux de chômage au sens du recensement 2023, par région (calcul à partir de EMP T3 et EMP T4)
const CHOM_RP=(()=>{const o={},R=(ELECTORAT||{}).regions||{},acc={};for(const k in R){const r=R[k],g=r.region_jeu||k,a=acc[g]=acc[g]||{e:0,c:0};
 for(const x of Object.values(r.actifs_15_64_par_groupe||{}))a.e+=x.dont_emploi||0;a.c+=r.chomeurs_15_64||0}
 for(const g in acc)if(acc[g].e)o[g]=100*acc[g].c/(acc[g].e+acc[g].c);return o})();
// ===== Estimations du jeu (pas des chiffres réels) : PIB par habitant et budget des collectivités =====
// PIB par habitant : PIB 2025 de la fiche pays (Insee) / population de référence 2023, modulé par région selon la part de cadres
// (recensement 2023) et le chômage (CHOM_RP), puis recalé pour que la moyenne nationale pondérée retombe sur le chiffre national.
// Département : valeur de la région × (population / moyenne des départements de la région)^0,12, bornée entre 0,85 et 1,2.
const EST_PIB=(()=>{const o={reg:{},dep:{},nat:0},R=(ELECTORAT||{}).regions||{},A={};let c=0,p=0;
 for(const k in R){const r=R[k],g=r.region_jeu||k,a=A[g]=A[g]||{c:0,p:0},q=r.pop15_par_groupe||{};a.c+=q.cadres||0;a.p+=q.ensemble||0;c+=q.cadres||0;p+=q.ensemble||0}
 const popR={};DEPS.forEach(d=>popR[d.region]=(popR[d.region]||0)+d.population);const pop=DEPS.reduce((a,d)=>a+d.population,0);o.nat=PT_PIB()*100*1e9/pop;
 const chN=Object.keys(CHOM_RP).reduce((a,g)=>a+CHOM_RP[g]*(popR[g]||0),0)/pop,raw={};
 for(const g in popR){const a=A[g];raw[g]=a&&a.p?Math.pow((a.c/a.p)/(c/p),.5)*Math.pow(chN/(CHOM_RP[g]||chN),.3):1}
 const k=pop/Object.keys(raw).reduce((s,g)=>s+raw[g]*popR[g],0);for(const g in raw)o.reg[g]=o.nat*raw[g]*k;
 for(const g in popR){const ds=DEPS.filter(d=>d.region===g),m=popR[g]/ds.length;ds.forEach(d=>o.dep[d.code]=o.reg[g]*clamp(Math.pow(d.population/m,.12),.85,1.2))}
 return o})();
// Budget : population × dépense moyenne par habitant (ordre de grandeur, réglage du jeu). Corse et outre-mer : collectivités uniques
// (compétences de région et de département) ; Paris : ville et département à la fois.
const BUD_HAB={reg:560,dep:1150,vil:1600},BUD_X={reg:{cor:2.6,om:2.6},vil:{paris:2.8}};
function estBud(t,id,pop){return pop*BUD_HAB[t]*(((BUD_X[t]||{})[id])||1)}
const eurM=x=>x>=1e9?f1(x/1e9)+' Md€':Math.round(x/1e6).toLocaleString('fr-FR')+' M€';
function zoneOf(){const m=s.msel;if(m&&m.t==='dep'&&DEPX[m.id])return {t:'dep',d:DEPX[m.id],rid:DEPX[m.id].region};
 if(m&&m.t==='vil'){const v=VILLES.find(x=>x.id===m.id);if(v)return {t:'vil',v,d:DEPX[v.dep],rid:v.reg}}
 const rid=(m&&m.t==='reg'&&RG(m.id)?m.id:null)||(RG(s.sel)?s.sel:null)||s.me.home||'idf';return {t:'reg',rid}}
function zoomH(reg){const Z=zoneOf(),r=RG(Z.rid),D=parrD(),M=maires(),rdeps=DEPS.filter(d=>d.region===Z.rid);
 const nom=Z.t==='vil'?Z.v.nom:Z.t==='dep'?Z.d.nom:r.l,kind=Z.t==='vil'?'Grande ville · '+esc(Z.d?Z.d.nom:'')+', '+esc(r.l):Z.t==='dep'?'Dép. '+esc(Z.d.code)+' · '+esc(r.l):'Région'+(s.me.home===r.id?' · votre fief':'');
 const popN=Z.t==='vil'?Z.v.population:Z.t==='dep'?Z.d.population:rdeps.reduce((a,d)=>a+d.population,0);
 const popT=popN>=1e6?f1(popN/1e6).replace(',0','')+' millions d’habitants':popN.toLocaleString('fr-FR')+' hab.';
 const loc=Z.t!=='reg'?' <span class="zr">région</span>':'';
 // parrainages
 const pv=Z.t==='reg'?rdeps.reduce((a,d)=>a+Math.min(D[d.code]||0,PARR_MAX),0):D[Z.d.code]||0;
 const pT=Z.t==='reg'?`${pv} valables · ${rdeps.filter(d=>D[d.code]>0).length} départements sur ${rdeps.length}`:`${pv} / ${PARR_MAX}${Z.t==='vil'?' dans le département':''}${pv>PARR_MAX?' ⚠ au-delà de '+PARR_MAX+', ils ne comptent plus':''}`;
 // indicateurs clés
 const ch=CHOM_RP[Z.rid],S=((ELECTORAT||{}).sources||{}).rp2023;
 const pib=Math.round((Z.t==='reg'?EST_PIB.reg[Z.rid]:EST_PIB.dep[Z.d.code])/100)*100,bud=estBud(Z.t,Z.t==='vil'?Z.v.id:Z.t==='dep'?Z.d.code:Z.rid,popN);
 const ind=`<div class="zind"><div title="Taux de chômage des 15-64 ans au recensement 2023 (Insee), calculé pour la région${Z.t!=='reg'?' (valeur de la région)':''}"><span>Chômage</span><b>${ch!=null?f1(ch)+' %':'—'}</b></div>
 <div title="Estimation du jeu : PIB 2025 (Insee) par habitant, modulé selon la part de cadres et le chômage${Z.t==='vil'?' ; valeur du département':''}"><span>PIB / hab.*</span><b>${pib.toLocaleString('fr-FR')} €</b></div>
 <div title="Estimation du jeu : population × dépense moyenne par habitant (ordre de grandeur)"><span>Budget*</span><b>${eurM(bud)}</b></div></div>`;
 // les trois candidats en tête (modèle du jeu, par région)
 const top=Object.keys(reg).map(id=>({k:cand(id),v:reg[id][Z.rid]})).filter(x=>x.k&&x.v!=null).sort((a,b)=>b.v-a.v).slice(0,3);
 const sel=s.sel===Z.rid;
 return `<section class="card zoom" aria-live="polite"><div class="zh"><div class="zn"><h2 class="h3">🔎 ${esc(nom)}</h2><p class="sub">${kind} · ${popT}</p></div>${s.phase==='play'?`<button class="sm zsel${sel?' on':''}" data-zsel="${Z.rid}" aria-pressed="${sel}" title="Région ciblée par vos tournées et meetings">${sel?'🎯 Ciblée':'🎯 Cibler'}</button>`:''}</div>
 ${ind}
 <div class="zgrid"><div><h3 class="zt">En tête${loc}</h3><ol class="mini">${top.map(x=>`<li><i class="sw" style="background:${x.k.col}"></i>${esc(x.k.name)}${x.k.me?' (vous)':''}<b>${f1(x.v)} %</b></li>`).join('')}</ol></div></div>
 <p class="zfn"><span>✍️ Vos parrainages : <b>${pT}</b></span><span>* Estimation du jeu</span></p></section>`}
// sous la carte : électorat et personnalités du lieu touché
function zoomPersH(){const Z=zoneOf(),r=RG(Z.rid),M=maires(),nom=Z.t==='vil'?Z.v.nom:Z.t==='dep'?Z.d.nom:r.l,loc=Z.t!=='reg'?' <span class="zr">région</span>':'';
 const comp=`<div class="zcomp">${SEGS.map(g=>{const c=COMP[Z.rid][g.id];return `<div title="${esc(g.l)}"><span>${SEG_IC&&SEG_IC[g.id]?SEG_IC[g.id]+' ':''}${g.s}</span><b>${c<.01?f1(c*100):Math.round(c*100)} %</b><i style="width:${Math.min(100,c*100/0.35).toFixed(0)}%"></i></div>`}).join('')}</div>`;
 const vs=Z.t==='vil'?[Z.v]:VILLES.filter(v=>Z.t==='dep'?v.dep===Z.d.code:v.reg===Z.rid);
 const mv=vs.map(v=>{const k=(M[v.id]||{}).sup,kc=k&&cand(k);return `<li class="zm"><i class="pdot" style="background:${pCol(v.party)}"></i><span><b>${esc(v.maire)}</b><small>Maire de ${esc(v.nom)} · ${v.party==='div'?'sans étiquette':esc(pName(v.party))} · ${k==='me'?'vous soutient':kc?'soutient '+esc(kc.name):'ne soutient personne'}</small></span></li>`}).join('');
 const dep=Z.t==='reg'?null:Z.d.code,pp=PERS.filter(x=>x.ch!=='cad'&&(dep?x.dep===dep:x.reg===Z.rid)).map(x=>pers(x.id)).sort((a,b)=>b.inf-a.inf||b.nl-a.nl).slice(0,4);
 return `<section class="card zoom2"><h2 class="h3">${esc(nom)} : électorat et personnalités</h2><div class="zgrid"><div><h3 class="zt">Électorat${loc}</h3>${comp}</div>
 <div><h3 class="zt">Personnalités influentes</h3>${mv||pp.length?`<ul class="zpers">${mv}</ul><div class="zpp">${pp.map(persRow).join('')}</div>`:'<p class="sub">Aucune.</p>'}</div></div>
 <p class="zfn">Électorat et intentions de vote par région (modèle du jeu, recensement 2023) ; élus : personnages fictifs.</p></section>`}
// mini-courbe des six dernières semaines (lot A) pour une valeur suivie dans s.hist
function spark(key,cur){const v=[...s.hist.slice(-6).map(h=>h[key]).filter(x=>x!=null),cur];if(v.length<3)return '';const lo=Math.min(...v),hi=Math.max(...v),r=hi-lo||1,W=54,H=16;
 const d=v.map((x,i)=>`${(i*W/(v.length-1)).toFixed(1)},${(H-1-(x-lo)/r*(H-2)).toFixed(1)}`).join(' '),up=v[v.length-1]>=v[0];return `<svg class="spk ${up?'up':'dn'}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><polyline points="${d}"/></svg>`}
function chip(l,v,cls,why,sp){return why?`<button class="chip${cls?' '+cls:''}" data-why="${why}" aria-label="${l} : ${String(v).replace(/<[^>]*>/g,'')}. Pourquoi ?"><span>${l} <i class="q" aria-hidden="true">?</i></span><b>${v}</b>${sp||''}</button>`:`<div class="chip${cls?' '+cls:''}"><span>${l}</span><b>${v}</b></div>`}

function metaH(){
 const sv='<button class="new" data-aide>En savoir plus</button><button class="new" data-saves>Sauvegardes</button>';
 if(s.phase==='setup')return `<span>Partis et personnages fictifs</span>${sv}`;
 const me=s.me,nb=`${sv}<button class="new" data-ask>Nouvelle partie</button>`;
 const who=`<span class="mewho">${av(me.name,me.col,30)}<span><b>${esc(me.name)}</b><br>${esc(pName(me.party))}</span></span>`;
 if(s.phase==='play')return `${who}<span>Semaine du ${wk(s.week)} ${wkDate(s.week).getFullYear()}<br>1<sup>er</sup> tour dans ${pl(TURNS-s.week,'semaine')}</span><span class="pa" aria-label="Actions gratuites restantes : ${s.ap}">${[0,1].map(i=>`<i class="${i<s.ap?'on':''}"></i>`).join('')}</span>${nb}`;
 const lab={out:'Fin de campagne',r1:'1er tour · dimanche 18 avril 2027',r2:'Entre-deux-tours',fin:'2nd tour · dimanche 2 mai 2027'}[s.phase];
 return `${who}<span>${lab}</span>${nb}`;
}

function vSetup(){
 const su=s.setup,mov=su.party==='mov',P=mov?null:pObj(su.party),col=mov?MOVCOL:P.col,pr=PROFILES.find(p=>p.id===su.prof);
 return `<div class="setup"><div class="sform">
 <h2 class="big">Qui veut l’Élysée&nbsp;?</h2>
 <p class="lead">Lundi 20 avril 2026. Un an avant le premier tour, le 18 avril 2027. Gagnez la primaire de votre parti ou lancez votre mouvement, réunissez 500 parrainages, bâtissez un programme qui parle aux bons électeurs, tenez votre équipe et vos finances, puis rassemblez au second tour.</p>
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
 {hl:'acts',t:'Votre agenda',p:()=>`Chaque semaine : deux actions gratuites, puis chaque action en plus coûte de plus en plus cher. Glissez-les sur les jours de la semaine. ${inPrim()?`D’abord la primaire, le ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))} : une « Tournée des fédérations » convainc les adhérents.`:s.me.party==='mov'?'Un mouvement se structure d’abord : la « Convention fondatrice » apporte militants et notoriété.':'Pensez aux parrainages : la course s’ouvre à la rentrée, il en faut 500 avant mars.'} Jouez une action maintenant.`},
 {hl:'acts',t:'Programme et alliances',p:()=>`L’onglet Programme rassemble trente mesures chiffrées : proposez-en, opposez-vous à d’autres, choisissez jusqu’à trois mesures phares. Plus tard, un petit parti pourra « Proposer une union » à un voisin idéologique, et tout candidat pourra négocier des ralliements contre un ministère.`},
 {hl:'acts',t:'Fin de semaine',p:()=>`Une fois vos actions jouées, touchez le gros bouton « Avancer », en bas à droite. Adversaires et événements entrent alors en jeu, et la une du samedi fait le bilan. Bonne campagne !`}
];
const tutoTab=i=>i<3?'sond':'qg';
const tutoOn=()=>s.phase==='play'&&s.tuto!=null&&s.tuto<TUTO.length&&s.tab===tutoTab(s.tuto);
const tutoHl=()=>tutoOn()?TUTO[s.tuto].hl:'';
function tutoH(){
 if(!tutoOn())return '';const T=TUTO[s.tuto],last=s.tuto===TUTO.length-1;
 return `<section class="card tuto" aria-live="polite"><p class="kick">Tutoriel · étape ${s.tuto+1} sur ${TUTO.length}</p><h2 class="h2">${T.t}</h2><p>${T.p()}</p><div class="row2"><button class="btn sm alt" data-tuto="next">${last?'Terminer le tutoriel':'Suivant'}</button><button class="btn sm ghost" data-tuto="skip">Passer le tutoriel</button></div></section>`;
}
const tutoAdv=from=>{if(s.tuto===from){s.tuto++;if(s.tuto<TUTO.length)s.tab=tutoTab(s.tuto)}};

// ===== En savoir plus : toutes les explications, rangées par onglet (bouton dans le bandeau) =====
const AIDE=[
 ['gen','Règles du jeu',()=>`<p>Chaque semaine, deux actions gratuites (les suivantes coûtent de plus en plus cher), puis la presse, les adversaires et les événements. Votre score se calcule catégorie par catégorie et région par région : socle électoral, programme comparé aux attentes, dynamique (qui retombe chaque semaine), image, notoriété, présence sur le terrain.</p><p>Primaire en juin si vous êtes dans un parti. 500 parrainages d’au moins 30 départements avant le vendredi ${fmtD(new Date(START[0],START[1],START[2]+7*DEADLINE+4))}. Plafond légal de dépenses de 16,851 M€ ; au-dessus de 5 % au premier tour, l’État rembourse jusqu’à 47,5 % de ce plafond, sinon 4,75 %. Six ministères à promettre. Les petits partis peuvent sceller jusqu’à deux unions avec un voisin (une pour un mouvement). Le niveau de jeu règle la vigueur des adversaires, indépendamment du camp.</p><p>Partis, personnes, médias et entreprises sont fictifs ; les chiffres présentés comme réels sont sourcés, ceux calculés par le jeu sont signalés.</p>`],
 ['sond','Accueil : sondage, journal et carte',()=>`<p>Le sondage reste affiché à gauche quel que soit l’onglet. Au centre, le journal de campagne et, dessous, le détail de ce que vous touchez sur la carte (région, département ou grande ville : population, chômage, parrainages, candidats en tête, électorat, personnalités) ; à droite, la carte. La carte passe des régions aux départements d’un bouton ; trois vues : qui mène, votre score, vos parrainages (plus la couleur est forte, plus vous en avez). Les points sont les grandes villes, à la couleur du parti de leur maire. Les barres sont la modélisation du jeu ; la moyenne des quatre instituts fictifs est affichée dessous. Un écart de deux ou trois points entre instituts est normal : regardez la tendance.</p><p>Touchez une région sur la carte pour y cibler meetings et tournées : la région ciblée s’affiche sous la carte.</p>`],
 ['qg','Agenda',()=>`<p>Touchez une semaine dans la barre du bas pour ouvrir son agenda : celle en cours pour agir, une semaine passée pour revoir ce qui a été fait, une semaine à venir pour voir ce qui est réservé.</p><p>2 actions gratuites par semaine, puis un surcoût croissant. Glissez une action sur un jour, ou touchez un jour puis une action. Certaines actions se réservent à l’avance (grandes salles, livre-programme). Pendant les trêves, les médias portent moins.</p><p>Pastille de chaque action : qui agit (vous, l’équipe, le parti). Une action d’équipe peut échouer selon la compétence et la loyauté du lieutenant.</p>`],
 ['profil','Profil',()=>`<p>Leviers : contribution de chaque élément à votre attractivité, par rapport à un candidat moyen (échelle ×10). Image et dynamique reviennent peu à peu vers leur niveau de départ.</p>`],
 ['elec','Électorat',()=>`<p>Onze catégories tirées du recensement 2023 de l’Insee, pondérées par leur poids et leur participation. Barre : votre score ; trait : le candidat en tête. Les thèmes clés de chaque catégorie sont colorés selon votre position : en phase, à mi-chemin, en décalage, sans position.</p>`],
 ['prog','Programme',()=>`<p>Votre programme tient en cinq grands dossiers. Dans chacun, choisissez une mesure phare dans le menu, puis réglez-la au curseur : c’est votre promesse (une action). Chaque catégorie d’électeurs préfère un cran : une promesse qui rapproche le pays de ce cran la séduit, une promesse qui l’en éloigne la fait fuir. Votre parti a aussi sa ligne : s’en écarter fâche les militants.</p><p>Changer ou retirer une promesse coûte cher en image (d’autant plus que la campagne avance et que l’écart est grand) et ouvre une fenêtre « girouette » de trois semaines.</p><p>Chiffres : le coût de chaque cran est un calcul à partir des chiffrages sourcés des mesures quand ils existent, sinon une estimation du jeu, toujours indiquée. Croissance, chômage, prix et climat sont des estimations du jeu.</p>`],
 ['lois','Lois',()=>`<p>Chaque grand dossier compte trois projets de loi, chacun de trois mesures au moins. Le losange marque le cran en vigueur ; un tiret, une mesure qui n’existe pas aujourd’hui. Pour rédiger un texte, réglez chaque mesure au curseur (ou laissez-la inchangée), puis choisissez le rédacteur. Présenter puis déposer : chaque étape est une action.</p><p>Un texte qui trahit votre promesse coûte de l’image au dépôt ; une loi adoptée qui la tient vous en rapporte. Adoptée, une loi change les crans en vigueur et les indicateurs du pays (étiquetés « fiction »).</p><p>Le texte passe à l’Assemblée nationale puis au Sénat. Chaque groupe vote selon la distance entre le texte et sa ligne ; vos parlementaires suivent votre consigne selon leur loyauté. Les adversaires déposent aussi des textes : votre consigne doit respecter vos promesses.</p>`],
 ['pays','Le pays',()=>`<p>${esc(FP.meta.titre)}, au ${new Date(FP.meta.date_de_reference).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'})}. Chiffres réels et sourcés ; ce qui est calculé par le jeu est signalé. La partie commence en avril 2026, mais la fiche reste celle de décembre 2026.</p><p>« Avec vous » : prévision 2027 corrigée de l’écart de déficit de votre programme (calcul). Le lien entre un atout et les mesures est un réglage du jeu. Entreprises et patrons sont fictifs, les chiffres de secteur réels ; une entreprise ne peut pas financer une campagne (code électoral, art. L52-8).</p>`],
 ['monde','Le monde',()=>`<p>Pays réels, dirigeants fictifs. L’accueil dépend de votre programme. L’action « Voyage à l’étranger » permet de rencontrer un dirigeant et fait monter votre stature.</p>`],
 ['medias','Médias',()=>`<p>Règles réelles de l’Arcom pour 2027 : équité du 4 janvier au 15 mars, équité renforcée jusqu’au 4 avril, égalité ensuite. Les médias, les minutes et les lignes éditoriales sont fictifs. Avant la période électorale, les médias vous laissent la moitié de la place qu’ils donnent aux autres ; ensuite ils s’y tiennent : en retard, on vous invite plus volontiers ; en avance, on vous refuse.</p><p>Jauge : votre part du temps de parole depuis le début de la période ; trait : la part que le régime vous réserve. Débats télévisés : face au candidat juste devant vous (le favori au grand débat), deux ou trois thèmes ; attaquer bat rassembler, expliquer bat attaquer, rassembler bat expliquer.</p>`],
 ['pv','Le pouvoir',()=>`<p>Compositions fictives : 577 députés et 348 sénateurs ; une motion de censure doit réunir 289 députés. Le bilan du président sortant pèse sur le candidat de sa majorité.</p>`],
 ['team','Équipe',()=>`<p>Un lieutenant dans sa spécialité compte un point de compétence de plus. Bien plus ambitieux que loyal, il peut trahir ; deux rivaux en poste finissent par s’écharper. Recruter coûte une action et des frais d’arrivée ; les talents ne rejoignent que les candidats assez hauts.</p>`],
 ['parti','Le parti',()=>`<p>Noms, mandats et répartition par département inventés pour le jeu. Les élus peu loyaux peuvent rejoindre un adversaire ou critiquer la campagne ; l’unité du parti tire leur loyauté. Un secrétariat loyal stabilise l’unité ; un trésorier influent fait mieux rapporter la boutique. Chaque action sur une personne compte comme une action.</p>`],
 ['argent','Argent',()=>`<p>Deux caisses : celle du parti (aide publique, cotisations, charges) et celle de la campagne (dons, frais, plafond légal). Les voix, parlementaires et la parité de votre parti sont fictifs ; les règles et les taux sont réels et sourcés. Au-delà du plafond, le compte est rejeté et rien n’est remboursé.</p>`],
 ['adv','Adversaires',()=>`<p>Courbe : trait épais = vous ; zone colorée = écart entre instituts ; pointillés = score de la 2<sup>e</sup> place, à dépasser pour se qualifier ; points en bas = faits marquants.</p>`]];
function aideModal(){const cur=s.phase==='play'?s.tab:'gen',L=AIDE.slice().sort((a,b)=>(b[0]===cur)-(a[0]===cur));
 return `<p class="kick">En savoir plus</p><h3>Comment ça marche</h3>${L.map(([id,t,b])=>`<details class="aide"${id===cur?' open':''}><summary>${t}</summary>${b()}</details>`).join('')}<div class="row2"><button class="btn alt" data-close>Fermer</button></div>`}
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
 if(id==='electorat'){const S=EL.sources,cat=id=>EL.categories.find(c=>c.id===id);return {t:'D’où viennent les onze catégories',b:`<p>Les poids viennent du recensement 2023 de l’Insee (personnes de 18 ans ou plus, ${f1(ELC.n/1e6)} millions, étrangers compris : c’est une approximation du corps électoral). La participation part des 77 % de votants au 1<sup>er</sup> tour de 2022 et suit l’abstention systématique de chaque groupe mesurée par l’Insee. Chiffres dérivés : statut « Calcul ».</p>
 <div class="eut"><table class="eu"><thead><tr><th>Catégorie</th><th>Poids</th><th>Participation</th></tr></thead><tbody>${SEGS.map(g=>`<tr><th scope="row" style="text-align:left;font-weight:400"><b>${g.l}</b><br><small>${esc(cat(g.id).methode)}</small></th><td style="white-space:nowrap">${f1(g.w*100)} %</td><td style="white-space:nowrap">${Math.round(g.t*100)} %</td></tr>`).join('')}</tbody></table></div>
 <p class="sub">Mayotte n’a pas encore de résultats détaillés au recensement 2023 : elle n’entre pas dans la composition de l’outre-mer. Le rattachement de chaque catégorie aux grandes familles du jeu (pour les effets des mesures et des événements) est un réglage du jeu.</p>
 <p class="sub">Sources : Insee, ${srcMini(S.rp2023)} recensement 2023 · ${srcMini(S.fonction_publique)} emploi public · ${srcMini(S.chefs_entreprise)} chefs d’entreprise · ${srcMini(S.participation)} participation 2022.</p>`}}
 if(id==='sta'){const m=monde(),e=staB('ret')/STA_SEG.ret;return {t:`Stature internationale : ${Math.round(m.sta)} / 100`,b:`<p>Chiffre du jeu (fiction). Votre stature monte quand vous voyagez à l’étranger et quand vous réagissez à un événement international en cohérence avec votre programme. Elle baisse quand vous contredisez votre programme ou boycottez une visite, et revient doucement vers ${STA_0}.</p><p>Au-dessus de 50, elle vous apporte un petit bonus dans toutes les catégories, surtout chez les retraités et les cadres ; en dessous, un petit malus. Effet actuel : ${e>.004?"léger bonus":e<-.004?"léger malus":"neutre"}.</p>`}}
 if(id==='ten'){const m=monde();return {t:`Tension internationale : ${Math.round(m.ten)} / 100`,b:`<p>Chiffre du jeu (fiction). Elle monte avec les crises et les dépêches inquiétantes, baisse avec les désescalades, et revient vers ${TEN_0}.</p><p>Au-delà de 60, la défense et l’Europe deviennent plus importantes pour les électeurs : vos positions sur ces mesures pèsent davantage.${m.ten>60?' C’est le cas en ce moment.':''}</p>`}}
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

function actBtn(x){const w=why(x),cost=x.pcost!=null&&x.pcost?`${eur(x.pcost)} du parti`:x.cost?eur(x.cost):'Gratuit',lab=x.id==='meet'||x.id==='pap'?`${x.t} · ${RG(s.sel).l}`:x.t;
 return `<button class="act" data-act="${x.id}"${w?' disabled':''}><b>${esc(lab)}</b><span>${w?esc(w):x.d}</span><em>${(x.ap??1)?'':'Sans action · '}${cost}${x.en?` · énergie −${x.en}`:''}${x.role||SLOT_OF[x.id]==='eq'&&{spot:1,fonds:1,maires:1}[x.id]?` · risque d’échec ${Math.round(teamFail(x.role||{spot:'pp',fonds:'tre',maires:'elus'}[x.id])*100)} %`:''}</em></button>`}
// ===== Nouvel écran (lot G) : tableau de bord fixe, agenda à glisser, calendrier, bouton Avancer =====
const ACAT=[
 {l:'Terrain',ic:'🚶',ids:['meet','visit','marche','pap','apart','maires','maire','fede','affi','voyage']},
 {l:'Médias',ic:'📺',ids:['tv','itw','live','tribune','confp','spot','attack','veille','prep']},
 {l:'Parti et élus',ic:'🏛️',ids:['conv','adh','univ','consult','form','manif','petition','qag','ppl','distance']},
 {l:'Programme',ic:'📜',ids:['measure','livre']},
 {l:'Argent',ic:'💶',ids:['fonds','pret','apport','pretp','vente']},
 {l:'Alliances',ic:'🤝',ids:['union','rally']},
 {l:'Équipe et repos',ic:'👥',ids:['recruit','rest']}];
const AIC={pretp:'🏦',vente:'🛍️',fede:'🗳️',conv:'🎉',meet:'🎤',visit:'🤝',tv:'📺',measure:'📜',itw:'🎙️',spot:'📱',fonds:'💶',pret:'🏦',maires:'✍️',recruit:'👤',attack:'⚔️',voyage:'✈️',maire:'🏙️',rally:'🏳️',union:'🔗',prep:'🗂️',veille:'🛡️',adh:'🪪',pap:'🚪',affi:'🪧',univ:'🎓',consult:'📋',ppl:'⚖️',manif:'📣',form:'📚',qag:'❓',distance:'↔️',apport:'💰',rest:'😴',marche:'🧺',tribune:'🖋️',live:'🔴',confp:'🎤',livre:'📕',petition:'📝',apart:'🏠'};
const ASH={pretp:'Emprunt du parti',vente:'Boutique et gala',fede:'Fédérations',conv:'Convention fondatrice',meet:'Meeting',visit:'Déplacement',tv:'Plateau télé',measure:'Mesures',itw:'Interview',spot:'Numérique',fonds:'Levée de fonds',pret:'Prêt bancaire',maires:'Tournée des maires',recruit:'Recruter',attack:'Attaquer',voyage:'Voyage',maire:'Rallier un maire',rally:'Ralliement',union:'Union',prep:'Fiches',veille:'Riposte',adh:'Adhésions',pap:'Porte-à-porte',affi:'Affichage',univ:'Convention thématique',consult:'Consultation',ppl:'Proposition de loi',manif:'Manifestation',form:'Formation',qag:'Questions au gouvernement',distance:'Distances',apport:'Apport du parti',rest:'Repos',marche:'Marché, usine',tribune:'Tribune',live:'Live',confp:'Conférence de presse',livre:'Livre-programme',petition:'Pétition',apart:'Réunions d’appartement'};
const SLS={me:'Vous',eq:'Équipe',pa:'Parti'};
const JOURS=['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'];
function tileA(x){const w=why(x),sl=(x.ap??1)?slotsOf(x)[0]:null,C=actCost(x,parDef(x)),cost=(x.par?'dès ':'')+(C.pcost?eur(x.par?Math.min(...x.par.flatMap(P=>P.o.map((o,i)=>actCost(x,{...parDef(x),[P.id]:i}).pcost))):C.pcost)+' parti':C.cost?eur(x.par?Math.min(...x.par.flatMap(P=>P.o.map((o,i)=>actCost(x,{...parDef(x),[P.id]:i}).cost))):C.cost):'0 €'),
 risk=x.role||SLOT_OF[x.id]==='eq'&&{spot:1,fonds:1,maires:1}[x.id]?Math.round(teamFail(x.role||{spot:'pp',fonds:'tre',maires:'elus'}[x.id])*100):0,
 tip=(w||x.d)+(risk?' Risque d’échec '+risk+' %.':'');
 return `<button class="tl" draggable="${w?'false':'true'}" title="${esc(tip)}" aria-label="${esc(x.t)}. ${esc(tip)} ${esc(cost)}${x.en?', énergie −'+x.en:''}." data-act="${x.id}"${w?' disabled':''}><span class="ic" aria-hidden="true">${AIC[x.id]||'•'}</span><b>${esc(ASH[x.id]||x.t)}</b><em>${cost}${C.en?` · ⚡${C.en}`:''}${C.del?` · 📅 ${C.del} sem.`:''}</em>${sl?`<i class="sb ${sl}">${SLS[sl]}</i>`:''}${x.par?'<i class="st" aria-hidden="true">⚙️</i>':''}</button>`}
function weekH(){const w0=wkDate(s.week),L=(s.agenda||[]).filter(x=>x.w===s.week);
 return `<div class="wk">${JOURS.map((j,i)=>{const dt=new Date(w0.getFullYear(),w0.getMonth(),w0.getDate()+i),A=L.filter(x=>x.d===i),sel=s.pday===i;
  return `<button class="day${sel?' sel':''}${A.length?' full':''}" data-day="${i}" aria-pressed="${sel}" aria-label="${j} ${dt.getDate()}${A.length?' : '+A.map(x=>(ACTS.find(a=>a.id===x.id)||{}).t).join(', '):' : libre'}"><span>${j} ${dt.getDate()}</span><span class="dq" aria-hidden="true">${A.map(x=>(AIC[x.id]||'•')+(x.bk?'📅':'')).join('')}</span></button>`}).join('')}</div>${(s.plan||[]).length?`<p class="sub">📅 Réservé : ${s.plan.slice().sort((a,b)=>a.w-b.w).map(b=>`${esc(ASH[b.id]||b.id)} (semaine du ${wk(b.w)})`).join(' · ')}</p>`:''}`}
// onglet Sondage (écran de base) : intentions de vote, carte, région ciblée sous la carte
function pollCard(){const P=s.P,cs=actives(),rows=cs.map(k=>({k,v:P.nat[k.id]})).sort((a,b)=>b.v-a.v),max=rows[0].v*1.04,hl=tutoHl();
 const real=rows.filter(r=>r.k.id!=='div'),qual=real.slice(0,2).some(r=>r.k.me),second=real[1]?real[1].v:0;
 const primBox=inPrim()?`<div class="prim"><div class="primh"><b>Primaire · ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))}</b><button class="whyb" data-why="prim">?</button></div><div class="duelbar"><i style="width:${s.prim.me.toFixed(0)}%;background:${s.me.col}"></i></div><div class="primh"><span>Vous ${Math.round(s.prim.me)} %</span><span>${esc(s.prim.rival)} ${Math.round(100-s.prim.me)} %</span></div></div>`:'';
 return `<section class="card d-poll a-poll${hl==='poll'?' hl':''}"><div class="cardh"><h2 class="h3">Sondage · 1<sup>er</sup> tour</h2><button class="whyb" data-why="sondage" aria-label="Pourquoi ce score ?">?</button></div>
 <div class="poll">${rows.map(r=>rowH(r.k,r.v,max,r.v-(s.prev.nat[r.k.id]??r.v),true)).join('')}</div>
 <p class="sub tight">${qual?'✅ Qualifié·e pour le second tour':`🎯 2<sup>e</sup> place à ${f1(second)} % : il vous manque ${f1(second-P.nat.me)} pts`}</p>${sondLine()}${primBox}</section>`}
// journal de campagne (au centre de l'accueil)
function journalH(){const by={};s.log.forEach(e=>(by[e.w]=by[e.w]||[]).push(e.t));const ws=Object.keys(by).sort((a,b)=>b-a);
 return `<section class="card jrn"><h2 class="h3">📰 Journal de campagne</h2><div class="jrnw"><div class="jrnl">${ws.map(w=>`<h3 class="jw">${+w===s.week?'Cette semaine':'Semaine '+(+w+1)+' · '+wk(+w)}</h3><ul class="logl">${by[w].map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`).join('')||'<p class="sub">Rien pour l’instant.</p>'}</div></div></section>`}
// accueil : journal et détail de la carte au centre, carte à droite
function vSond(){const P=s.P,hl=tutoHl();
 return `${tutoH()}<div class="home">${journalH()}
 <section class="card d-map a-map open${hl==='map'?' hl':''}"><div class="cardh"><h2 class="h3">Carte</h2><div class="seg2"><button data-ms="reg" aria-pressed="${(s.mapScale||'reg')==='reg'}">Régions</button><button data-ms="dep" aria-pressed="${s.mapScale==='dep'}">Départements</button></div></div>
 <div class="seg2 mmodes">${[['lead','Qui mène'],['me','Votre score'],['parr','Parrainages']].map(([k,l])=>`<button data-mm="${k}" aria-pressed="${s.mapMode===k}">${l}</button>`).join('')}</div>
 <div class="mapw1">${mapH(s.mapMode,P.reg,s.mapScale||'reg')}</div><p class="sub mapl">● Grandes villes, à la couleur du parti du maire.${s.mapMode==='parr'?' Plus la couleur est forte, plus vous avez de parrainages'+(s.mapScale==='dep'?' (50 au plus comptent par département).':' dans la région.'):''}${s.mapScale==='dep'?' Contours des départements approximatifs, dessinés pour le jeu.':''}</p></section>${zoomH(P.reg)}${zoomPersH()}
 </div>`}
// tableau de bord fixe : les pastilles
function dashH(){const hl=tutoHl(),V=parrV();
 return `<div class="dash">
 <div class="chips d-chips${hl==='chips'?' hl':''}">${chip('💶 Trésorerie',eur(s.st.cash),s.st.cash<.3?'warn':'','cash',spark('cash',s.st.cash))}${chip('📣 Notoriété',Math.round(s.me.not),'','not')}${chip('⭐ Image',Math.round(s.me.img),s.me.img<35?'warn':'','image',spark('img',s.me.img))}${chip('⚡ Énergie',Math.round(s.energy),s.energy<35?'warn':'','energie')}${chip('✍️ Parrainages',s.week>DEADLINE?'Validés':`${V.valid} / 500`,s.week<=DEADLINE&&!parrOK()&&DEADLINE-s.week<=3?'warn':'','parr',s.week<=DEADLINE?spark('parr',s.st.parr):'')}${chip(s.me.party==='mov'?'🏛️ Mouvement':'🏛️ Parti',sante()+' / 100',sante()<40?'warn':'','parti')}${chip('🧾 Dépenses',`${eur(s.st.spent)} / ${f1(CEIL1)}`,'','dep')}${s.st.debt?chip('🏦 Dette',eur(s.st.debt),'','dette'):''}${chip('🙋 Militants',Math.round(s.st.mil*1000).toLocaleString('fr-FR'),'','mil')}</div>
 </div>`}
function calH(){const marks={[DEADLINE]:['✍️','Clôture des parrainages'],[OFFICIAL]:['📢','Campagne officielle'],[W_DEBAT]:['🎙️','Grand débat'],12:['🎆','14 Juillet'],17:['🏕️','Universités d’été'],19:['🎒','Rentrée'],24:['💶','Budget 2027'],30:['🎤','Investitures'],[W_VOEUX]:['🥂','Vœux'],[PARR_OPEN]:['✍️','Ouverture de la course aux parrainages'],[TURNS-1]:['🗳️','1er tour, dimanche 18 avril'],[TURNS+1]:['🏛️','2nd tour, dimanche 2 mai']};
 for(const id in (s.lois||{})){const L=s.lois[id];if(L.st==='red'&&!marks[L.w1])marks[L.w1]=['📜','Projet de loi rédigé'];if(L.st==='dep'&&!marks[L.wv])marks[L.wv]=['⚖️','Vote de votre projet de loi']}
 for(const w in TVD_W)if(!marks[w])marks[w]=['🎙️',TVD_W[w]];
 if(s.prim)marks[PRIM_END]=['🗳️','Vote de la primaire'];TREVE.forEach(w=>{if(!marks[w])marks[w]=ETE.includes(w)?['☀️','Trêve estivale']:['🎄','Trêve des confiseurs']});
 const cells=[];for(let w=0;w<=TURNS+1;w++){if(w===TURNS)continue;const d=wkDate(w),m=marks[w],n=(s.agenda||[]).filter(x=>x.w===w).length,cl=(w<s.week?'past':w===s.week?'now':'')+(s.tab==='qg'&&(s.agw??s.week)===w?' open':'');
  cells.push(`<li class="${cl}"${w===s.week?' aria-current="step"':''}><button data-calw="${w}" title="Agenda · ${w<TURNS?`semaine ${w+1}, du ${fmtD(d)}`:'2nd tour'}${m?' · '+esc(m[1]):''}"><span class="cd1">${w<TURNS?'S'+(w+1):'2nd tour'}</span><span class="cm" aria-hidden="true">${m?m[0]:n?'•'.repeat(Math.min(n,3)):''}</span>${m?`<span class="sr">${esc(m[1])}</span>`:''}</button></li>`)}
 return `<nav class="cal" aria-label="Calendrier de la campagne, semaine par semaine"><ol>${cells.join('')}</ol></nav>`}
function vQG(){const aw=s.agw??s.week;if(aw!==s.week)return agOther(aw);const acts=visibleActs(),hl=tutoHl(),used=new Set(ACAT.flatMap(c=>c.ids)),other=acts.filter(x=>!used.has(x.id));
 const cats=ACAT.map(c=>({l:c.l,ic:c.ic,L:acts.filter(x=>c.ids.includes(x.id))})).concat(other.length?[{l:'Autres',ic:'•',L:other}]:[]).filter(c=>c.L.length);
 return `${tutoH()}<section class="card a-acts${hl==='acts'?' hl':''}"><div class="cardh"><h2 class="h2">Agenda · semaine ${s.week+1}</h2><button class="btn sm alt" data-tab="sond">Fermer l’agenda</button></div><div class="cardh"><span class="sub">du ${wk(s.week)}</span><span class="slots">${[0,1].map(i=>`<span class="slc${i<s.ap?' on':''}">${i<s.ap?'Gratuite':'Jouée'}</span>`).join('')}${s.ap>0?'':`<span class="slc on xtra">Suivante : +${eur(surch())}</span>`}</span></div>
 <p class="sub">${TREVE.includes(s.week)?(ETE.includes(s.week)?' ☀️':' 🎄')+' Trêve : médias moins efficaces.':''}${s.week>=OFFICIAL?' 📢 Campagne officielle : temps de parole égal.':''}</p>
 ${weekH()}
 ${cats.map(c=>`<div class="acat"><h3><span aria-hidden="true">${c.ic}</span> ${c.l}</h3><div class="tls">${c.L.map(tileA).join('')}</div></div>`).join('')}</section>
 <p class="debat"><b>Au cœur du débat :</b> ${topThemes(3).map(t=>esc(MTH_L[t]||t)).join(' · ')||'aucun thème ne domine encore'} <button class="whyb" data-why="debat" aria-label="Pourquoi ces thèmes ?">?</button></p>
 <p class="sub">${s.sel&&RG(s.sel)?`📍 Région ciblée : <b>${esc(RG(s.sel).l)}</b>. `:''}<button class="lnk" data-tab="sond">${s.sel?'Changer':'Choisir une région'} sur la carte (accueil)</button></p>`}
// semaine passée ou à venir : ce qui a été fait, ce qui est réservé
function agOther(w){const past=w<s.week,A=(s.agenda||[]).filter(x=>x.w===w),B=(s.plan||[]).filter(x=>x.w===w),L=s.log.filter(e=>e.w===w);
 return `<section class="card"><div class="cardh"><h2 class="h2">${w<TURNS?'Semaine '+(w+1):'Second tour'} · ${wk(w)}</h2><button class="btn sm alt" data-tab="sond">Fermer l’agenda</button></div>
 ${past?`<h3 class="h3">Actions menées</h3>${A.length?`<ul class="logl">${A.map(a=>`<li>${AIC[a.id]||'•'} ${esc((ACTS.find(y=>y.id===a.id)||{}).t||a.id)} · ${JOURS[a.d]||''}</li>`).join('')}</ul>`:'<p class="sub">Aucune action cette semaine-là.</p>'}${L.length?`<h3 class="h3">Ce qui s’est passé</h3><ul class="logl">${L.map(e=>`<li>${esc(e.t)}</li>`).join('')}</ul>`:''}`
 :`<p>Les actions se décident la semaine même. Les grands meetings, l’affichage national et le livre-programme se réservent à l’avance depuis l’agenda de la semaine en cours.</p>${B.length?`<h3 class="h3">Déjà réservé</h3><ul class="logl">${B.map(b=>`<li>📅 ${esc(ASH[b.id]||b.id)}</li>`).join('')}</ul>`:'<p class="sub">Rien de réservé pour cette semaine.</p>'}`}
 <p><button class="btn sm" data-calw="${s.week}">Agenda de la semaine en cours</button></p></section>`}
// ===== Profil du candidat : qui vous êtes, vos chiffres, pourquoi vous montez ou baissez =====
const levH=()=>levers().map(x=>{const w=clamp(Math.abs(x.v)/.6*50,0,50);return `<div class="lev"><span><b>${x.l}</b><br><small>${x.h}</small></span><div class="lbar"><i class="${x.v<0?'neg':''}" style="width:${w.toFixed(1)}%;${x.v<0?`right:50%`:`left:50%`}"></i><em></em></div><b class="lv ${x.v>.005?'up':x.v<-.005?'dn':''}">${sg(x.v*10)}</b></div>`}).join('');
function vProfil(){const me=s.me,pr=PROFILES.find(p=>p.id===s.setup.prof),nat=s.P.nat.me,d=nat-(s.prev.nat.me??nat),rk=Object.entries(s.P.nat).filter(([k])=>k!=='div').sort((a,b)=>b[1]-a[1]).findIndex(([k])=>k==='me')+1;
 const st=(l,v,sub)=>`<div class="pst"><span>${l}</span><b>${v}</b>${sub?`<small>${sub}</small>`:''}</div>`;
 const sta=s.monde?Math.round(s.monde.sta):null;
 return `<div class="cols"><section class="card"><div class="pfh">${av(me.name,me.col,96)}<div><h2 class="h2">${esc(me.name)}</h2><p><i class="pdot" style="background:${me.col}"></i>${esc(pName(me.party))}${pr?` · ${esc(pr.name)}`:''}</p>${pr?`<p class="sub">${esc(pr.d)}</p>`:''}${me.home&&RG(me.home)?`<p class="sub">Fief : ${esc(RG(me.home).l)}</p>`:''}</div></div>
 <div class="psts">${st('Intentions de vote',f1(nat)+' %',`${rk}<sup>e</sup> · ${Math.abs(d)<.05?'stable':sg(d)}`)}${st('Image',Math.round(me.img),'popularité')}${st('Notoriété',Math.round(me.not))}${st('Dynamique',sg(me.elan))}${st('Énergie',Math.round(s.energy))}${sta!=null?st('Stature',sta,'à l’international'):''}${st('Abonnés',aboTxt(aboOf('me')))}${st('Crédibilité',Math.round(s.prog.credibilite),'du programme')}</div></section>
 <section class="card"><h2 class="h2">Pourquoi vous montez ou baissez</h2><div class="levs">${levH()}</div></section></div>`}
// ===== Électorat (lot I, version visuelle) : une carte par catégorie, répartition de tous les candidats =====
const SEG_IC={etu:'🎓',ouv:'🏭',emp:'🧾',pi:'🧰',cs:'💼',fp:'🏛️',ac:'🥖',ce:'🏢',ag:'🚜',ch:'🔎',re:'🧓'};
function vElec(){const P=s.P,cs=actives().slice().sort((a,b)=>(P.nat[b.id]||0)-(P.nat[a.id]||0));
 const card=g=>{const v=P.seg.me[g.id],d=v-(s.prev.seg.me?.[g.id]??v),ord=cs.slice().sort((a,b)=>P.seg[b.id][g.id]-P.seg[a.id][g.id]),rk=ord.filter(k=>k.id!=='div').findIndex(k=>k.me)+1,ld=ord.find(k=>k.id!=='div');
  const bar=cs.map(k=>{const x=P.seg[k.id][g.id];return x<.3?'':`<i class="${k.me?'me':''}" style="width:${x.toFixed(2)}%;background:${k.col}" title="${esc(k.name)} ${f1(x)} %"></i>`}).join('');
  return `<div class="ecard${rk===1?' lead':''}"><div class="eh"><span class="eic" aria-hidden="true">${SEG_IC[g.id]||'•'}</span><b>${g.l}</b><small>${Math.round(g.w*100)} % des électeurs</small></div>
  <div class="ev"><b>${f1(v)} %</b><span class="${d>.05?'up':d<-.05?'dn':''}">${d>.05?'▲':d<-.05?'▼':'='} ${Math.abs(d)<.05?'':f1(Math.abs(d))}</span><span class="erk">${rk===1?'🥇 en tête':`${rk}<sup>e</sup> · ${esc(ld.name.split(' ').slice(-1)[0])} ${f1(P.seg[ld.id][g.id])} %`}</span></div>
  <div class="estk" role="img" aria-label="${esc(g.l)} : vous ${f1(v)} %">${bar}</div></div>`};
 const by=SEGS.slice().sort((a,b)=>P.seg.me[b.id]-P.seg.me[a.id]),top=by.slice(0,3),low=by.slice(-3).reverse();
 const pill=g=>`<span class="epill">${SEG_IC[g.id]||''} ${g.l} <b>${f1(P.seg.me[g.id])} %</b></span>`;
 return `<section class="card"><div class="cardh"><h2 class="h2">Votre électorat</h2><button class="whyb" data-why="electorat" aria-label="D’où viennent ces catégories ?">?</button></div>
 <div class="esum"><div><small>💪 Vos points forts</small>${top.map(pill).join('')}</div><div><small>🎯 À conquérir</small>${low.map(pill).join('')}</div></div>
 <div class="eleg">${cs.filter(k=>k.id!=='div').map(k=>`<span><i style="background:${k.col}"></i>${esc(k.me?'Vous':k.name.split(' ').slice(-1)[0])}</span>`).join('')}</div>
 <div class="egrid">${SEGS.slice().sort((a,b)=>b.w-a.w).map(card).join('')}</div></section>`}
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
 <h4>Qui est séduit, qui est refroidi</h4>${opinionH(prog)}
 ${brief?'':`<details class="chfi"><summary>Le détail des trois instituts</summary><ul class="insts">${notes}</ul></details>`}
 ${inv?'':''}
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
 else if(T.t==='Dette publique'){const dv=I[2].valeur+(ch.def-DEF_BASE());big=`${pct1(I[1])} du PIB <small>mi-2026</small>`;extra=miniBars([{l:'fin 2025',v:I[0].valeur},{l:'mi-2026',v:I[1].valeur},{l:'2027 prév.',v:I[2].valeur},{l:'avec vous',v:dv,me:1}],' %')+''}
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
const dFr=d=>new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
const nFr=x=>x?`${x.valeur.toLocaleString('fr-FR',{minimumFractionDigits:1,maximumFractionDigits:1})}${x.provisoire?'<sup title="provisoire">p</sup>':''}`:'–';
function vMonde(){const m=monde(),E=EUROPE,M=E.meta,S=M.sources;
 const cards=PARTENAIRES.map(p=>{const v=accueil(p),cd=(m.vu[p.id]||0)>s.week;
  const L=Object.keys(p.att).filter(id=>s.prog.pos[id]&&MIDX[id]).map(id=>{const x=p.att[id]*posV(s.prog.pos[id]);return `<li class="${x>0?'up':'dn'}">${x>0?'Apprécie':'Regrette'} ${s.prog.pos[id]==='contre'?'votre opposition à':'votre soutien à'} « ${esc(MIDX[id].titre)} »</li>`});
  return `<div class="ptn"><div class="pth">${av(p.chef,'#6b7280',44)}<div><b>${esc(p.pays)}</b><span class="sub">${esc(p.chef)}, ${esc(p.titre)}</span></div></div><p class="pta ${v>=1?'up':v<0?'dn':''}">Accueil de votre programme : <b>${v>=1?'chaleureux':v<0?'froid':'neutre'}</b></p>${L.length?`<ul class="ptl">${L.join('')}</ul>`:'<p class="sub">Aucune de vos positions ne le concerne directement.</p>'}${cd?`<p class="sub">Vous a reçu récemment : nouvelle visite possible la semaine du ${wk(m.vu[p.id])}.</p>`:''}</div>`}).join('');
 const dep=m.dep.length?`<ul class="pvlog">${m.dep.map(d=>`<li><span class="fic">fiction</span> <i>Semaine du ${wk(d.w)}</i> · ${esc(d.t)}</li>`).join('')}</ul>`:'<p class="sub">Aucune dépêche pour l’instant.</p>';
 const rows=E.pays.map(p=>`<tr${p.geo==='FR'?' class="fr"':''}><th scope="row">${esc(p.nom)}</th><td${p.deficit_2025&&p.deficit_2025.valeur<-3?' class="dn"':''}>${nFr(p.deficit_2025)}</td><td${p.dette_2025&&p.dette_2025.valeur>60?' class="dn"':''}>${nFr(p.dette_2025)}</td><td>${nFr(p.croissance_2025)}</td></tr>`).join('');
 return `<section class="card"><h2 class="h2">Le monde et l’Europe</h2>
 <p class="note">Pays réels, dirigeants étrangers fictifs. Vos positions sur l’Europe, la défense et l’énergie comptent : chaque crise vous oblige à réagir, et une réaction contraire à votre programme sera relevée par vos adversaires.</p>
 <div class="chips">${chip('Stature internationale',Math.round(m.sta)+' / 100',m.sta<40?'warn':'','sta')}${chip('Tension internationale',Math.round(m.ten)+' / 100',m.ten>60?'warn':'','ten')}</div>
 <h3 class="h3">Les dirigeants étrangers</h3><div class="ptns">${cards}</div>
 
 <h3 class="h3">Dépêches internationales</h3>${dep}
 </section>
 <section class="card"><h2 class="h2">${esc(M.titre)} : chiffres 2025</h2>
 <div class="eut"><table class="eu"><caption class="sub">${esc(M.unites.deficit)}, ${esc(M.unites.dette)}, croissance en ${esc(M.unites.croissance)}.</caption>
 <thead><tr><th scope="col">Pays</th><th scope="col">Solde public</th><th scope="col">Dette</th><th scope="col">Croissance</th></tr></thead><tbody>${rows}</tbody></table></div>
 <p class="sub">${esc(M.regles.texte)} ${srcMini(M.regles.source)}. En rouge : au-delà de ces valeurs. <sup>p</sup> = valeur provisoire.</p>
 <p class="sub">Solde et dette : notification du ${dFr(M.maj_deficit_dette)} ${srcMini(S.deficit_dette)} ; croissance : mise à jour du ${dFr(M.maj_croissance)} ${srcMini(S.croissance)}. La fiche pays retient une dette de 115,6 % (Insee, mars 2026) ; Eurostat l’a révisée à 115,7 % en octobre 2026.</p>
 <p class="note">Les sommets européens, le budget de l’Union et les relations avec chaque pays prendront le relais après l’élection, avec la phase de gouvernement.</p>
 </section>`}
function vPv(){const P=s.pv,maj=majC(),me=s.me.party===PRES.party,pp=PARTIES.find(p=>p.id===PRES.party);
 const ten=P.ten>=2?'Forte':P.ten>=1?'Moyenne':'Faible';
 const poids=maj?`<p class="note">Son bilan pèse sur ${me?'vous':esc(maj.name)} (${esc(pName(PRES.party))}) à <b>${Math.round((1-P.dist)*100)} %</b>${me?' : une bonne cote vous porte, une mauvaise vous freine. L’action « Prendre vos distances » réduit ce poids.':'.'}</p>`:`<p class="note">${esc(pName(PRES.party))} n’a plus de candidat : le bilan du président ne pèse sur personne.</p>`;
 return `<section class="card"><h2 class="h2">Le pouvoir en place</h2>
 <div class="pres">${av(PRES.name,pp.col,64)}<div><b>${esc(PRES.name)}</b><span class="sub">Président de la République · ${esc(pName(PRES.party))} · ne peut pas se représenter (deux mandats consécutifs au plus)</span></div></div>
 <div class="chips">${chip('Cote de popularité',Math.round(P.cote)+' %',P.cote<28?'warn':'','cote',spark('cote',Math.round(P.cote)))}${chip('Premier ministre',esc(pmName()))}${chip('Tension au Parlement',ten,P.ten>=2?'warn':'')}${chip('Gouvernements renversés',P.chutes)}</div>
 ${poids}${coteCurve()}
 <h3 class="h3">Dernières décisions</h3>${P.log.length?`<ul class="pvlog">${P.log.slice(0,8).map(l=>`<li><span class="sub">${wk(l.w)}</span> ${esc(l.t)}${l.c?` <span class="badge ${l.c>0?'ok':'ko'}">cote ${l.c>0?'+':'−'}${Math.abs(l.c)}</span>`:''}</li>`).join('')}</ul>`:'<p class="sub">L’exécutif agira à la fin de la semaine.</p>'}</section>
 <section class="card"><h2 class="h2">Le gouvernement</h2><ul class="gouv">${P.gouv.map(g=>`<li>${av(g.n,pp.col,34)}<div><b>${esc(g.n)}</b><span class="sub">${esc(g.l)}</span></div></li>`).join('')}</ul></section>
 <section class="card"><h2 class="h2">Le Parlement</h2>
 <div class="hemis"><div><h3 class="h3">Assemblée nationale</h3>${hemi(AN_SEATS,12,'Assemblée nationale : '+N_DEP+' députés')}${hemiLeg(AN_SEATS)}</div><div><h3 class="h3">Sénat</h3>${hemi(SEN_SEATS,9,'Sénat : '+N_SEN+' sénateurs')}${hemiLeg(SEN_SEATS)}</div></div>
 <h3 class="h3">Vos propositions de loi</h3>${P.ppl.length?`<ul class="pvlog">${P.ppl.slice().reverse().map(x=>{const m=MIDX[x.id];return `<li>« ${esc(m.titre)} » · ${x.res==null?`vote la semaine du ${wk(x.w)}`:x.res?`<span class="badge ok">adoptée</span> ${x.pour} pour, ${x.contre} contre`:`<span class="badge ko">rejetée</span> ${x.pour} pour, ${x.contre} contre`}</li>`}).join('')}</ul>`:``}</section>`}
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
 return `<section class="card"><h2 class="h2">Le pays</h2>
 <div class="tiles2">${TILES.map(tileH).join('')}</div></section>
 <section class="card"><h2 class="h2">Ce que votre programme change</h2>${chiffrageH(s.prog)}</section>
 <section class="card"><h2 class="h2">Les atouts du pays</h2><div class="atouts">${ATOUTS.map(atoutH).join('')}</div></section>
 <section class="card"><h2 class="h2">Grandes entreprises</h2><div class="atouts">${ENTREPRISES.map(entH).join('')}</div></section>
 <section class="card"><h2 class="h2">Tous les chiffres, par thème</h2>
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
// ===== Programme : cinq grands dossiers, une mesure phare par dossier réglée au curseur =====
const pCands=()=>[{id:'me',name:s.me.name,col:s.me.col,pro:s.prog.pro||{}},...s.ai.filter(a=>!a.out).map(a=>({id:a.id,name:a.name,col:a.col,pro:a.prog.pro||{}}))];
const ST_L=m=>m.statut==='calcul'?'calcul à partir de chiffrages sourcés':'estimation du jeu';
const mdF=v=>Math.abs(v)<.005?'0':(v>0?'+':'−')+f1(Math.abs(v)).replace(/,0$/,'');
const indF=(x,k)=>{const v=Math.round(x*100)/100;return Math.abs(v)<.005?'≈ 0':(v>0?'+':'−')+Math.abs(v).toFixed(k==='climat'?1:2).replace('.',',')};
const IND6=[{k:'deficit',l:'Déficit',u:'pt de PIB'},{k:'dette',l:'Dette',u:'pt de PIB en 5 ans'},{k:'croissance',l:'Croissance',u:'pt de PIB'},{k:'chomage',l:'Chômage',u:'pt'},{k:'prix',l:'Prix',u:'pt d’inflation'},{k:'climat',l:'Climat',u:'Mt CO2e par an'}];
function impH(I){return `<ul class="rimp">${IND6.map(x=>`<li><span>${x.l}</span><b>${indF(I.v[x.k],x.k)}</b><small>${esc(x.u)} · ${x.k==='deficit'||x.k==='dette'?(I.jeu?'calcul et estimation du jeu':'calcul'):'estimation du jeu'}</small></li>`).join('')}</ul>`}
const pctPos=(k,n)=>n>1?k/(n-1)*100:50;
const posCss=(k,n)=>{const p=pctPos(k,n);return `left:calc(${p.toFixed(2)}% + ${((.5-p/100)*28).toFixed(1)}px)`};
// curseur : échelle de crans, repère du cran en vigueur, pastilles des candidats, libellé du cran choisi
function curH(m,k,attr,o={}){const n=m.crans.length,v=vig(m.id),val=k==null?vigRef(m.id):k;
 const marks=[v!=null?`<i class="cvig" style="${posCss(v,n)}" title="En vigueur : ${esc(m.crans[v])}"></i>`:'',...(o.dots||[]).map(x=>`<i class="cdot" style="${posCss(x.k,n)};background:${x.col}" title="${esc(x.name)} : ${esc(m.crans[x.k])}"></i>`),o.pro!=null?`<i class="cpro" style="${posCss(o.pro,n)}" title="Votre promesse : ${esc(m.crans[o.pro])}">🎯</i>`:''].join('');
 return `<div class="cur${k==null?' off':''}"><p class="curl"><b class="pkl">${k==null?(o.nul||'Inchangé'):esc(m.crans[val])}</b>${v!=null?`<small>en vigueur : ${esc(m.crans[v])}</small>`:'<small>n’existe pas aujourd’hui</small>'}</p>
 <div class="curt"><input type="range" min="0" max="${n-1}" step="1" value="${val}" ${attr} data-cm="${m.id}" aria-label="${esc(m.l)}" aria-valuetext="${esc(m.crans[val])}"><div class="curm" aria-hidden="true">${marks}</div></div>
 <div class="cure" aria-hidden="true"><span>${esc(m.crans[0])}</span><span>${esc(m.crans[n-1])}</span></div></div>`}
function solH(m,a,b){const d=m.sol[b]-m.sol[a];return `<span class="dc ${d<0?'neg':d>0?'pos':''}">${Math.abs(d)<.005?'Sans effet sur le solde public':mdF(d)+' Md€ par an pour les finances publiques'}</span> <small class="sub">(${ST_L(m)})</small>`}
function srcMH(m){return `<details class="args"><summary>Méthode et sources</summary><p class="sub">${esc(m.methode)}</p><ul class="imp">${m.sources.map(x=>x.mes&&MIDX[x.mes]?`<li>Mesure « ${esc(MIDX[x.mes].titre)} »${MIDX[x.mes].sources[0]?' · '+srcH(MIDX[x.mes].sources[0]):''}</li>`:x.ind&&indic(x.ind)?`<li>${esc(indic(x.ind).libelle||x.ind)}${indic(x.ind).source?' · '+srcH(indic(x.ind).source):''}</li>`:'').join('')||'<li>Aucune source publique : estimation du jeu.</li>'}</ul></details>`}
function gdH(d){const pro=s.prog.pro[d.id],dr=(s.pdr||{})[d.id],cur=dr||pro,m=cur&&CUR[cur.m];
 const opts=PGM.lois.filter(l=>l.dos===d.id).map(l=>`<optgroup label="${esc(l.titre)}">${l.mes.map(j=>`<option value="${j}"${cur&&cur.m===j?' selected':''}>${esc(CUR[j].l)}${pro&&pro.m===j?' 🎯':''}</option>`).join('')}</optgroup>`).join('');
 const C=pCands().filter(x=>x.id!=='me'&&x.pro[d.id]),dots=m?C.filter(x=>x.pro[d.id].m===m.id).map(x=>({col:x.col,name:x.name,k:x.pro[d.id].k})):[];
 const chg=dr&&(!pro||pro.m!==dr.m||pro.k!==dr.k);
 return `<article class="gd"><div class="dosh"><h3>${d.ic} ${esc(d.titre)}</h3><span class="sub">${pro?`Votre promesse : <b>${esc(CUR[pro.m].l)} · ${esc(CUR[pro.m].crans[pro.k])}</b>`:'Pas encore de promesse.'}</span></div>
 <label class="gsel">Mesure phare<select data-pmes="${d.id}"><option value="">Choisir une mesure…</option>${opts}</select></label>
 ${m?`${curH(m,cur.k,`data-pk="${d.id}"`,{dots,pro:pro&&pro.m===m.id&&chg?pro.k:null})}<p class="gsol">${solH(m,m.z,cur.k)}</p>${srcMH(m)}`:''}
 <div class="gda">${chg?`<button class="btn" data-prok="${d.id}">${pro?'Changer de promesse':'Promettre'}</button><button class="btn alt" data-prdx="${d.id}">Annuler</button>`:''}${pro&&!chg?`<button class="btn sm alt" data-prrm="${d.id}">Retirer la promesse</button>`:''}</div>
 ${C.length?`<p class="gadv">${C.map(x=>`<span class="pill"><i style="background:${x.col}"></i>${esc(x.name)} : ${esc(CUR[x.pro[d.id].m].l)} · ${esc(CUR[x.pro[d.id].m].crans[x.pro[d.id].k])}</span>`).join(' ')}</p>`:''}</article>`}
function recapH(w){const P=s.prog,ch=chiffrage(P),n=Object.keys(P.pro||{}).length;
 return `<div class="recap ${w}" role="status"><span><b>${n}</b> / ${PD.length} promesses</span><span>Coût <b>${-ch.sol>=0?f1(-ch.sol):'−'+f1(ch.sol)} Md€/an</b></span><span>Déficit <b>${f1(ch.def)} %</b></span><span>Crédibilité <b>${Math.round(P.credibilite)}</b></span></div>`}
function vProg(){const P=s.prog;
 return `<section class="card cat"><h2 class="h2">Votre programme</h2>${recapH('rc-top')}
 <details class="chfd"><summary>Ce que coûte votre programme</summary>${chiffrageH(P)}</details>
 <p class="sub">Dans chaque grand dossier, choisissez votre mesure phare puis réglez-la au curseur. ◆ = en vigueur ; pastilles = adversaires.</p>
 <div class="doss">${PD.map(gdH).join('')}</div></section>`}
function proModal(m){const D=PDX(m.d),M=m.m&&CUR[m.m],pv=proPreview(m.d,m.m,m.c),w=proWhy(m.d,m.m,m.c),old=s.prog.pro[m.d];
 const segs=pv.segs.map(x=>`<li><span>${x.g.s}</span><b class="${x.d>.05?'up':x.d<-.05?'dn':''}">${pv.exact?sg(x.d):x.d>.3?'▲ hausse':x.d<-.3?'▼ baisse':'≈ stable'}</b></li>`).join('');
 return `<p class="kick">${D.ic} ${esc(D.titre)} · ${eur(MES_OPS.pour.cost)} · 1 action</p><h3>${M?esc(M.l)+' : '+esc(M.crans[m.c]):'Retirer votre promesse'}</h3>
 ${old?`<p class="note warn">Vous aviez promis « ${esc(CUR[old.m].l)} : ${esc(CUR[old.m].crans[old.k])} ». Changer de promesse coûte cher : image −${f1(pv.cost)}, fenêtre « girouette » de trois semaines.</p>`:''}
 ${M?`<p>${solH(M,M.z,m.c)}</p>`:''}
 <div class="prev"><p><b>Effet estimé sur votre score : ${pv.exact?sg(pv.nat)+' pt':pv.nat>.3?'en hausse':pv.nat<-.3?'en baisse':'faible'}</b></p><ul class="pseg">${segs}</ul>
 <p>Déficit projeté : ${f1(pv.def0)} → ${f1(pv.def1)} % du PIB · crédibilité ${Math.round(pv.cred0)} → ${Math.round(pv.cred1)}</p>
 ${pv.socle?'<p class="note warn">Loin de la ligne de votre parti : militants −1 000.</p>':''}</div>
 <div class="row2"><button class="btn" data-proyes${w?` disabled title="${esc(w)}"`:''}>${w?esc(w):'Confirmer'}</button><button class="btn alt" data-close>Annuler</button></div>`}
// ===== Lois : trois projets par grand dossier, chaque mesure réglée au curseur =====
function mesRowH(j,k){const m=CUR[j],v=vig(j),pro=Object.values(s.prog.pro||{}).find(p=>p.m===j),n=m.crans.length;
 return `<li class="lrow"><span class="lml">${pro?'🎯 ':''}${esc(m.l)}</span>${v==null&&k==null?'<span class="sub">—</span>':`<span class="lsc" aria-hidden="true"><i class="lbar"></i>${v!=null?`<i class="cvig" style="left:${pctPos(v,n)}%"></i>`:''}${k!=null&&k!==v?`<i class="ctx" style="left:${pctPos(k,n)}%"></i>`:''}</span><b class="lv">${esc(m.crans[k!=null?k:v])}</b>`}</li>`}
function nlCard(id){const P=PJX[id],L=loiSt(id),cfg=L&&L.cfg;
 const b=(op,l)=>{let w=loiWhy(id,op);return `<button class="btn sm${op==='red'?' alt':''}" data-loi="${id}" data-lop="${op}"${w?` disabled title="${esc(w)}"`:''}>${l}</button>`};
 const st=L?`<span class="badge${L.st==='ok'?' ok':L.st==='ko'?' ko':''}">${LST[L.st]}</span> ${L.st==='red'?`par ${esc(L.by)}, prêt la semaine du ${wk(L.w1)}`:L.st==='dep'?`vote la semaine du ${wk(L.wv)}`:L.res?esc(loiRes(L)):''}`:'';
 const br=cfg&&L.st!=='ok'&&L.st!=='ko'?brkP(cfg):[];
 return `<div class="loi nl"><b>${esc(PLX(id).titre)}</b>${st?`<p class="sub">${st}</p>`:''}<ul class="lmes">${P.mes.map(j=>mesRowH(j,cfg&&L.st!=='ok'&&L.st!=='ko'?cfg[j]:null)).join('')}</ul>
 ${br.length?`<p class="note warn">Ce texte trahit votre promesse : le déposer coûtera ${f1(brkCost(br))} points d’image.</p>`:''}
 ${L&&L.st==='dep'?ligneSel('m:'+id,L.line):`<div class="lbt">${b('red',L&&L.st==='pret'?'Réécrire':'Rédiger')}${b('prom','Présenter')}${b('dep','Déposer')}</div>`}</div>`}
function vLois(){const P=s.pv,aib=(P.aib||[]).filter(x=>x.res==null),lres=(P.lres||[]).slice().reverse();
 const pend=[...Object.keys(s.lois||{}).filter(id=>s.lois[id].st==='dep'&&PJX[id]).map(id=>({t:PJX[id].t,by:myParty(),wv:s.lois[id].wv,k:'m:'+id,line:s.lois[id].line})),...aib.map(x=>({t:x.t,by:x.by,wv:x.wv,k:'a:'+x.id,line:x.line,cfg:x.cfg}))];
 const parl=`<section class="card"><h2 class="h2">Au Parlement</h2>
 ${pend.length?pend.map(x=>`<div class="loi"><b>${esc(x.t)}</b><p class="sub"><i class="pdot" style="background:${pCol(x.by)}"></i>${esc(pName(x.by))} · vote la semaine du ${wk(x.wv)}</p>${x.cfg?`<ul class="lmes">${cfgMes(x.cfg).map(j=>mesRowH(j,x.cfg[j])).join('')}</ul>`:''}${ligneSel(x.k,x.line)}</div>`).join(''):'<p class="sub">Aucun texte en attente de vote.</p>'}
 ${lres.length?`<h3 class="h3">Derniers votes</h3><ul class="pvlog">${lres.map(x=>`<li><span class="badge${x.ok?' ok':' ko'}">${x.ok?'adopté':'rejeté'}</span> « ${esc(x.t)} » (${esc(pName(x.by))}) · ${x.an.pour} pour, ${x.an.contre} contre à l’Assemblée${x.an.ok?` ; ${x.sen.pour} pour, ${x.sen.contre} contre au Sénat`:''} · votre consigne : ${LIGNES[x.line]||'—'}</li>`).join('')}</ul>`:''}</section>`;
 return `${parl}${PD.map(d=>`<section class="card"><h2 class="h2">${d.ic} ${esc(d.titre)}</h2><p class="sub">◆ cran en vigueur · ● cran de votre texte · — mesure qui n’existe pas aujourd’hui · 🎯 votre promesse</p><div class="lois">${d.lois.map(nlCard).join('')}</div></section>`).join('')}`}
function redNLModal(m){const P=PJX[m.id],cfg=m.cfg,w=loiWhy(m.id,'red',cfg),n=loiMes(m.id,null,cfg).length,br=brkP(cfg);
 const rows=P.mes.map(j=>{const M=CUR[j],pro=Object.values(s.prog.pro||{}).find(p=>p.m===j),k=cfg[j]!=null&&cfg[j]!==vigRef(j)?cfg[j]:null;
  return `<div class="lmd"><p class="rl">${pro?'🎯 ':''}${esc(M.l)}${k!=null?` <button class="lnk" data-lnull="${j}">Ne pas modifier</button>`:''}</p>${curH(M,k,`data-lk="${j}"`,{pro:pro?pro.k:null,nul:vig(j)!=null?'Inchangé':'Pas de mesure'})}${k!=null?`<p class="gsol">${solH(M,vigRef(j),k)}</p>`:''}</div>`}).join('');
 return `<p class="kick">Projet de loi · 1 action</p><h3>${esc(PLX(m.id).titre)} : réglez le texte</h3>${rows}
 ${br.length?`<p class="note warn">Ce texte trahit votre promesse : le déposer coûtera ${f1(brkCost(br))} points d’image.</p>`:''}
 <h4>Effet du texte sur les six indicateurs du pays</h4>${impH(cfgImpact(cfg))}
 <h4>Qui rédige le texte&nbsp;?</h4>${w?`<p class="note warn">${esc(w)}</p>`:''}<div class="ch">${redacteurs().map(r=>{const d=loiDuree(Math.max(1,n),r);return `<button data-red="${r.id}"${w?' disabled':''}><b>${esc(r.name)}</b><span>${r.q} · compétence ${dots(r.comp)} · ${d} semaine${d>1?'s':''}</span></button>`}).join('')}</div><div class="row2"><button class="btn alt" data-close>Annuler</button></div>`}
// ===== Lot L : onglet Lois =====
const LST={red:'En rédaction',pret:'Rédigé',dep:'Déposé',ok:'Adopté',ko:'Rejeté'};
function ligneSel(k,v,dis){return `<label class="lig">Consigne à vos élus<select data-ligne="${k}"${dis?' disabled':''}>${Object.keys(LIGNES).map(x=>`<option value="${x}"${x===v?' selected':''}>${LIGNES[x]}</option>`).join('')}</select></label>`}
function redModal(m){if(isNL(m.id))return redNLModal(m);const P=PJX[m.id],n=loiMes(m.id).length;return `<p class="kick">Projet de loi · 1 action</p><h3>Qui rédige le texte&nbsp;?</h3><p>${esc(P.t)} · ${n} mesure${n>1?'s':''}.</p><div class="ch">${redacteurs().map(r=>{const d=loiDuree(n,r);return `<button data-red="${r.id}"><b>${esc(r.name)}</b><span>${r.q} · compétence ${dots(r.comp)} · ${d} semaine${d>1?'s':''}</span></button>`}).join('')}</div><div class="row2"><button class="btn alt" data-close>Annuler</button></div>`}
// ===== Lot M : onglet Médias (temps de parole, réseaux, invitations, débats) =====
const pctI=x=>Math.round(x*100)+' %';
function tpGauge(sh,C){return `<div class="tpb" role="img" aria-label="Votre part ${pctI(sh)}, part visée ${pctI(C)}"><i style="width:${clamp(sh*100,0,100).toFixed(1)}%"></i>${C?`<b style="left:${clamp(C*100,0,100).toFixed(1)}%"></b>`:''}</div>`}
function invH(M){const a=ACTS.find(x=>x.id==='itw'),w=a&&why(a),ch=invChance(M.id),fx=ch.fx.filter(f=>Math.abs(f.v)>=.02).sort((x,y)=>Math.abs(y.v)-Math.abs(x.v)).slice(0,2);
 return `<button class="btn sm" data-media="${M.id}"${w?' disabled':''} title="${esc(w||'')}">Demander une interview · ${pctI(ch.p)}</button>${fx.length?`<p class="sub">${fx.map(f=>(f.v>=0?'+ ':'− ')+esc(f.l)).join(' · ')}</p>`:''}`}
function vMedias(){const D=med(),A=ARCOM.per.find(p=>p.id===D.per)||arcomPer(s.week),C=tpCible(D.per),cs=tvCands().slice().sort((x,y)=>(s.P.nat[y.id]||0)-(s.P.nat[x.id]||0));
 const nx=ARCOM.per.find(p=>p.w>A.w);
 const reg=`<section class="card"><h2 class="h2">Temps de parole : période « ${esc(A.l)} »</h2><p>${esc(A.d)}</p>${nx?`<p class="sub">Prochaine période : « ${esc(nx.l)} », semaine du ${wk(nx.w)}.</p>`:''}
  <ul class="whyl">${ARCOM.per.map(p=>`<li${p.id===A.id?' class="on"':''}>${p.id===A.id?'<b>':''}${esc(p.l)}${p.id===A.id?'</b>':''} · ${esc(p.d.split(' : ')[0])}</li>`).join('')}</ul>
  </section>`;
 const tp=`<section class="card"><h2 class="h2">Votre temps de parole par média</h2>
  ${MEDIAS.map(M=>`<div class="tpm"><div><b>${esc(M.l)}</b> <span class="sub">${esc(M.d)} · ${Math.round(tpOf('me',M.id))} min · ${pctI(tpShare('me',M.id))}</span></div>${tpGauge(tpShare('me',M.id),D.per==='lib'?0:C.me)}<div>${invH(M)}</div></div>`).join('')}</section>`;
 const tab=`<section class="card"><h2 class="h2">Candidats</h2><div class="tscroll"><table class="eu"><thead><tr><th>Candidat</th><th>Abonnés</th><th>Popularité</th><th>Temps de parole</th><th>Part visée</th></tr></thead><tbody>${cs.map(k=>`<tr${k.me?' class="me"':''}><td><i class="pdot" style="background:${k.col}"></i>${esc(k.name)}</td><td>${aboTxt(aboOf(k.id))}</td><td>${Math.round(k.img)} / 100</td><td>${Math.round(tpOf(k.id))} min (${pctI(tpShare(k.id))})</td><td>${pctI(C[k.id]||0)}</td></tr>`).join('')}</tbody></table></div></section>`;
 const mine=PERS.map(x=>pers(x.id)).filter(isMine).sort((x,y)=>persAbo(y)-persAbo(x)).slice(0,5);
 const net=`<section class="card"><h2 class="h2">Votre camp sur les réseaux</h2><ul class="whyl"><li><b>Vous</b> : ${aboTxt(aboOf('me'))} abonnés</li>${s.lts.map(l=>`<li>${esc(l.name)} (équipe) : ${aboTxt(ltAbo(l))}</li>`).join('')}${mine.map(x=>`<li><button class="lnk" data-pers="${x.id}">${esc(x.name)}</button> (${persSub(x)}) : ${aboTxt(persAbo(x))}, notoriété locale ${x.nl||'—'}</li>`).join('')}</ul></section>`;
 const ws=Object.keys(TVD_W).map(Number),deb=`<section class="card"><h2 class="h2">Débats télévisés</h2><ul class="whyl">${ws.map(w=>{const r=(D.dres||[]).find(x=>x.w===w);return `<li>${w<s.week||r?'':'<b>'}${wk(w)} · ${esc(TVD_W[w])}${w<s.week||r?'':'</b>'}${r?` : face à ${esc((cand(r.o)||{}).name||'')}, ${r.g>.5?'succès':r.g<-.5?'revers':'match nul'} (${sg(r.g)})`:w<s.week?' : sans vous':''}</li>`}).join('')}</ul></section>`;
 return `<div class="cols">${reg}${tp}</div><div class="cols">${tab}${net}</div>${deb}`}
function tvdH(q){const o=cand(q.o),n=q.deb.length,t=q.th[n],R0=q.reps[n]||{};
 return `<p class="kick">Débat télévisé · semaine du ${wk(s.week)}</p><h3>${esc(q.t)}</h3><p>Face à ${esc(o.name)} (${esc(pName(o.party))}).${q.all?' Tous les candidats sont sur le plateau ; les échanges décisifs vous opposent au favori.':''} ${q.th.length} thèmes, les plus présents dans la campagne.</p>
 ${q.deb.length?`<ul class="whyl">${q.deb.map(x=>`<li>${esc(MTH_L[x.t]||x.t)} : vous, ${STYL[x.k].toLowerCase()} ; ${esc(o.name)}, ${STYL[x.o].toLowerCase()} → ${sg(x.g)}${x.fc==='me'?' (votre chiffrage vérifié en direct)':x.fc==='opp'?' (son chiffrage vérifié en direct)':''}</li>`).join('')}</ul>`:''}
 <div class="seq"><p><b>Thème ${n+1} sur ${q.th.length} · ${esc(MTH_L[t]||t)}</b></p><p class="sub">${R0.om?`${esc(o.name)} défend « ${esc(MIDX[R0.om].titre)} ». `:''}Avantage de votre projet auprès des indécis : ${sg(advOf(R0))}.</p></div>
 <div class="ch">${SK.map((k,i)=>`<button data-ch="${i}"><b>${STYL[k]}</b><span>« ${esc((R0[k]||{}).t||'')} »</span>${k==='exp'&&R0.exp&&R0.exp.fi==='faible'?'<span class="sub">Chiffrage fragile : risque de vérification.</span>':''}</button>`).join('')}</div>`}
// ===== Lot K : onglet Le parti (cadres, trombinoscope, fiches) =====
const pCol=p=>p==='mov'?MOVCOL:p==='div'?DIVCOL:(pObj(p)||{}).col||DIVCOL;
const CH_L={an:'Député·e',sen:'Sénateur·rice',cad:'Cadre du parti'};
const persSub=x=>x.ch==='cad'?CADRES_R.find(c=>c.r===x.role).l:`${CH_L[x.ch]} · ${esc(depNom(x.dep))}`;
const tbSt=()=>{s.tb=s.tb||{p:'me',ch:'all',r:'all',n:30};return s.tb};
function persRow(x){return `<button class="prow" data-pers="${x.id}"><span class="pav">${av(x.name,pCol(x.party),36)}</span><span class="pnm"><b>${esc(x.name)}</b><small>${persSub(x)} · <i class="pdot" style="background:${pCol(x.party)}"></i>${esc(pName(x.party))}</small></span><span class="ploy" aria-label="Loyauté ${x.loy} sur 5">${dots(x.loy)}</span></button>`}
function vParti(){const T=tbSt(),me=myParty(),cd=cadres(),all=PERS.filter(b=>b.ch!=='cad').map(b=>pers(b.id)),mine=all.filter(isMine);
 const avg=mine.length?mine.reduce((a,x)=>a+x.loy,0)/mine.length:0,risk=mine.filter(x=>x.loy<=1).length;
 const L=all.filter(x=>(T.p==='all'||(T.p==='me'?x.party===me:x.party===T.p))&&(T.ch==='all'||x.ch===T.ch)&&(T.r==='all'||x.reg===T.r)).sort((a,b)=>b.inf-a.inf||a.name.localeCompare(b.name));
 const opt=(v,l,c)=>`<option value="${v}"${c===v?' selected':''}>${l}</option>`;
 const parties=[...new Set(all.map(x=>x.party))];
 const mai=T.ch==='mai';
 const mairesL=mai?VILLES.filter(v=>T.r==='all'||v.region===T.r).map(v=>{const M=MAIRES[v.id]||{},m=maires()[v.id]||{};return `<div class="prow"><span class="pav">${av(M.maire||v.id,pCol(M.party||'div'),36)}</span><span class="pnm"><b>${esc(M.maire||'')}</b><small>Maire de ${esc(v.nom)} · ${esc(pName(M.party||'div'))}${m.sup==='me'?' · vous soutient':''}</small></span></div>`}).join(''):'';
 return `<div class="cols"><section class="card"><h2 class="h2">${me==='mov'?'Votre mouvement':'Votre parti'}</h2><div class="chips">${chip('Parlementaires',parlOf(me))}${chip('Loyauté moyenne',mine.length?f1(avg)+' / 5':'—')}${chip('Prêts à partir',risk,risk?'warn':'')}${chip('Unité',Math.round(s.pt.unite)+' / 100',s.pt.unite<35?'warn':'')}</div>
 
 <h3 class="h3">Les cadres</h3><div class="plist">${cd.map(persRow).join('')}</div>
 </section>
 <section class="card"><h2 class="h2">Trombinoscope</h2><div class="tbf">
 <label>Parti<select data-tbf="p">${opt('me','Le vôtre',T.p)}${opt('all','Tous',T.p)}${parties.filter(p=>p!==me).map(p=>opt(p,esc(pName(p)),T.p)).join('')}</select></label>
 <label>Mandat<select data-tbf="ch">${opt('all','Tous',T.ch)}${opt('an','Députés',T.ch)}${opt('sen','Sénateurs',T.ch)}${opt('mai','Maires des grandes villes',T.ch)}</select></label>
 <label>Région<select data-tbf="r">${opt('all','Toutes',T.r)}${REGS.map(r=>opt(r.id,esc(r.l),T.r)).join('')}</select></label></div>
 ${mai?`<div class="plist">${mairesL||'<p class="sub">Aucun maire de grande ville dans cette région.</p>'}</div>`
 :`<p class="sub">${L.length} personne${L.length>1?'s':''}, les plus influentes d’abord.</p><div class="plist">${L.slice(0,T.n).map(persRow).join('')||'<p class="sub">Personne ne correspond.</p>'}</div>${L.length>T.n?`<button class="btn alt" data-tbmore>Voir plus</button>`:''}`}
 </section></div>`}
function persModal(m){const x=pers(m.id);if(!x)return '';const st=[x.sig?'a parrainé votre candidature':'',x.was&&x.party===myParty()?`a quitté ${esc(pName(x.was))} pour vous rejoindre`:'',(x.cd||0)>s.week?'sollicité·e récemment':''].filter(Boolean);
 const ops=Object.keys(PERS_ACTS).filter(op=>{const A=PERS_ACTS[op];return !(A.mine&&!isMine(x))&&!(A.other&&isMine(x))&&!(A.parl&&x.ch==='cad')});
 return `<p class="kick">${persSub(x)}</p><div class="pfh">${av(x.name,pCol(x.party),64)}<div><h3>${esc(x.name)}</h3><p class="sub"><i class="pdot" style="background:${pCol(x.party)}"></i>${esc(pName(x.party))}${x.reg?` · ${esc(RG(x.reg).l)}`:''}</p></div></div>
 <ul class="whyl"><li>Loyauté ${dots(x.loy)}</li><li>Influence ${dots(x.inf)}</li><li>Ambition ${dots(x.amb)}</li>${x.ch!=='cad'?`<li>Notoriété locale : ${x.nl} / 100</li>`:''}<li>Abonnés : ${aboTxt(persAbo(x))}</li></ul>${st.length?`<p class="sub">${st.join(' · ')}.</p>`:''}${m.msg?`<p class="msg"><b>${esc(m.msg)}</b></p>`:''}
 <div class="ch">${ops.map(op=>{const A=PERS_ACTS[op],w=persWhy(x,op),pc=op==='parr'||op==='ral'?` · chance ≈ ${Math.round(persChance(x,op)*100)} %`:'';return `<button data-pop="${op}"${w?' disabled':''}><b>${A.l}</b><span>${w?esc(w):A.d+pc}</span></button>`}).join('')}</div>
 <div class="row2"><button class="btn alt" data-close>Fermer</button></div>`}
// ===== Lot J : onglet Argent (caisse du parti, caisse de la campagne, règles réelles) =====
function vArgent(){
 const st=s.st,p=s.pt,F=ptFin(),a=F.a,mov=s.me.party==='mov',A=FIN&&FIN.aide_publique,D=FIN&&FIN.dons,S=FIN?FIN.sources:{};
 const W=weekFin(),nw=F.aide1+F.aide2+F.cotis+F.elus-F.charges-F.remb,ok5=s.P.nat.me>=5,rb=Math.min(st.spent,CEIL1*(ok5?.475:.0475));
 const row=(l,v,sg)=>`<tr><th scope="row">${l}</th><td style="white-space:nowrap" class="${sg>0?'up':sg<0?'dn':''}">${sg<0?'−':sg>0?'+':''}${eur(Math.abs(v))}</td></tr>`;
 const pc=Math.min(100,st.spent/CEIL1*100),rs=Math.min(100,(st.spent+resFix())/CEIL1*100);
 const parti=`<section class="card"><h2 class="h2">${mov?'La caisse du mouvement':'La caisse du parti'}</h2><div class="chips">${chip('Trésorerie',eur(p.cash),p.cash<.4?'warn':'')}${chip('Dette',eur(p.debt||0))}${chip('Solde par semaine',(nw>=0?'+':'−')+eur(Math.abs(nw)),nw<0?'warn':'')}</div>
 <div class="eut"><table class="eu"><caption>Par semaine. L’aide publique, versée une fois par an, est étalée sur les semaines.</caption><tbody>
 ${row('Aide publique, 1<sup>re</sup> fraction (voix)',F.aide1,1)}${row('Aide publique, 2<sup>e</sup> fraction (parlementaires)',F.aide2,1)}${row('Cotisations des adhérents',F.cotis,1)}${row('Reversements des élus',F.elus,1)}${row('Salariés, siège, fédérations',F.charges,-1)}${F.remb?row('Remboursement de l’emprunt',F.remb,-1):''}</tbody></table></div>
 ${a.ok?`<h3 class="h3">Aide publique de l’année : ${eur(a.f1+a.f2)}</h3>${ul([`1<sup>re</sup> fraction : ${a.voix.toLocaleString('fr-FR')} voix aux dernières législatives <span class="fic">fiction</span> × ${A.par_voix.valeur.toLocaleString("fr-FR",{maximumFractionDigits:4})} € par voix${a.mod?`, moins ${f1(a.mod*100)} % pour non-respect de la parité des candidatures`:''} = <b>${eur(a.f1)}</b>`,`2<sup>e</sup> fraction : ${a.parl} parlementaires rattachés <span class="fic">fiction</span> × ${numFr(A.par_parlementaire.valeur)} € = <b>${eur(a.f2)}</b>`])}`:`<p class="sub">${mov?'Un mouvement né pour cette élection n’a pas de candidats aux dernières législatives ni de parlementaires : pas d’aide publique. Il vit des cotisations et des dons.':''}</p>`}
 </section>`;
 const camp=`<section class="card"><h2 class="h2">La caisse de la campagne</h2><div class="chips">${chip('Trésorerie',eur(st.cash),st.cash<.3?'warn':'','cash')}${chip('Prêts à rembourser',eur(st.debt))}${chip('Dépenses',eur(st.spent),'','dep')}</div>
 <div class="eut"><table class="eu"><caption>Par semaine.</caption><tbody>${row('Dons de particuliers',W.dons,1)}${row('Frais d’équipe',W.costs,-1)}</tbody></table></div>
 <h3 class="h3">Plafond légal : ${CEIL1.toLocaleString("fr-FR")} M€ au 1<sup>er</sup> tour</h3><div class="sgb" role="img" aria-label="Dépenses ${eur(st.spent)} sur ${f1(CEIL1)} M€"><i style="width:${pc.toFixed(1)}%;background:${s.me.col}"></i><em style="left:${rs.toFixed(1)}%;background:var(--ink)"></em></div>
 
 ${ul([`Remboursement de l’État si le compte est validé : 47,5 % du plafond au-delà de 5 % des voix, 4,75 % en dessous. Aujourd’hui : <b>${eur(rb)}</b> (${ok5?'au-dessus':'en dessous'} de 5 % dans les sondages).`,`Ressources : dons de particuliers, apports du parti, prêts. Levée de fonds, prêt bancaire et apport du parti sont dans l’onglet Agenda, catégorie Argent.`])}</section>`;
 const reg=FIN?`<section class="card"><h2 class="h2">Les règles</h2>${ul([
  `Aide publique ${A.annee} : <b>${eur(A.total.valeur/1e6)}</b>, en deux fractions de ${eur(A.fraction1.valeur/1e6)} (voix aux législatives) et ${eur(A.fraction2.valeur/1e6)} (${A.parlementaires_rattaches.valeur} parlementaires rattachés). ${srcMini(S.decret_aide_2026)}`,
  `${esc(A.seuil_fraction1.texte)} ${srcMini(S.loi_1988)}`,
  `Parité : la 1<sup>re</sup> fraction baisse de 150 % de l’écart entre candidats hommes et femmes. <span class="sub">Taux par voix et par parlementaire : calculés à partir du décret.</span>`,
  `Dons : ${numFr(D.parti_par_an.valeur)} € par personne et par an à un parti, ${numFr(D.campagne_par_election.valeur)} € par personne et par élection à des candidats. ${srcMini(S.senat_financement)}`,
  `${esc(D.personnes_morales.texte)} Une entreprise ne peut donc rien verser.`,
  `${esc(D.reduction_impot.texte)} ${srcMini(S.bofip_dons)}`])}</section>`:'';
 return `<div class="cols">${parti}${camp}</div>${reg}`;
}
function vTeam(){
 const rf=ROLES.filter(r=>!lt(r.id)),prom=Object.entries(s.promises),a=ACTS.find(x=>x.id==='recruit'),w=why(a);
 return `<div class="cols"><section class="card"><h2 class="h2">Vos lieutenants</h2><div class="lts">
 ${s.lts.length?s.lts.map(l=>`<div class="lt">${av(l.name,'#6b7299',40)}<div><b>${esc(l.name)}</b>${l.prom?'<span class="tag">Ministère promis</span>':''}<div class="tr">Spécialité : ${ROLES.find(r=>r.id===l.spec).l}${l.rival&&LT(l.rival)?` · en froid avec ${esc(LT(l.rival).name)}`:''}</div><div class="tr">Compétence ${dots(l.comp)} · Loyauté ${dots(l.loy)} · Ambition ${dots(l.amb)}</div>${l.amb-l.loy>=2?'<div class="tr risk">Risque de trahison</div>':''}</div><select data-role="${l.id}" aria-label="Rôle de ${esc(l.name)}"><option value="">Sans rôle</option>${ROLES.map(r=>`<option value="${r.id}"${l.role===r.id?' selected':''}>${r.l}</option>`).join('')}</select></div>`).join(''):'<p class="sub">Votre équipe est vide.</p>'}</div>
 ${rf.length?`<p class="note">Rôles vacants : ${rf.map(r=>r.l).join(', ')}.</p>`:''}
 <h3 class="h3">Rôles</h3><ul class="roles">${ROLES.map(r=>`<li><b>${r.l}</b> · ${r.h}${lt(r.id)?` · <em>${esc(lt(r.id).name)}, niveau ${c(r.id)}</em>`:''}</li>`).join('')}</ul></section>
 <section class="card"><h2 class="h2">Recruter</h2><p class="sub">${w?` <b>${esc(w)}.</b>`:''}</p><div class="recs">
 ${s.recruits.map(id=>{const r=recruitObj(id),okp=s.P.nat.me>=r.min,okc=s.st.cash>=r.cost,can=!w&&okp&&okc;return `<div class="rec"><div><b>${r.name}</b><div class="tr">${r.bio}</div><div class="tr">${ROLES.find(x=>x.id===r.spec).l} · Compétence ${dots(r.comp)} · Loyauté ${dots(r.loy)} · Ambition ${dots(r.amb)}</div><div class="tr">${eur(r.cost)}${r.min?` · exige ${r.min} % dans les sondages`:''}</div></div><button class="btn sm alt" data-rec="${r.id}"${can?'':' disabled'}>${!okp?'Pas intéressé·e':!okc?'Trop cher':'Recruter'}</button></div>`}).join('')||'<p class="sub">Plus personne à recruter.</p>'}</div>
 <h3 class="h3">${s.me.party==='mov'?'Votre mouvement':'Votre parti'} · santé ${sante()}/100 <button class="whyb" data-why="parti">Pourquoi ?</button></h3><div class="chips">${chip('Militants',Math.round(s.st.mil*1000).toLocaleString('fr-FR'))}${chip('Unité',Math.round(s.pt.unite)+' / 100',s.pt.unite<35?'warn':'')}${chip('Trésorerie du parti',eur(s.pt.cash))}${chip('Élus locaux',s.pt.elus.toLocaleString('fr-FR'))}</div>
 <h3 class="h3">Ministères promis</h3>${prom.length?`<ul class="roles">${prom.map(([k,v])=>`<li><b>${POSTS.find(p=>p.id===k).l}</b> · ${esc(v.name)}</li>`).join('')}</ul>`:'<p class="sub">Aucun pour l’instant. Il y a six grands ministères à distribuer.</p>'}</section></div>`;
}
function vAdv(){
 const P=s.P;
 return `<section class="card"><h2 class="h2">Évolution des intentions de vote</h2><div class="fig" id="hist" tabindex="0" role="img"></div></section>
 <div class="advs">${s.ai.map(a=>{const v=P.nat[a.id];return `<section class="card adv${a.out?' out':''}"><div class="advh">${av(a.name,a.col,48)}<div><h3>${esc(a.name)}</h3><p class="sub">${esc(pName(a.party))} · ${pObj(a.party).fam}</p></div><b class="big2">${a.out?'Retiré·e':f1(v)+' %'}</b></div>
 ${a.out?`<p class="sub">${s.rallied.includes(a.id)?'S’est rallié·e à vous.':a.allied?`${esc(a.allied.l)} : s’est retiré·e au profit de ${esc(cand(a.allied.by).name)}.`:'A quitté la course.'}</p>`:`<div class="chips">${chip('Dynamique',sg(a.elan),a.elan<0?'warn':'')}${chip('Image',Math.round(a.img))}${chip('Notoriété',Math.round(a.not))}${chip('Rancune envers vous',a.grudge?dots(Math.min(5,a.grudge)):'Aucune',a.grudge>=2?'warn':'')}${a.dette?chip('Vous en sait gré',dots(Math.min(5,a.dette))):''}</div>${a.tr?`<p class="sub">${Object.keys(TRAIT_L).map(x=>`${TRAIT_L[x]} ${a.tr[x]>=.6?'forte':a.tr[x]<=.35?'faible':'moyenne'}`).join(' · ')}</p>`:''}
 <ul class="roles">${THEMES.filter(t=>Math.abs(a.pos[t.id])===2).slice(0,3).map(t=>`<li><b>${t.l}</b> · ${pole(t,a.pos[t.id])}</li>`).join('')}</ul>`}</section>`}).join('')}</div>`;
}
function vLog(){
 const by={};s.log.forEach(e=>(by[e.w]=by[e.w]||[]).push(e.t));
 return `<section class="card"><h2 class="h2">Journal de campagne</h2>${Object.keys(by).sort((a,b)=>b-a).map(w=>`<h3 class="h3">Semaine du ${wk(+w)}</h3><ul class="logl">${by[w].map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`).join('')||'<p class="sub">Rien pour l’instant.</p>'}
 </section>`;
}
function vPlay(){
 const v={sond:vSond,profil:vProfil,qg:vQG,elec:vElec,prog:vProg,lois:vLois,pays:vPays,monde:vMonde,medias:vMedias,pv:vPv,team:vTeam,parti:vParti,argent:vArgent,adv:vAdv,log:vLog}[s.tab]||vSond;
 return `<div class="game">${dashH()}<nav class="side" aria-label="Sections">${TABS.map(([id,l,ic])=>`<button data-tab="${id}" title="${l}" aria-current="${s.tab===id?'page':'false'}"><span class="ic" aria-hidden="true">${ic}</span><span class="tabl">${l}</span></button>`).join('')}</nav><aside class="gpoll" aria-label="Sondage">${pollCard()}</aside><div class="panel">${v()}</div></div>${calH()}<button class="play" data-end aria-label="Avancer : terminer la semaine"><span aria-hidden="true">▶</span><b>Avancer</b></button>`;
}
function vOut(){
 const t=s.outWhy==='prim'?{h:'La primaire vous a échappé',p:`Les adhérents ont choisi ${esc(s.prim.rival)} (${f1(100-s.prim.score)} % contre ${f1(s.prim.score)} %). Vous vous rangez derrière le vainqueur.`,c:'Tournées des fédérations, fidélité à la ligne et bons sondages font gagner une primaire.'}:{h:'Pas sur la ligne de départ',p:(()=>{const V=parrV();return V.valid<500?`À la clôture, vous n’aviez que <b>${V.valid}</b> parrainages valables sur les 500 exigés${V.over?` (${V.over} signatures en trop dans des départements déjà à 50)`:''}. Le Conseil constitutionnel ne retient pas votre candidature.`:`Vous aviez ${V.valid} signatures valables, mais venues de <b>${V.deps}</b> départements seulement, au lieu de 30. Le Conseil constitutionnel ne retient pas votre candidature.`})(),c:'Confiez les relations avec les élus à un lieutenant compétent et multipliez les tournées des maires avant mars.'};
 return `<section class="card endc"><p class="kick">Fin de campagne</p><h2 class="big">${t.h}</h2><p>${t.p}</p><p class="sub">${t.c}</p><p><button class="btn" data-reset>Rejouer</button></p></section>`;
}
function finH(F){
 return `<div class="money"><div>${chip('Dépenses',eur(s.st.spent))}${chip('Remboursement de l’État',eur(F.reimb))}${chip('Emprunts',eur(s.st.debt))}${chip('Solde final',eur(F.bal),F.bal<0?'warn':'')}</div><p class="sub">${F.over?'Dépenses au-delà du plafond légal : le compte de campagne est rejeté, l’État ne rembourse rien. ':''}${F.bal<0?`Votre camp termine avec une dette de ${eur(-F.bal)}.`:'Les comptes de campagne sont à l’équilibre.'} Le remboursement atteint 47,5 % du plafond au-dessus de 5 % des voix, 4,75 % en dessous.</p></div>`;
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
 if(s.phase==='play'&&q&&!(s.modal&&['saves','reset','aide'].includes(s.modal.k))){
  if(q.k==='une')return uneH();
  if(q.k==='prim'){const pr=primResult();return `<p class="kick">Primaire · dimanche ${fmtD(new Date(START[0],START[1],START[2]+7*PRIM_END+6))}</p><h3>${pr.res==='win'?`Vous remportez la primaire avec ${f1(pr.score)} %`:`${esc(pr.rival)} remporte la primaire`}</h3><p>${pr.res==='win'?`${esc(pr.rival)} reconnaît sa défaite et appelle au rassemblement. Vous êtes officiellement le candidat de ${esc(pName(s.me.party))}.`:`Vous obtenez ${f1(pr.score)} % des voix des adhérents. Deux options s’offrent à vous.`}</p><div class="ch">${pr.res==='win'?'<button data-prim="go"><b>Entrer en campagne</b></button>':`<button data-prim="leave"><b>Claquer la porte et lancer votre mouvement</b><span>Votre ancien parti garde son candidat, vous repartez avec une partie de vos soutiens</span></button><button data-prim="quit"><b>Accepter le verdict</b><span>Fin de partie</span></button>`}</div>`}
  if(q.k==='tvd')return tvdH(q);
  if(q.k==='ev'){const E=EV(q.id),p=q.p||{};return `<p class="kick">Événement · semaine du ${wk(s.week)}</p><h3>${esc(E.t)}</h3><p>${esc(E.d(p))}</p><div class="ch">${E.a.map((a,i)=>`<button data-ch="${i}"><b>${esc(typeof a.l==='function'?a.l(p):a.l)}</b><span>${esc(typeof a.sub==='function'?a.sub(p):a.sub)}</span></button>`).join('')}</div>`}
 }
 const m=s.modal;if(!m)return '';
 const cancel='<button class="btn alt" data-close>Annuler</button>';
 if(m.k==='saves'){const sl=getSlots(),canSave=s.phase!=='setup';
  return `<p class="kick">Sauvegardes</p><h3>Trois emplacements</h3><p class="sub">La partie en cours est aussi enregistrée automatiquement à chaque action. Les emplacements restent dans ce navigateur.</p><div class="slots">${sl.map((x,i)=>{const ok=x&&validSave(x.st);
   return `<div class="slot"><div><b>Emplacement ${i+1}</b><div class="tr">${ok?`${esc(slotLabel(x.st))}<br>Enregistré le ${new Date(x.at).toLocaleString('fr-FR',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'})}`:'Vide'}</div></div><div class="slotb">${canSave?`<button class="btn sm" data-save="${i}">${ok?'Écraser':'Enregistrer'}</button>`:''}${ok?`<button class="btn sm alt" data-load="${i}">Charger</button>`:''}${ok?(m.del===i?`<button class="btn sm ghost" data-delok="${i}">Confirmer l’effacement</button>`:`<button class="btn sm ghost" data-del="${i}">Effacer</button>`):''}</div></div>`}).join('')}</div>${m.msg?`<p class="note">${esc(m.msg)}</p>`:''}<h3>Réglages</h3><p><button class="btn sm alt" data-son aria-pressed="${sonOn()}">Sons : ${sonOn()?'activés':'désactivés'}</button></p><p class="sub">Petits signaux sonores pendant les soirées électorales. Désactivés par défaut.</p><div class="row2"><button class="btn alt" data-close>Fermer</button></div>`}
 if(m.k==='aide')return aideModal();
 if(m.k==='why'){const W=whyH(m.id);return `<p class="kick">Pourquoi ?</p><h3>${esc(W.t)}</h3><div class="why">${W.b}</div><div class="row2"><button class="btn alt" data-close>Compris</button></div>`}
 if(m.k==='union'){const P=s.P,ks=unionCands().sort((a,b)=>P.nat[b.id]-P.nat[a.id]),fp=[...freePosts()].sort((x,y)=>y.w-x.w)[0];
  return `<p class="kick">Union · 1 action</p><h3>Avec qui faire candidature commune&nbsp;?</h3><p class="sub">Réservée aux petits partis proches les uns des autres. Votre partenaire se retire derrière vous : ses électeurs vous suivent mieux qu’après un simple ralliement, sans procès en « tambouille ». En échange, programme commun : sur chaque thème où vous êtes aux antipodes, vous faites un pas vers lui${fp?`, et ${fp.l} lui est promis`:''}.</p>
  <div class="ch">${ks.map(a=>{const bl=unionBlock(a),ch=Object.keys(s.prog.pos).filter(id=>s.prog.pos[id]&&a.prog.pos[id]&&s.prog.pos[id]!==a.prog.pos[id]).length;return `<button data-union="${a.id}"${bl?' disabled':''}><b>${esc(a.name)} · ${f1(P.nat[a.id])} %</b><span>${esc(pName(a.party))} · ${bl?esc(bl):`chances ${Math.round(unionChance(a)*100)} % · environ ${Math.round(unionShare(a)*100)} % de ses électeurs vous suivraient${ch?` · ${pl(ch,'position')} à abandonner`:''}`}</span></button>`}).join('')||'<p class="sub">Aucun partenaire possible.</p>'}</div>${cancel}`}
 if(m.k==='reset')return `<h3>Recommencer&nbsp;?</h3><p>La campagne en cours sera perdue.</p><div class="ch"><button data-reset><b>Oui, nouvelle partie</b></button><button data-close><b>Continuer la campagne</b></button></div>`;
 if(m.k==='media')return `<p class="kick">Interview · 1 action</p><h3>Quel média&nbsp;?</h3><p class="sub">Le média peut refuser : cela dépend de votre audience, de sa ligne et de l’équilibre du temps de parole. Chaque titre interroge surtout sur ses thèmes et parle à son public. Répondre selon votre programme rapporte ; vous contredire coûte de l’image et offre une attaque à vos adversaires.</p><div class="ch">${MEDIAS.map(M=>`<button data-media="${M.id}"><b>${esc(M.l)}</b><span>${esc(M.d)} · thèmes : ${M.th.map(t=>esc(MTH_L[t]||t).toLowerCase()).join(', ')} · public : ${M.seg.map(g=>SG(g).s.toLowerCase()).join(', ')}${M.reg?` · région ciblée : ${esc(RG(s.sel).l)}`:''}</span><span class="sub">Chance qu’il accepte : ${pctI(invChance(M.id).p)}</span></button>`).join('')}</div>${cancel}`;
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
 if(m.k==='par'){const a=ACTS.find(x=>x.id===m.id);if(!a||!a.par)return '';const p=m.p,C=actCost(a,p),w=whyP(a,p),rk=a.risk?a.risk(p):null,xs=s.ap>0?0:surch(),reg=['meet','pap','marche'].includes(a.id)&&RG(s.sel);
  return `<p class="kick">${AIC[a.id]||''} ${esc(a.t)}${reg?' · '+esc(reg.l):''}</p><h3>Réglez l’action</h3><p class="sub">${esc(a.d)}</p>
  ${a.par.map(P=>`<div class="parg"><span class="lab">${P.l}</span><div class="seg3">${P.o.map((o,i)=>`<button data-pp="${P.id}" data-pv="${i}" aria-pressed="${(p[P.id]??P.d??0)===i}">${esc(o.l)}</button>`).join('')}</div></div>`).join('')}
  <ul class="parsum"><li>💶 ${eur(C.cost+xs)}${xs?` (dont ${eur(xs)} d’action en plus)`:''}${C.pcost?` · parti ${eur(C.pcost)}`:''}</li><li>⚡ énergie −${C.en}</li>${C.del?`<li>📅 Le jour J : semaine du ${wk(s.week+C.del)}</li>`:''}${rk!=null?`<li class="${rk>.25?'dn':''}">⚠️ ${esc(a.riskL||'Risque')} : ${Math.round(rk*100)} %</li>`:''}</ul>
  ${w?`<p class="note warn">${esc(w)}</p>`:''}<div class="ch"><button data-parok${w?' disabled':''}><b>${C.del?'Réserver':'Lancer'}</b><span>${C.del?'Préparation cette semaine, événement le jour J':'Effet immédiat'}</span></button></div>${cancel}`}
 if(m.k==='voyage'){const M=monde();return `<p class="kick">Voyage · 1 action</p><h3>Quel dirigeant rencontrer&nbsp;?</h3><p class="sub">Pays réels, dirigeants fictifs. L’accueil dépend de votre programme : plus il est chaleureux, plus votre stature monte.</p>
  <div class="ch">${PARTENAIRES.map(p=>{const v=accueil(p),bl=(M.vu[p.id]||0)>s.week?'Vous a reçu récemment':'';return `<button data-voy="${p.id}"${bl?' disabled':''}><b>${esc(p.pays)} · ${esc(p.chef)}</b><span>${esc(p.titre)} · ${bl||(v>=1?'accueil chaleureux : stature +5':v<0?'accueil froid : stature +1':'accueil neutre : stature +3')}</span></button>`}).join('')}</div>${cancel}`}
 if(m.k==='pers')return persModal(m);
 if(m.k==='red')return redModal(m);
 if(m.k==='pro')return proModal(m);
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
 const paper=s.queue&&s.queue[0]&&s.queue[0].k==='une'&&s.phase==='play'&&!(s.modal&&['saves','reset','aide'].includes(s.modal.k));
 ov.innerHTML=mh?`<div class="dlg${paper?' paper':''}" role="dialog" aria-modal="true">${mh}</div>`:'';
 ov.classList.toggle('on',!!mh);
 if(mh){const d=ov.querySelector('.dlg');if(d)d.scrollTop=0;const b=ov.querySelector('button:not([disabled])');if(b)b.focus({preventScroll:true})}
 if(histRO){histRO.disconnect();histRO=null}
 const h=document.getElementById('hist');if(h&&typeof ResizeObserver!=='undefined'){histRO=new ResizeObserver(()=>drawHist(h));histRO.observe(h)}
 const cal=document.querySelector&&document.querySelector('.cal');if(cal){const c=cal.querySelector('.now');if(c)cal.scrollLeft=c.offsetLeft-cal.clientWidth/2+c.offsetWidth/2}
 try{localStorage.setItem(K,JSON.stringify(s))}catch(e){}
}
function top0(){try{window.scrollTo(0,0)}catch(e){}}

document.addEventListener('click',e=>{
 const tile=e.target.closest&&e.target.closest('[data-reg]');
 if(tile&&s&&s.phase==='play'){const t=tile.dataset;s.sel=t.reg;s.msel=t.vil?{t:'vil',id:t.vil}:t.dep?{t:'dep',id:t.dep}:{t:'reg',id:t.reg};tutoAdv(1);render();return}
 const b=e.target.closest&&e.target.closest('button');if(!b||b.disabled||!s)return;const d=b.dataset;
 if(d.zsel){s.sel=d.zsel;render();return}
 if(d.calw!=null){const w=+d.calw;s.tab='qg';s.agw=w===s.week?null:w;s.modal=null;render();top0();return}
 if(d.tab){s.tab=d.tab;s.agw=null;s.modal=null;render();top0();return}
 if(d.day!=null){const i=+d.day,full=(s.agenda||[]).some(x=>x.w===s.week&&x.d===i);s.pday=full||s.pday===i?null:i}
 else if('mapt' in d){s.mapOpen=!s.mapOpen}
 else if(d.act){doAct(d.act);if(s.ap<FREE_A)tutoAdv(3)}
 else if(d.why){s.modal={k:'why',id:d.why};tutoAdv(2)}
 else if(d.tuto){s.tuto=d.tuto==='skip'||s.tuto>=TUTO.length-1?null:s.tuto+1;if(s.tuto!=null)s.tab=tutoTab(s.tuto)}
 else if(d.union)doUnion(d.union);
 else if(d.pers){s.modal={k:'pers',id:d.pers}}
 else if(d.loi){if(d.lop==='red'){if(!loiWhy(d.loi,'red'))s.modal={k:'red',id:d.loi,cfg:isNL(d.loi)?loiCfg0(d.loi):undefined}}else doLoi(d.loi,d.lop)}
 else if(d.red){if(s.modal&&s.modal.k==='red')doLoi(s.modal.id,'red',d.red,s.modal.cfg)}
 else if(d.lnull){if(s.modal&&s.modal.cfg)s.modal.cfg[d.lnull]=null}
 else if(d.prok){const dr=(s.pdr||{})[d.prok];if(dr)s.modal={k:'pro',d:d.prok,m:dr.m,c:dr.k}}
 else if(d.prdx){if(s.pdr)delete s.pdr[d.prdx]}
 else if(d.prrm){s.modal={k:'pro',d:d.prrm,m:null,c:-1}}
 else if('proyes' in d&&s.modal&&s.modal.k==='pro'){const M=s.modal;doPro(M.d,M.m,M.c);if(!s.modal&&s.pdr)delete s.pdr[M.d]}
 else if(d.pop){if(s.modal&&s.modal.k==='pers')doPers(s.modal.id,d.pop)}
 else if('tbmore' in d){tbSt().n+=30}
 else if('saves' in d){s.modal={k:'saves'}}
 else if('aide' in d){s.modal={k:'aide'}}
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
 else if(d.pp&&s.modal&&s.modal.k==='par'){s.modal.p[d.pp]=+d.pv}
 else if('parok' in d&&s.modal&&s.modal.k==='par'){doAct(s.modal.id,{...s.modal.p});if(s.ap<FREE_A)tutoAdv(3)}
 else if(d.voy)doVoyage(d.voy);
 else if(d.mm){if(['lead','me','parr'].includes(d.mm))s.mapMode=d.mm}
 else if(d.ms){if(['reg','dep'].includes(d.ms))s.mapScale=d.ms}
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
// glisser une action sur un jour de l'agenda (lot G)
const dayOf=e=>e.target&&e.target.closest?e.target.closest('[data-day]'):null;
document.addEventListener('dragstart',e=>{const t=e.target&&e.target.closest&&e.target.closest('[data-act]');if(!t||t.disabled||!e.dataTransfer)return;e.dataTransfer.setData('text/plain',t.dataset.act);e.dataTransfer.effectAllowed='move'});
document.addEventListener('dragover',e=>{const d=dayOf(e);if(d&&!d.classList.contains('full')){e.preventDefault();d.classList.add('over')}});
document.addEventListener('dragleave',e=>{const d=dayOf(e);if(d)d.classList.remove('over')});
document.addEventListener('drop',e=>{const d=dayOf(e);if(!d||!s||!e.dataTransfer)return;e.preventDefault();const id=e.dataTransfer.getData('text/plain');if(!id||!ACTS.some(a=>a.id===id))return;s.pday=+d.dataset.day;doAct(id);if(s.ap<FREE_A)tutoAdv(3);render()});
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
 else if(d.ligne){setLigne(d.ligne,t.value)}
 else if(d.pmes!=null){s.pdr=s.pdr||{};const pro=s.prog.pro[d.pmes];if(!t.value||!CUR[t.value])delete s.pdr[d.pmes];else s.pdr[d.pmes]={m:t.value,k:pro&&pro.m===t.value?pro.k:vigRef(t.value)}}
 else if(d.pk!=null){s.pdr=s.pdr||{};const c=s.pdr[d.pk]||s.prog.pro[d.pk];if(c)s.pdr[d.pk]={m:c.m,k:clamp(+t.value,0,CUR[c.m].crans.length-1)}}
 else if(d.lk!=null){if(s.modal&&s.modal.cfg&&CUR[d.lk])s.modal.cfg[d.lk]=clamp(+t.value,0,CUR[d.lk].crans.length-1)}
 else if(d.tbf){const T=tbSt();T[d.tbf]=t.value;T.n=30}
 else return;
 render();
});
document.addEventListener('input',e=>{
 const t=e.target;if(!s)return;
 if(t.dataset&&t.dataset.cm&&CUR[t.dataset.cm]){const l=CUR[t.dataset.cm].crans[+t.value]||'',b=t.closest('.cur');if(b){const p=b.querySelector('.pkl');if(p)p.textContent=l;b.classList.remove('off')}t.setAttribute('aria-valuetext',l);return}
 if(t.id==='catq'&&s.phase==='play'){catSt().q=t.value;render();const q=document.getElementById('catq');if(q){q.focus();q.setSelectionRange(q.value.length,q.value.length)}return}
 if(s.phase!=='setup')return;
 if(t.id==='nm'){s.setup.name=t.value;const p=document.getElementById('pname');if(p)p.textContent=t.value||'Alex Morel'}
 else if(t.id==='mv'){s.setup.mv=t.value;const p=document.getElementById('pparty');if(p)p.textContent=(t.value||'Nouvel Élan')+' · '+PROFILES.find(x=>x.id===s.setup.prof).name}
 try{localStorage.setItem(K,JSON.stringify(s))}catch(er){}
});

function boot(data){
 let st=data&&data.phase?data:null;
 if(!st){try{st=JSON.parse(localStorage.getItem(K)||'null')}catch(e){st=null}}
 s=st&&st.phase&&st.setup&&(st.phase==='setup'||st.v===4)?st:fresh();
 render();
 try{if(window.claude&&window.claude.hot&&window.claude.hot.snapshot)window.claude.hot.snapshot(()=>s)}catch(e){}
}
try{window.claude?.hot?.ready?window.claude.hot.ready(boot):boot(window.claude?.hot?.data??{})}catch(e){boot({})}
