// Élysée 2027 · moteur de simulation
let s=null;
const f1=n=>(Math.round(n*10)/10).toFixed(1).replace('.',',').replace('-','−');
const sg=n=>(n>=0?'+':'−')+f1(Math.abs(n));
const eur=m=>`${(Math.round(m*100)/100).toFixed(2).replace('.',',').replace('-','−')} M€`;
const R=Math.random,clamp=(v,a,b)=>Math.max(a,Math.min(b,v)),pick=a=>a[Math.floor(R()*a.length)],rint=n=>Math.floor(R()*n);
const shuffle=a=>{const b=[...a];for(let i=b.length-1;i>0;i--){const j=rint(i+1);[b[i],b[j]]=[b[j],b[i]]}return b};
const pObj=id=>PARTIES.find(p=>p.id===id),TH=id=>THEMES.find(t=>t.id===id),RG=id=>REGS.find(r=>r.id===id),SG=id=>SEGS.find(g=>g.id===id);
const COMP={};REGS.forEach(r=>{const raw=SEGS.map((g,i)=>g.w*r.m[i]),t=raw.reduce((a,b)=>a+b,0);COMP[r.id]={};SEGS.forEach((g,i)=>COMP[r.id][g.id]=raw[i]/t)});
const match=(p,pref)=>p==null?0:1-Math.abs(p-pref)/2;
const nullPos=()=>{const o={};THEMES.forEach(t=>o[t.id]=null);return o};

// ===== Programme de mesures (SPEC-mesures §2, §3, §6) =====
// Réglages de jeu (calibrés avec tools/, voir CLAUDE.md) : ce ne sont pas des données réelles.
const ALPHA=.047,BETA=.02,GAMMA=.15;
const COUT_SOCLE={marqueur:{pour:-.6,contre:2.5,nul:.8},favorable:{pour:-.4,contre:.8,nul:0},indifferent:{pour:0,contre:0,nul:0},defavorable:{pour:.8,contre:-.2,nul:0},ligne_rouge:{pour:2.5,contre:-.4,nul:0}};
// crédibilité de la « propriété » d'une mesure ; pour une opposition, on lit le statut à l'envers (s'opposer à sa ligne rouge est crédible)
const PROP={marqueur:1,favorable:1,indifferent:.7,defavorable:.4,ligne_rouge:.4};
const PROP_CONTRE={ligne_rouge:1,defavorable:1,indifferent:.7,favorable:.4,marqueur:.4};
const SENS_BUDGET={cad:1.2,ret:1,ind:.9,int:.7,pop:.4,jeu:.3};
const MIDX={};MES.forEach(m=>MIDX[m.id]=m);
const PJ=m=>m.parametres_jeu;
const STATUT_L={marqueur:'Marqueur de votre camp',favorable:'Favorable',indifferent:'Indifférent',defavorable:'Défavorable',ligne_rouge:'Ligne rouge'};
const campOf=k=>k.me?s.me.camp:k.party;
const statut=(camp,id)=>(MIDX[id]&&PJ(MIDX[id]).accueil_par_camp[camp])||'indifferent';
const progOf=k=>k.me?s.prog:k.prog;
const progIds=(prog,p)=>Object.keys(prog.pos).filter(id=>prog.pos[id]===p);
function initProg(camp,mov){const pos={};MES.forEach(m=>{const st=mov?null:PJ(m).accueil_par_camp[camp];pos[m.id]=st==='marqueur'?'pour':st==='ligne_rouge'?'contre':null});return {pos,hist:{},phare:[],credibilite:60}}
// chiffrage : tout chiffre vient de data/*.json (solde_md, déficit 2027, conversion en points de PIB)
const indic=id=>{for(const sec of FP.sections)for(const i of sec.indicateurs)if(i.id===id)return i;return null};
const PT_PIB=()=>FP.meta.conversion_utile['1_pt_PIB_en_Md€'];
const DEF_BASE=()=>indic('deficit_public_2027').valeur;
const isInvest=m=>/investissement total/.test(m.budget.nature||'');
const annual=m=>isInvest(m)?10:1; // un investissement total est annualisé sur 10 ans
const INSTITUTS=[{id:'turgot',c:'Turgot',l:'Institut Turgot',b:'libéral',h:'retient l’hypothèse la plus coûteuse pour les dépenses et la moins rentable pour les recettes'},{id:'obs',c:'Observatoire',l:'Observatoire des comptes sociaux',b:'de gauche',h:'retient l’hypothèse la moins coûteuse pour les dépenses et la plus rentable pour les recettes'},{id:'comite',c:'Comité',l:'Comité indépendant de chiffrage',b:'neutre',h:'retient l’estimation centrale'}];
function mSolde(m,how){const sm=m.budget.solde_md,v=[sm.bas,sm.central,sm.haut];let x;
 if(how==='min'||how==='max')x=how==='min'?Math.min(...v):Math.max(...v);
 else if(how==='turgot'||how==='obs'){x=m.budget.sens==='economie'||m.budget.sens==='neutre'?sm.central:how==='turgot'?Math.min(...v):Math.max(...v)}
 else x=sm.central;
 return x/annual(m)}
function solde(prog,how){let t=0;for(const id in prog.pos)if(prog.pos[id]==='pour'&&MIDX[id])t+=mSolde(MIDX[id],how);return t}
const deficitOf=sol=>DEF_BASE()-sol/PT_PIB();
const NOTES=['A','B','C','D','E'];
const noteOf=d=>d<=4?'A':d<=4.8?'B':d<=5.5?'C':d<=6.5?'D':'E';
function chiffrage(prog){
 const r={};INSTITUTS.forEach(I=>{const sol=solde(prog,I.id==='comite'?'central':I.id),d=deficitOf(sol);r[I.id]={sol,d,note:noteOf(d)}});
 const ds=INSTITUTS.map(I=>r[I.id].d);r.ecart=Math.max(...ds)-Math.min(...ds);
 r.cred=clamp(60+8*(2-NOTES.indexOf(r.comite.note))+(r.ecart<=.4?5:0),0,100);
 r.sol=r.comite.sol;r.def=r.comite.d;r.bas=solde(prog,'min');r.haut=solde(prog,'max');return r}
const sal=t=>(s&&s.saillance&&s.saillance[t])||1;
// rendement décroissant du programme (lot D, 60 mesures) : le gain d'un segment sur le programme de départ (attrait + socle)
// est linéaire jusqu'à G_KNEE puis logarithmique ; empêche d'empiler les promesses
const G_KNEE=.15,G_SAT=.15,gSat=x=>x<=G_KNEE?x:G_KNEE+G_SAT*Math.log(1+(x-G_KNEE)/G_SAT);
// trois termes par segment : attrait des mesures (A), réaction du socle (So), crédibilité budgétaire (C)
function progTerms(k,prog,cred,noSal){
 const camp=campOf(k),A={},So={},C={},mov=k.party==='mov';SEGS.forEach(g=>A[g.id]=0);
 let mS0=0;SEGS.forEach(g=>mS0+=k.S0[g.id]);mS0/=SEGS.length;let so=0;
 for(const id in prog.pos){const p=prog.pos[id],m=MIDX[id];if(!m)continue;const st=statut(camp,id);
  if(p){const mult=ALPHA*(noSal?1:sal(m.theme))*(prog.phare.includes(id)?1.4:1)*(p==='pour'?PROP[st]:-.6*PROP_CONTRE[st]),es=PJ(m).effet_segments;
   for(const g of SEGS)A[g.id]+=mult*es[g.id];so+=COUT_SOCLE[st][p]}
  else if(!mov)so+=COUT_SOCLE[st].nul}
 for(const g of SEGS){So[g.id]=-BETA*(k.S0[g.id]/mS0)*so;C[g.id]=GAMMA*(cred-60)/40*SENS_BUDGET[g.id]}
 return {A,So,C}}
// les termes sont comptés par rapport au programme de départ (comme l'ancien dS) : les sondages initiaux restent ceux calibrés pour la V2
function setBase(k){const p=progOf(k);k.base=progTerms(k,p,p.credibilite,true)}
// flou : un mouvement avec moins de 5 positions à partir de la semaine 6
const flouM=(k,prog)=>k.party==='mov'&&s.week>=6?.03*Math.max(0,5-Object.values(prog.pos).filter(Boolean).length):0;
// positions dérivées sur les 8 axes historiques (carte des positions, second tour, attaques)
// pour une IA, la ligne historique de son parti compte comme AX_ANCHOR mesures : ses électeurs la situent d'abord par son camp
const AX_ANCHOR=2;
function axisPos(k,prog){
 const P=k.party==='mov'?null:pObj(k.party),anc=!k.me&&P?AX_ANCHOR:0,sum={},w={};
 for(const id in prog.pos){const p=prog.pos[id];if(!p||!MIDX[id])continue;const ax=PJ(MIDX[id]).axe;if(!ax||!TH(ax.theme))continue;
  const ww=prog.phare.includes(id)?1.5:1;sum[ax.theme]=(sum[ax.theme]||0)+ww*(p==='pour'?ax.position:-ax.position);w[ax.theme]=(w[ax.theme]||0)+ww}
 const o={};THEMES.forEach(t=>{const W=(w[t.id]||0)+(P?anc:0);o[t.id]=w[t.id]?clamp(Math.round(((sum[t.id]||0)+(P?anc*P.pos[t.id]:0))/W),-2,2):P?P.pos[t.id]:null});return o}
function progChanged(k){const p=progOf(k);p.credibilite=chiffrage(p).cred;k.pos=axisPos(k,p)}
const wkDate=i=>new Date(START[0],START[1],START[2]+7*i);
const fmtD=d=>d.toLocaleDateString('fr-FR',{day:'numeric',month:'long'});
const wk=i=>fmtD(wkDate(i));
const pName=id=>id==='mov'?(s.setup.mv||'Nouvel Élan'):id==='div'?'Divers':pObj(id).name;
const lt=r=>s.lts.find(l=>l.role===r);
const c=r=>{const l=lt(r);return l?l.comp+(l.spec===r?1:0):0};
const LT=id=>s.lts.find(l=>l.id===id);
const eff=()=>(1+.06*c('dir'))*(s.P&&s.P.nat.me<12?1.3:1);
const tvf=()=>TREVE.includes(s.week)?.5:1;
const actives=()=>[s.me,...s.ai.filter(a=>!a.out),s.div];
const cand=id=>id==='me'?s.me:id==='div'?s.div:s.ai.find(a=>a.id===id);
const freePosts=()=>POSTS.filter(p=>!s.promises[p.id]);
const inPrim=()=>!!(s.prim&&s.prim.res==null);
const dist=(a,b)=>Math.abs(a-b)/1.8;
const addLog=t=>{s.log.unshift({w:s.week,t});s.log=s.log.slice(0,120)};
const wl=t=>{s.wlog.push(t);addLog(t)};
const feed=(t,big)=>{s.feed.push({t,big:!!big});if(big)wev(t)};
// faits marquants de la semaine, repérés sur la courbe des intentions de vote
const wev=t=>{(s.wev=s.wev||[]).push(String(t).slice(0,140))};
const LV=()=>LEVELS.find(l=>l.id===((s&&s.setup&&s.setup.lvl)||'nor'))||LEVELS[1];

const LV0=su=>LEVELS.find(l=>l.id===su.lvl)||LEVELS[1];
// camp de référence d'un mouvement (accueil des mesures) : déduit de l'orientation
const oriCamp=x=>x<0?'pps':x>0?'soc':'cap';
// Personnalité des IA (SPEC §10.4) : agressivité, constance, populisme, entre 0 et 1, tirés autour de la base du parti.
const TRAITS0={rip:{agr:.6,con:.65,pop:.6},tc:{agr:.3,con:.7,pop:.3},pps:{agr:.35,con:.6,pop:.3},cap:{agr:.4,con:.55,pop:.25},soc:{agr:.45,con:.65,pop:.35},fs:{agr:.55,con:.7,pop:.65}};
const TRAIT_L={agr:'Agressivité',con:'Constance',pop:'Populisme'};
function mkTraits(p){const b=TRAITS0[p.id]||{agr:p.aggr,con:.6,pop:.4},o={};for(const x in b)o[x]=+clamp(b[x]+(R()-.5)*.3,.05,.95).toFixed(2);return o}
function mkCand(p){const tr=mkTraits(p);const k={tr,dette:0,id:p.id,name:p.cand,party:p.id,col:p.col,x:p.x,img:p.img,not:p.not,elan:0,pos:null,S0:{...p.S0},segB:{},regB:{},aggr:tr.agr,grudge:0,out:false,flips:0,prog:initProg(p.id,false),nextAdd:2+rint(2),nextPhare:2+rint(3)};
 k.prog.credibilite=chiffrage(k.prog).cred;k.pos=axisPos(k,k.prog);setBase(k);return k}
function newGame(su){
 const pr=PROFILES.find(p=>p.id===su.prof),mov=su.party==='mov',P=mov?null:pObj(su.party),ori=ORIS.find(o=>o.x===su.ori)||ORIS[1];
 const S0={};SEGS.forEach(g=>{S0[g.id]=(mov?.03+(ori.tw[g.id]||0):P.S0[g.id])*(pr.tw[g.id]||1)});
 const me={id:'me',me:true,name:(su.name||'').trim()||'Alex Morel',party:su.party,camp:mov?oriCamp(ori.x):su.party,col:mov?MOVCOL:P.col,x:mov?su.ori:P.x,img:pr.img+(mov?5:0),not:pr.not,elan:0,
  pos:null,S0,segB:{},regB:{},flips:0,home:null};
 if(pr.id==='mai')me.home=mov?'ara':[...REGS].filter(r=>!['om','cor'].includes(r.id)).sort((a,b)=>(b.lean[su.party]||0)-(a.lean[su.party]||0))[0].id;
 const nm=shuffle(NAMES);
 const lts=[0,1,2].map(i=>({id:'l'+i,name:nm[i],comp:2+rint(3),loy:2+rint(4),amb:1+rint(5),spec:ROLES[rint(6)].id,role:['dir','pp','elus'][i],prom:false,rival:null}));
 if(R()<.6){lts[0].rival='l2';lts[2].rival='l0'}
 s={v:3,phase:'play',tab:'qg',setup:{...su},week:0,ap:3,sl:{me:1,eq:1,pa:1},pt:initPt(su),pv:initPv(),missions:[],mdone:[],energy:100,me,ai:PARTIES.filter(p=>p.id!==su.party).map(mkCand),
  prog:initProg(me.camp,mov),saillance:Object.fromEntries(MTHEMES.map(t=>[t,1])),evth:{},fict:{},cat:{th:'',ty:'',vue:'tous',q:'',open:null},
  div:{id:'div',name:'Petits candidats',party:'div',col:DIVCOL,x:0,img:50,not:60,elan:0,pos:null,S0:{...DIVS0},segB:{},regB:{}},
  st:{cash:Math.max(.2,(mov?1.2:P.cash)+pr.cash+LV0(su).cash),spent:0,debt:0,loans:0,mil:mov?3:P.mil,parr:Math.max(0,(mov?0:P.parr)+pr.parr)},
  prim:mov?null:{rival:P.cand,me:pr.interne,res:null},lts,recruits:RECRUITS.map(r=>r.id),promises:{},rallied:[],
  log:[],wlog:[],feed:[],pend:[],hist:[],queue:[],modal:null,used:[],flags:{},sel:me.home||'idf',mapMode:'lead',P:null,prev:null,r1:null,r2:null,fin:null};
 s.prog.credibilite=chiffrage(s.prog).cred;me.pos=axisPos(me,s.prog);setBase(me);
 s.tuto=su.tuto===false?null:0;polls();s.flags.nat0=s.P.nat.me;snap();newMissions();
 addLog(mov?`${me.name} lance son mouvement, ${pName('mov')}.`:`${me.name} se déclare candidat·e à la primaire de ${P.name}, face à ${P.cand}.`);
}

// alt : programme alternatif du joueur ({pos, phare}) pour les aperçus ; altImg : image alternative (coût d'un revirement)
function compute(alt,altImg){
 const cs=actives(),me=s.me;
 const fk={};cs.forEach(k=>fk[k.id]=outsider(k));const mb=mairesB();
 const base=cs.map(k=>{const o={},f=fk[k.id];let T=null,pr=null;
  if(k.id!=='div'){pr=k.me&&alt?alt:progOf(k);T=progTerms(k,pr,k.me&&alt?chiffrage(alt).cred:pr.credibilite)}
  const img=k.me&&altImg!=null?altImg:k.img;
  for(const g of SEGS){let u=Math.log(Math.max(1e-4,k.S0[g.id])),d=0;
  if(T)d+=gSat(T.A[g.id]-k.base.A[g.id]+T.So[g.id]-k.base.So[g.id])+T.C[g.id]-k.base.C[g.id];
  d+=.04*k.elan+(k.segB[g.id]||0)+.6*(img-50)/100+.5*Math.log((k.not+20)/80);
  if(k.me)d+=LV().me-flouM(k,pr);o[g.id]=u+f*d}return o});
 const nat={},seg={},reg={},ST={};let NT=0;
 cs.forEach(k=>{nat[k.id]=0;seg[k.id]={};reg[k.id]={};SEGS.forEach(g=>seg[k.id][g.id]=0)});SEGS.forEach(g=>ST[g.id]=0);
 for(const r of REGS){const rv={};let RT=0;cs.forEach(k=>rv[k.id]=0);
  for(const g of SEGS){
   const us=cs.map((k,i)=>base[i][g.id]+fk[k.id]*(k.regB[r.id]||0)+(r.lean[k.party]||0)+(k.me&&k.home===r.id?.2:0)+((mb[k.id]||{})[r.id]||0));
   const mx=Math.max(...us),ex=us.map(u=>Math.exp(u-mx)),t=ex.reduce((a,b)=>a+b,0);
   const Wp=r.pop*COMP[r.id][g.id],W=Wp*g.t;
   cs.forEach((k,i)=>{const sh=ex[i]/t;nat[k.id]+=W*sh;seg[k.id][g.id]+=Wp*sh;rv[k.id]+=W*sh});
   NT+=W;ST[g.id]+=Wp;RT+=W}
  cs.forEach(k=>reg[k.id][r.id]=rv[k.id]/RT*100)}
 cs.forEach(k=>{nat[k.id]=nat[k.id]/NT*100;SEGS.forEach(g=>seg[k.id][g.id]=seg[k.id][g.id]/ST[g.id]*100)});
 return {nat,seg,reg};
}
// rendement décroissant : les leviers de campagne pèsent plus pour un petit candidat que pour un gros
function outsider(k){if(k.id==='div')return 1;let m=0;SEGS.forEach(g=>m+=g.w*k.S0[g.id]);return clamp(Math.sqrt(.16/m),.75,2)}
function polls(){s.P=compute()}
// Instituts fictifs : bruit fixé pour la semaine (tiré au lundi), biais de méthode sur les segments.
function sondNoise(){const g=()=>{let u=0;for(let i=0;i<6;i++)u+=R();return (u-3)*Math.SQRT2};s.sondN=Object.fromEntries(SONDEURS.map(I=>[I.id,Object.fromEntries(actives().map(k=>[k.id,+(1+I.sd*g()).toFixed(3)]))]))}
function sondages(){const P=s.P,cs=actives(),N=s.sondN||{};return SONDEURS.map(I=>{const v={};let t=0;cs.forEach(k=>{let x=0;SEGS.forEach(g=>x+=g.w*g.t*(I.b[g.id]||1)*((P.seg[k.id]||{})[g.id]||0));x*=((N[I.id]||{})[k.id]||1);v[k.id]=x;t+=x});for(const k in v)v[k]=t?v[k]/t*100:0;return {I,v}})}
function sondMoy(id='me'){const L=sondages().map(x=>x.v[id]||0);return {m:L.reduce((a,b)=>a+b,0)/L.length,lo:Math.min(...L),hi:Math.max(...L)}}
function snap(){if(s.phase==='play')sondNoise();s.prev={nat:{...s.P.nat},seg:JSON.parse(JSON.stringify(s.P.seg)),img:s.me.img,not:s.me.not,cash:s.st.cash};const H={w:s.week,nat:{...s.P.nat},img:Math.round(s.me.img),cash:+s.st.cash.toFixed(2),parr:s.st.parr};if(s.pv)H.cote=Math.round(s.pv.cote);if(s.phase==='play'&&s.sondN){const M=sondMoy();H.lo=+M.lo.toFixed(1);H.hi=+M.hi.toFixed(1)}if(s.wev&&s.wev.length)H.ev=s.wev.slice(0,4);s.wev=[];s.hist.push(H)}
// leviers : contribution moyenne de chaque facteur à votre attractivité
function levers(){
 const L=leversRaw(),f=outsider(s.me);return L.map(x=>({...x,v:x.v*f}))}
function leversRaw(){
 const me=s.me,T=progTerms(me,s.prog,s.prog.credibilite);let A=0,So=0,C=0,terr=0,reg=0;
 SEGS.forEach(g=>{A+=g.w*(T.A[g.id]-me.base.A[g.id]);So+=g.w*(T.So[g.id]-me.base.So[g.id]);C+=g.w*(T.C[g.id]-me.base.C[g.id]);terr+=g.w*(me.segB[g.id]||0)});
 REGS.forEach(r=>reg+=(me.regB[r.id]||0)*r.pop/67.5);
 return [
  {l:'Dynamique de campagne',v:.04*me.elan,h:'Monte avec vos actions, retombe chaque semaine'},
  {l:'Image',v:.6*(me.img-50)/100,h:'Scandales, gaffes et revirements la font baisser'},
  {l:'Notoriété',v:.5*Math.log((me.not+20)/80),h:'Télévision, meetings, numérique'},
  {l:'Programme',v:A-flouM(me,s.prog),h:me.party==='mov'?'Ce que vos mesures rapportent dans chaque catégorie, moins la pénalité de flou':'Ce que vos mesures rapportent par rapport au programme de départ de votre camp'},
  {l:'Réaction de votre socle',v:So,h:'Vos électeurs attendent les mesures marqueurs de votre camp et refusent ses lignes rouges'},
  {l:'Crédibilité budgétaire',v:C,h:'Le chiffrage de votre programme rassure ou inquiète, surtout cadres et retraités'},
  {l:'Terrain (segments et régions)',v:terr+reg,h:'Déplacements ciblés et meetings, s’estompe avec le temps'},
  ...(LV().me?[{l:'Niveau de difficulté',v:LV().me,h:`Niveau « ${LV().l} » choisi au lancement`}]:[])];
}

const decay=k=>{for(const o of [k.segB,k.regB])for(const x in o){o[x]*=.75;if(Math.abs(o[x])<.005)delete o[x]}};
const spend=m=>{s.st.cash-=m;s.st.spent+=m};
const gaffeP=()=>clamp(.24-.04*c('pp')+(s.energy<35?.15:0)+LV().gaffe-((s.flags.prep||0)>=s.week?.1:0),.03,.5);
const pole=(t,v)=>v<0?t.a:v>0?t.b:`une ligne d’équilibre sur « ${t.l} »`;
const posLabel=(t,v)=>v==null?'Pas encore de position':v===-2?t.a:v===-1?`Plutôt : ${t.a.charAt(0).toLowerCase()+t.a.slice(1)}`:v===0?'Position d’équilibre':v===1?`Plutôt : ${t.b.charAt(0).toLowerCase()+t.b.slice(1)}`:t.b;

// ===== Trois créneaux par semaine (lot B) : le candidat, son équipe, son parti =====
const SLOTS=[{id:'me',l:'Vous',d:'Ce que vous faites en personne'},{id:'eq',l:'Votre équipe',d:'Plus efficace avec des lieutenants compétents et loyaux'},{id:'pa',l:'Votre parti',d:'Plus efficace si le parti est en bonne santé'}];
const SLOT_OF={maire:'me',fede:'me',meet:'me',visit:'me',tv:'me',itw:'me',attack:'me',rest:'me',spot:'eq',fonds:'eq',maires:'eq',recruit:'eq',rally:'eq',pret:'eq',union:'pa',conv:'pa'};
const slotsOf=a=>a.sl?[].concat(a.sl):[SLOT_OF[a.id]||'me'];
const freeSlot=a=>slotsOf(a).find(x=>((s.sl||{})[x]||0)>0);
const syncAp=()=>{s.ap=(s.sl.me||0)+(s.sl.eq||0)+(s.sl.pa||0)};
// santé du parti : militants, unité, trésorerie du parti, élus locaux
function initPt(su){const mov=su.party==='mov',P=mov?null:pObj(su.party);return mov?{cash:.1,unite:85,elus:0,form:0,univ:-99}:{cash:+(P.cash*.5).toFixed(2),unite:62+rint(14),elus:Math.round(P.parr*1.4),form:0,univ:-99}}
const sante=()=>{const p=s.pt;return Math.round(35*Math.min(1,s.st.mil/14)+25*p.unite/100+20*Math.min(1,p.cash/2.5)+20*Math.min(1,p.elus/500))};
const pf=()=>.55+.45*sante()/100;
const avgLoy=()=>s.lts.length?s.lts.reduce((a,l)=>a+l.loy,0)/s.lts.length:2;
// une action d'équipe peut échouer : rôle compétent et équipe loyale limitent le risque
const teamFail=role=>clamp(.22-.035*c(role)-.04*(avgLoy()-3),.03,.4);
const unite=d=>{if(s.pt)s.pt.unite=clamp(s.pt.unite+d,0,100)};
// ===== Territoires (lot E) : parrainages par département, maires des grandes villes =====
const TER=typeof TERRITOIRES!=='undefined'?TERRITOIRES:{departements:[],villes:[],atouts:[],secteurs:[]};
const DEPS=TER.departements,DEPX={};DEPS.forEach(d=>DEPX[d.code]=d);
const PARR_N=500,PARR_DEP=30,PARR_MAX=50;
function parrD(){if(!s.parrD){s.parrD={};const n=s.st.parr;s.st.parr=0;if(n>0)addParr(n)}return s.parrD}
// n signatures réparties entre départements : selon le nombre de communes et l'implantation du parti ; opt.reg cible une région, opt.dep un département
function addParr(n,opt){opt=opt||{};n=Math.round(n);const D=parrD();
 if(n<0){const f=Math.max(0,1+n/Math.max(1,s.st.parr));let tot=0;for(const c in D){D[c]=Math.floor(D[c]*f);tot+=D[c]}s.st.parr=tot;return}
 const pa=s.me.party,wt=d=>Math.pow(d.communes,.8)*Math.exp(1.5*((RG(d.region).lean||{})[pa]||0)),one=L=>{let W=0;const w=L.map(d=>{const x=wt(d)*((D[d.code]||0)>=PARR_MAX?.12:1);W+=x;return x});let u=R()*W,j=0;while(j<L.length-1&&(u-=w[j])>0)j++;return L[j]};
 const RL=opt.reg?DEPS.filter(d=>d.region===opt.reg):null;
 // une tournée ciblée rapporte 85 % de ses signatures dans la région choisie
 // les départements déjà à 50 sont évités : une région saturée renvoie la tournée vers le reste du pays
 for(let i=0;i<n;i++){const RO=RL&&RL.filter(d=>(D[d.code]||0)<PARR_MAX);const d=opt.dep&&DEPX[opt.dep]?DEPX[opt.dep]:one(RO&&RO.length&&R()<.85?RO:DEPS);D[d.code]=(D[d.code]||0)+1}
 s.st.parr+=n}
// règle réelle : au moins 30 départements, au plus 50 signatures comptées par département
function parrV(){const D=parrD();let valid=0,deps=0,over=0;for(const c in D){const n=D[c];if(n>0)deps++;valid+=Math.min(n,PARR_MAX);if(n>PARR_MAX)over+=n-PARR_MAX}return {valid,deps,over,tot:s.st.parr}}
const parrOK=()=>{const v=parrV();return v.valid>=PARR_N&&v.deps>=PARR_DEP};
const VILLES=TER.villes.map(v=>Object.assign({},v,MAIRES[v.id]||{party:'div',maire:'Maire sans étiquette'},{reg:(DEPX[v.dep]||{}).region,poids:clamp(v.population/600000,.3,1)}));
const VX=id=>VILLES.find(v=>v.id===id);
function maires(){if(!s.maires){s.maires={};for(const v of VILLES){const k=v.party===s.me.party?'me':(s.ai.find(a=>a.party===v.party&&!a.out)||{}).id||null;s.maires[v.id]={sup:k,cd:0}}}return s.maires}
const nMaires=()=>VILLES.filter(v=>maires()[v.id].sup==='me').length;
// un candidat retiré : ses maires suivent celui qu'il soutient
function maireSync(){const M=maires();for(const v of VILLES){const m=M[v.id];if(!m.sup||m.sup==='me')continue;const k=cand(m.sup);if(k&&!k.out)continue;m.sup=k&&k.toMe?'me':k&&k.allied?k.allied.by:null}
 // un maire libre peut rejoindre un candidat proche bien placé
 if(R()<.1*LV().ai){const L=VILLES.filter(v=>!M[v.id].sup);if(L.length){const v=pick(L),cs=s.ai.filter(a=>!a.out).sort((a,b)=>s.P.nat[b.id]-s.P.nat[a.id]).slice(0,3);const vx=v.party==='div'?0:pObj(v.party).x;const k=cs.sort((a,b)=>Math.abs(a.x-vx)-Math.abs(b.x-vx))[0];if(k){M[v.id].sup=k.id;feed(`${v.maire}, maire de ${v.nom}, soutient ${k.name}.`)}}}}
// bonus régional des maires : utilité ajoutée dans la région de la ville
const MAIRE_W=.08;
function mairesB(){const o={};if(!s.maires)return o;for(const v of VILLES){const k=s.maires[v.id].sup;if(!k)continue;(o[k]=o[k]||{})[v.reg]=((o[k]||{})[v.reg]||0)+MAIRE_W*v.poids}return o}
function maireChance(v){const m=maires()[v.id];if(m.sup==='me')return 0;const d=v.party==='div'?.25:dist(pObj(v.party).x,s.me.x);
 let p=.62-1.1*d+(s.P.nat.me-15)/45+.04*c('elus');if(m.sup){const k=cand(m.sup);p-=.25+((s.P.nat[k.id]||0)-s.P.nat.me)/50}return clamp(p,.03,.85)}
function doMaire(id){const a=ACTS.find(x=>x.id==='maire'),v=VX(id),m=v&&maires()[id];if(!v||why(a)||m.sup==='me'||m.cd>s.week)return;pay(a);
 if(R()<maireChance(v)){const prev=m.sup;m.sup='me';let txt=`${v.maire}, maire de ${v.nom}, vous apporte son soutien${prev?` (il soutenait ${cand(prev).name})`:''}.`;
  if(s.week<=DEADLINE){const n1=8+rint(8),n2=5+rint(6);addParr(n1,{dep:v.dep});addParr(n2,{reg:v.reg});txt+=` Son réseau d’élus : parrainages +${n1+n2}.`}
  if(prev&&prev!=='me'){const k=cand(prev);if(k&&k.grudge!=null)k.grudge++}
  wl(txt);feed(`${v.nom} : le maire rejoint ${s.me.name}.`,true)}
 else{m.cd=s.week+3;wl(`${v.maire}, maire de ${v.nom}, décline pour l’instant. Réessayez dans trois semaines.`)}
 s.modal=null;polls()}
// ===== Atouts et entreprises fictives (lot E) =====
const ATOUTS=TER.atouts||[],SECT=TER.secteurs||[],SECX=id=>SECT.find(x=>x.id===id),ENTX=id=>ENTREPRISES.find(e=>e.id===id);
const posV=p=>p==='pour'?1:p==='contre'?-1:0;
// avis d'une entreprise sur un programme : somme de ses attentes × positions (pour +1, contre −1)
function entOp(e,prog){prog=prog||s.prog;let v=0;for(const id in e.att)v+=e.att[id]*posV(prog.pos[id]);return v}
const ENT_SEUIL=2.5;
const deN=n=>/^[AEIOUYÂÉÈÊÎÔ]/i.test(n)?'d’'+n:'de '+n;
const entMes=id=>{const m=MIDX[id];return m?(s.prog.pos[id]==='contre'?`votre opposition à « ${m.titre} »`:`« ${m.titre} »`):''};
function entS(){if(!s.ent){s.ent={};ENTREPRISES.forEach(e=>s.ent[e.id]={cd:0})}return s.ent}
// la mesure qui pèse le plus dans l'avis (dans le sens de cet avis)
function entKey(e,sg){let b=null;for(const id in e.att){const x=e.att[id]*posV(s.prog.pos[id])*sg;if(x>0&&(!b||x>b.x))b={id,x}}return b&&b.id}
// au plus une prise de position de patron par semaine, six semaines d'écart pour une même entreprise
function entTurn(q){if(s.week<3||q.length>=2||R()>.4)return;const E=entS();
 const L=ENTREPRISES.map(e=>({e,v:entOp(e)})).filter(x=>Math.abs(x.v)>=ENT_SEUIL&&(E[x.e.id].cd||0)<=s.week);if(!L.length)return;
 const x=pick(L),sg=Math.sign(x.v);E[x.e.id].cd=s.week+6;q.push({k:'ev',id:sg>0?'patronok':'patronko',p:{e:x.e.id,m:entKey(x.e,sg)}})}
// ===== Missions (lot B) : objectifs à durée limitée, de campagne ou confiés par le parti =====
const SEGL=g=>SEGS.find(x=>x.id===g).l.toLowerCase();
const MISSIONS=[
 {id:'seg',src:'camp',init(){const P=s.P;let b=null;for(const g of SEGS){const me=P.seg.me[g.id];for(const a of s.ai.filter(a=>!a.out)){const d=P.seg[a.id][g.id]-me;if(d>0&&d<5&&(!b||d<b.d))b={g:g.id,a:a.id,d}}}return b&&{g:b.g,a:b.a}},
  t:p=>`Passer devant ${cand(p.a).name} chez les ${SEGL(p.g)}`,done:p=>cand(p.a).out||s.P.seg.me[p.g]>s.P.seg[p.a][p.g],pr:p=>cand(p.a).out||!s.P.seg[p.a]?'adversaire retiré':`vous ${f1(s.P.seg.me[p.g])} %, ${cand(p.a).name} ${f1(s.P.seg[p.a][p.g])} %`,rw:'cash'},
 {id:'theme',src:'camp',init(){const L=MTHEMES.filter(x=>sal(x)<1.25&&MES.some(m=>m.theme===x&&s.prog.pos[m.id]));return L.length?{t:pick(L)}:null},
  t:p=>`Mettre « ${MTH_L[p.t]} » au cœur du débat`,done:p=>sal(p.t)>=1.4,pr:p=>`poids ×${f1(sal(p.t))}, objectif ×1,4`,rw:'not'},
 {id:'parr',src:'camp',c:()=>s.week<=DEADLINE-3&&parrV().valid<480,init:()=>({n:Math.min(520,parrV().valid+110)}),
  t:p=>`Atteindre ${p.n} parrainages valables`,done:p=>parrV().valid>=p.n,pr:p=>`${parrV().valid} / ${p.n}`,rw:'mil'},
 {id:'deps',src:'camp',c:()=>s.week<=DEADLINE-3&&parrV().deps<26,init:()=>({n:PARR_DEP}),
  t:p=>`Des parrainages dans ${p.n} départements`,done:p=>parrV().deps>=p.n,pr:p=>`${parrV().deps} / ${p.n}`,rw:'mil'},
 {id:'maire',src:'camp',c:()=>nMaires()<VILLES.length,init:()=>({n:nMaires()+1}),
  t:()=>'Obtenir le soutien du maire d’une grande ville',done:p=>nMaires()>=p.n,pr:()=>`${nMaires()} maire${nMaires()>1?'s':''} avec vous`,rw:'not'},
 {id:'reg',src:'camp',init(){const R0=pick(REGS.filter(x=>!['om','cor'].includes(x.id)));return {r:R0.id,n:Math.round(s.P.reg.me[R0.id]+2)}},
  t:p=>`Atteindre ${p.n} % en ${RG(p.r).l}`,done:p=>s.P.reg.me[p.r]>=p.n,pr:p=>`${f1(s.P.reg.me[p.r])} %`,rw:'elan'},
 {id:'nat',src:'camp',init:()=>({n:+(s.P.nat.me+1.5).toFixed(1)}),
  t:p=>`Monter à ${f1(p.n)} % dans les sondages`,done:p=>s.P.nat.me>=p.n,pr:p=>`${f1(s.P.nat.me)} %`,rw:'cash'},
 {id:'img',src:'camp',c:()=>s.me.img<70,init:()=>({n:Math.round(s.me.img+5)}),
  t:p=>`Remonter votre image à ${p.n}`,done:p=>s.me.img>=p.n,pr:p=>`${Math.round(s.me.img)}`,rw:'lt'},
 {id:'mes',src:'camp',init(){const th=pick(MTHEMES.filter(x=>MES.filter(m=>m.theme===x&&!s.prog.pos[m.id]).length>=2));if(!th)return null;return {t:th,n:MES.filter(m=>m.theme===th&&s.prog.pos[m.id]).length+2}},
  t:p=>`Prendre position sur deux mesures de plus en « ${MTH_L[p.t]} »`,done:p=>MES.filter(m=>m.theme===p.t&&s.prog.pos[m.id]).length>=p.n,pr:p=>`${MES.filter(m=>m.theme===p.t&&s.prog.pos[m.id]).length} / ${p.n}`,rw:'not'},
 {id:'mil',src:'parti',init:()=>({n:+(s.st.mil+2).toFixed(1)}),
  t:p=>`Le bureau national veut ${Math.round(p.n*1000).toLocaleString('fr-FR')} militants`,done:p=>s.st.mil>=p.n,pr:p=>`${Math.round(s.st.mil*1000).toLocaleString('fr-FR')}`,rw:'unite'},
 {id:'unite',src:'parti',c:()=>s.pt.unite<70,init:()=>({n:Math.min(85,Math.round(s.pt.unite+10))}),
  t:p=>`Ressouder le parti : unité à ${p.n}`,done:p=>s.pt.unite>=p.n,pr:p=>`${Math.round(s.pt.unite)}`,rw:'pcash'},
 {id:'ligne',src:'parti',c:()=>s.me.party!=='mov',init:()=>({f:s.me.flips}),
  t:()=>'Tenir la ligne : aucun revirement jusqu’à l’échéance',done:null,end:p=>s.me.flips===p.f,pr:p=>s.me.flips===p.f?'aucun revirement':'revirement constaté',rw:'unite'}];
const RW={cash:{l:'+0,3 M€',f(){s.st.cash+=.3}},not:{l:'notoriété +3',f(){s.me.not=Math.min(100,s.me.not+3)}},mil:{l:'militants +1 000',f(){s.st.mil+=1}},elan:{l:'dynamique +1',f(){s.me.elan+=1}},
 lt:{l:'un lieutenant gagne en compétence',f(){const l=pick(s.lts.filter(l=>l.comp<5));if(l)l.comp++}},unite:{l:'unité du parti +6',f(){unite(6)}},pcash:{l:'trésorerie du parti +0,3 M€',f(){s.pt.cash+=.3}}};
const MIS=id=>MISSIONS.find(m=>m.id===id);
function newMissions(){if(!s.missions||s.week>TURNS-3)return;const want=s.week<=1?2:s.week%2===1?3:0;let k=0;
 while(s.missions.length<want&&k++<12){const pool=MISSIONS.filter(m=>!s.missions.some(x=>x.id===m.id)&&(!m.c||m.c())&&!(m.src==='parti'&&s.missions.some(x=>MIS(x.id).src==='parti')));if(!pool.length)return;
  const m=pick(pool),p=m.init();if(!p)continue;s.missions.push({id:m.id,p,until:s.week+3+rint(2),src:m.src})}}
function checkMissions(){if(!s.missions)return;const keep=[];
 for(const x of s.missions){const M=MIS(x.id);if(!M){continue}const T=M.t(x.p),ok=M.done?M.done(x.p):null;
  if(ok){RW[M.rw].f();wl(`Mission accomplie : ${T}. Récompense : ${RW[M.rw].l}.`);s.mdone.push({w:s.week,t:T,ok:1});continue}
  if(s.week>=x.until){const e=M.end?M.end(x.p):false;if(e){RW[M.rw].f();wl(`Mission accomplie : ${T}. Récompense : ${RW[M.rw].l}.`);s.mdone.push({w:s.week,t:T,ok:1})}
   else{let m=`Mission manquée : ${T}.`;if(x.src==='parti'){unite(-4);m+=' Le bureau national est déçu : unité −4.'}wl(m);s.mdone.push({w:s.week,t:T,ok:0})}continue}
  keep.push(x)}
 s.missions=keep}
// ===== Le pouvoir en place (lot C) : cote, décisions hebdomadaires, censure, propositions de loi =====
function initPv(){return {cote:PRES.cote0,hist:[],log:[],gouv:GOUV0.map(([id,l,n])=>({id,l,n})),pool:[...GOUV_POOL],ten:0,lastCens:-9,lastRem:0,chutes:0,dist:0,ppl:[],used:[]}}
const majC=()=>{const k=s.me.party===PRES.party?s.me:s.ai.find(a=>a.id===PRES.party);return k&&!k.out?k:null};
const pmName=()=>s.pv.gouv.find(g=>g.id==='pm').n;
function pvLog(t,c){s.pv.log.unshift({w:s.week,t,c});s.pv.log=s.pv.log.slice(0,14)}
function cote(d){s.pv.cote=clamp(s.pv.cote+d,12,62)}
function remanie(n,why){const ids=s.pv.gouv.filter(g=>g.id!=='pm').map(g=>g.id);for(let i=0;i<n&&s.pv.pool.length;i++){const pid=pick(ids),g=s.pv.gouv.find(x=>x.id===pid);const nn=s.pv.pool.splice(rint(s.pv.pool.length),1)[0];s.pv.pool.push(g.n);g.n=nn}s.pv.lastRem=s.week;pvLog(why||'Remaniement : trois ministres changent',2);cote(2)}
function newPm(){const g=s.pv.gouv.find(x=>x.id==='pm');const nn=s.pv.pool.splice(rint(s.pv.pool.length),1)[0];s.pv.pool.push(g.n);g.n=nn;remanie(3,`${nn} nommé·e Premier ministre`)}
// tour de l'exécutif, appelé chaque semaine dans endWeek
function execTurn(){const P=s.pv;if(!P)return;
 P.cote+=(PRES.cote0-P.cote)*.08+(R()-.5)*2;
 const pool=EXEC.filter(e=>!P.used.slice(-5).includes(e.id));const e=pick(pool);P.used.push(e.id);P.used=P.used.slice(-8);
 cote(e.c);if(e.th)for(const t in e.th)salAdd(t,e.th[t]);if(e.fx)fictMove(...e.fx);P.ten+=e.ten||0;
 let t=e.t;if(e.rem){remanie(1,'Un ministre démissionne et il est remplacé');t=e.t}
 pvLog(t,e.c);feed(`Exécutif : ${t}.`,Math.abs(e.c)>=3);
 const k=majC();if(k){const w=1-P.dist;k.elan+=w*(e.m+.03*(P.cote-32))*(k===s.me?eff():1)}
 if(P.cote<28)P.ten+=.4;
 if(P.cote<28&&s.week-P.lastRem>=8&&R()<.25)remanie(3);
 P.cote=clamp(P.cote,12,62);
 // propositions de loi arrivées en séance
 for(const x of P.ppl.filter(x=>x.res==null&&x.w<=s.week)){const r=pplVote(x.id);x.res=r.ok?1:0;x.pour=r.pour;x.contre=r.contre;
  if(r.ok){s.me.elan+=.6*eff();s.me.not=Math.min(100,s.me.not+2);s.me.img+=1;salAdd(MIDX[x.id].theme,.15);wl(`L’Assemblée adopte votre proposition de loi « ${MIDX[x.id].titre} » (${r.pour} pour, ${r.contre} contre) : image +1, notoriété +2.`);feed(`L’Assemblée adopte la proposition de loi « ${MIDX[x.id].titre} ».`,true)}
  else{s.me.elan+=.2*eff();wl(`L’Assemblée rejette votre proposition de loi « ${MIDX[x.id].titre} » (${r.pour} pour, ${r.contre} contre) : vous prenez date.`)}}
}
const VOTE_P={marqueur:.95,favorable:.7,indifferent:.2,defavorable:.06,ligne_rouge:.02};
// vote d'une mesure à l'Assemblée : chaque groupe suit l'accueil de son camp ; les non-inscrits se partagent
function pplVote(id){let pour=0,contre=0;for(const g in AN_SEATS){const n=AN_SEATS[g];if(g==='div'){const p=Math.round(n*(.3+.4*R()));pour+=p;contre+=Math.round((n-p)*.7);continue}
  if(g===s.me.party){pour+=n;continue}const st=statut(g,id),p=VOTE_P[st]??.3,v=R()<p;if(v)pour+=n;else if(st==='indifferent'&&R()<.6)continue;else contre+=n}
 return {pour,contre,ok:pour>contre}}
// motion de censure : chaque groupe d'opposition la vote selon sa distance à la majorité et la cote
function censureVote(meFor){const P=s.pv,cx=PARTIES.find(p=>p.id===PRES.party).x;let pour=0;
 for(const g in AN_SEATS){if(g===PRES.party)continue;const n=AN_SEATS[g];
  if(g===s.me.party){if(meFor)pour+=n;continue}
  if(g==='div'){pour+=Math.round(n*(.2+.3*R()));continue}
  const x=PARTIES.find(p=>p.id===g).x,p=clamp(.1+.75*Math.abs(x-cx)+(30-P.cote)*.03,.05,.95);if(R()<p)pour+=n}
 P.ten=0;P.lastCens=s.week;const ok=pour>=MAJ_ABS;
 if(ok){P.chutes++;const old=pmName();newPm();cote(3);salAdd('institutions',.35);const k=majC();if(k)k.elan-=2*(1-P.dist);pvLog(`Censure adoptée (${pour} voix) : le gouvernement ${old} tombe`,-3);feed(`La motion de censure est adoptée par ${pour} députés : le gouvernement tombe.`,true)}
 else{cote(1);pvLog(`Censure rejetée (${pour} voix sur ${MAJ_ABS} nécessaires)`,1);feed(`La motion de censure échoue : ${pour} voix, il en fallait ${MAJ_ABS}.`,true)}
 return {ok,pour}}
const censureDue=()=>s.pv&&s.pv.ten>=2&&s.pv.cote<34&&s.week-s.pv.lastCens>=6&&s.week<=TURNS-2&&R()<.4;
function migre(){if(!s||s.phase==='setup')return;parrD();maires();entS();if(!s.sl){s.sl={me:s.ap>0?1:0,eq:s.ap>1?1:0,pa:s.ap>2?1:0}}if(!s.pt)s.pt=initPt(s.setup);if(!s.missions)s.missions=[];if(!s.mdone)s.mdone=[];if(!s.pv)s.pv=initPv()}
const ACTS=[
 {id:'fede',t:'Tournée des fédérations',d:'Convaincre les militants qui voteront à la primaire.',cost:.03,en:10,only:()=>inPrim(),go(){const g=4+c('terr')*.8+c('elus')*.4;s.prim.me=clamp(s.prim.me+g,5,95);return `Tournée des fédérations : soutien interne +${f1(g)}.`}},
 {id:'conv',t:'Convention fondatrice',d:'Structurer le mouvement : adhérents, statuts, visibilité.',cost:.4,en:15,only:()=>s.me.party==='mov'&&s.week<4&&!s.flags.conv,go(){s.flags.conv=1;s.st.mil+=4;s.me.not=Math.min(100,s.me.not+4);s.me.elan+=1*eff();return 'Convention fondatrice réussie : militants +4 000, notoriété +4.'}},
 {id:'meet',t:'Meeting en région',d:'Grande salle dans la région choisie sur la carte.',cost:.3,en:15,go(){const r=RG(s.sel),g=(.07+.015*c('dir'))*tvf()*eff();s.me.regB[r.id]=(s.me.regB[r.id]||0)+g;s.me.elan+=.4*eff();s.st.mil+=1;s.me.not=Math.min(100,s.me.not+1);return `Meeting en ${r.l} : percée locale, militants +1 000.`}},
 {id:'visit',t:'Déplacement ciblé',d:'Aller à la rencontre d’une catégorie d’électeurs.',cost:.1,en:10,modal:'seg'},
 {id:'tv',t:'Matinale et plateau télé',d:'Notoriété et dynamique, au risque de la gaffe.',cost:0,en:10,go(){s.me.not=Math.min(100,s.me.not+4*tvf());if(R()<gaffeP()){s.me.img-=5;s.me.elan-=1;return 'Gaffe en direct : image −5.'}const g=.7*(.6+s.me.not/125)*eff()*tvf();s.me.elan+=g;return `Bon passage télé : notoriété +${Math.round(4*tvf())}, dynamique +${f1(g)}.`}},
 {id:'measure',t:'Annoncer une mesure',d:'Ouvrir le catalogue des mesures du programme.',ap:0,cost:0,en:0,tab:'prog'},
 {id:'itw',t:'Interview dans un média',d:'Trois questions sur vos mesures : la cohérence paie, la contradiction coûte.',cost:0,en:10,modal:'media'},
 {id:'spot',t:'Campagne numérique',d:'Clips et réseaux sociaux, surtout chez les jeunes.',cost:.25,en:0,go(){s.me.not=Math.min(100,s.me.not+3);s.me.segB.jeu=(s.me.segB.jeu||0)+.05;s.me.elan+=.3*eff();return 'Vos vidéos circulent : notoriété +3, percée chez les jeunes.'}},
 {id:'fonds',t:'Levée de fonds',d:'Dîners et appels aux dons, dans les plafonds légaux.',cost:0,en:8,go(){const n=.3+.08*c('tre')+R()*.15;s.st.cash+=n;let m=`Levée de fonds : +${eur(n)}.`;if(R()<.25){s.me.img-=1;m+=' Un dîner jugé trop chic : image −1.'}return m}},
 {id:'pret',t:'Prêt bancaire',d:'Emprunter pour financer la campagne. Ne coûte pas d’action.',ap:0,cost:0,en:0,ok:()=>s.week<2?'Disponible à partir de la 3e semaine':s.st.loans>=2?'Deux prêts déjà contractés':s.P.nat.me<7?'Les banques exigent 7 % dans les sondages':'',go(){const n=clamp(s.P.nat.me*.22+.3*c('tre'),1,5);s.st.cash+=n;s.st.debt+=n;s.st.loans++;return `Prêt bancaire de ${eur(n)} accordé. À rembourser après l’élection.`}},
 {id:'maires',sl:['eq','pa'],t:'Tournée des maires',d:'Aller chercher les parrainages commune par commune (équipe, ou élus du parti).',cost:.04,en:0,ok:()=>s.week>DEADLINE?'Parrainages clos':'',go(){const n=Math.round(28+12*c('elus')+(s.setup.prof==='mai'?18:0)+R()*18),rg=s.sel&&RG(s.sel)?s.sel:null;addParr(n,{reg:rg});return `Tournée des maires${rg?` en ${RG(rg).l}`:''} : +${n} parrainages.`}},
 {id:'recruit',t:'Recruter une personnalité',d:'Renforcer l’équipe (six lieutenants au maximum).',cost:0,en:0,ok:()=>s.lts.length>=6?'Équipe complète':!s.recruits.length?'Plus personne à recruter':'',modal:'recruit'},
 {id:'attack',t:'Attaquer un adversaire',d:'Casser sa dynamique, au prix d’un peu d’image.',cost:0,en:8,modal:'attack'},
 {id:'maire',t:'Rallier un maire de grande ville',d:'Son soutien porte dans sa région, et son réseau d’élus apporte des parrainages.',cost:.02,en:8,ok:()=>nMaires()>=VILLES.length?'Tous les maires vous soutiennent':'',modal:'maire'},
 {id:'rally',t:'Négocier un ralliement',d:'Obtenir le retrait d’un candidat contre un ministère.',cost:0,en:0,ok:()=>inPrim()?'Après la primaire':!freePosts().length?'Plus aucun poste à offrir':s.ai.filter(o=>!o.out).length<=2?'Plus assez d’adversaires':'',modal:'rally'},
 {id:'union',t:'Proposer une union',d:'Candidature commune avec un camp voisin : programme commun, électeurs rassemblés.',cost:0,en:10,ok:()=>inPrim()?'Après la primaire':unionsDone()>=UNI_N?(s.me.party==='mov'?'Union déjà scellée':'Deux unions déjà scellées'):s.P.nat.me>=UNI_MAX?`Réservé aux candidats sous ${UNI_MAX} %`:s.ai.filter(o=>!o.out).length<=2?'Plus assez d’adversaires':!small(s.me.party)?'Réservé aux petits partis':!unionCands().length?'Aucun petit parti assez proche du vôtre':'',modal:'union'},
 {id:'prep',sl:'eq',t:'Préparer les fiches',d:'Votre équipe prépare vos passages médias : moins de gaffes et de contradictions pendant trois semaines.',cost:0,en:0,role:'prog',go(){s.flags.prep=s.week+3;return 'Fiches prêtes : vos passages médias sont mieux préparés pendant trois semaines.'}},
 {id:'veille',sl:'eq',t:'Cellule de riposte',d:'Répondre dans l’heure aux attaques des deux prochaines semaines.',cost:.05,en:0,role:'pp',go(){s.flags.rip=s.week+2;return 'Cellule de riposte en place pour deux semaines.'}},
 {id:'adh',sl:'pa',t:'Campagne d’adhésion',d:'Le parti recrute des adhérents, qui financent et militent.',pcost:.05,en:0,go(){const g=(.8+.3*c('terr'))*pf()*(s.pt.form>=s.week?1.3:1);s.st.mil+=g;return `Campagne d’adhésion : militants +${Math.round(g*1000).toLocaleString('fr-FR')}.`}},
 {id:'pap',sl:'pa',t:'Porte-à-porte',d:'Les militants frappent aux portes dans la région choisie sur la carte.',pcost:.02,camp:1,en:0,ok:()=>s.st.mil<2?'Pas assez de militants':'',go(){const r=RG(s.sel),g=.045*pf()*Math.min(1.5,s.st.mil/8)*(s.pt.form>=s.week?1.3:1);s.me.regB[r.id]=(s.me.regB[r.id]||0)+g;s.me.elan+=.2*eff();return `Porte-à-porte en ${r.l} : présence locale renforcée.`}},
 {id:'affi',sl:'pa',t:'Campagne d’affichage',d:'Affiches et tracts partout : notoriété et dynamique.',pcost:.15,camp:1,en:0,go(){const g=2*pf();s.me.not=Math.min(100,s.me.not+g);s.me.elan+=.3*pf()*eff();return `Campagne d’affichage : notoriété +${f1(g)}.`}},
 {id:'univ',sl:'pa',t:'Convention thématique',d:'Grand rassemblement du parti autour d’un thème : unité et visibilité.',pcost:.25,camp:1,en:0,ok:()=>s.week<s.pt.univ+6?'Déjà organisée il y a moins de six semaines':'',go(){s.pt.univ=s.week;const th=(s.prog.phare.map(id=>MIDX[id]).filter(Boolean)[0]||{}).theme||topThemes(1)[0];if(th)salAdd(th,.15);unite(10*pf());s.st.mil+=.5;s.me.elan+=.6*eff();return `Convention thématique${th?' sur « '+MTH_L[th]+' »':''} : unité du parti +${Math.round(10*pf())}, dynamique +0,6.`}},
 {id:'consult',sl:'pa',t:'Consulter les adhérents',d:'Un vote interne sur les grandes orientations : le parti se ressoude.',pcost:.03,en:0,go(){unite(8);let m='Consultation des adhérents : unité du parti +8.';if(inPrim()){s.prim.me=clamp(s.prim.me+2,5,95);m+=' Soutien interne +2.'}return m}},
 {id:'ppl',sl:'pa',t:'Proposition de loi',d:'Vos parlementaires déposent une de vos mesures : elle gagne en visibilité.',pcost:.02,en:0,ok:()=>s.me.party==='mov'?'Un mouvement n’a pas encore de parlementaires':!progIds(s.prog,'pour').filter(id=>MIDX[id]).length?'Proposez d’abord une mesure':'',go(){const ids=progIds(s.prog,'pour').filter(id=>MIDX[id]),id=s.prog.phare.find(x=>ids.includes(x))||pick(ids),m=MIDX[id];salAdd(m.theme,.2);s.me.not=Math.min(100,s.me.not+2);s.me.elan+=.3*pf()*eff();const vote=!s.pv.ppl.some(x=>x.id===id&&x.res==null);if(vote)s.pv.ppl.push({id,w:s.week+2,d:s.week});return `Vos parlementaires déposent une proposition de loi : « ${m.titre} ». Le thème « ${MTH_L[m.theme]} » monte.${vote?' Vote à l’Assemblée dans deux semaines.':''}`}},
 {id:'manif',sl:'pa',t:'Appeler à manifester',d:'Mobiliser dans la rue : les catégories populaires et les jeunes suivent, d’autres s’agacent.',pcost:.05,en:0,go(){const k=pf();bump({pop:.05*k,int:.03*k,jeu:.03*k,ret:-.03,ind:-.04});s.me.elan+=.4*eff();let m='Manifestation réussie : ouvriers-employés, professions intermédiaires et jeunes en hausse, retraités et indépendants en baisse.';if(R()<.2){s.me.img-=2;m+=' Des débordements en fin de cortège : image −2.'}return m}},
 {id:'form',sl:'pa',t:'Former les militants',d:'Week-end de formation : porte-à-porte et adhésions plus efficaces pendant quatre semaines.',pcost:.08,en:0,go(){s.pt.form=s.week+4;unite(2);return 'Militants formés : porte-à-porte et adhésions plus efficaces pendant quatre semaines.'}},
 {id:'qag',sl:'pa',t:'Questions au gouvernement',d:'Vos députés interpellent le gouvernement dans l’hémicycle : visibilité et pression sur l’exécutif.',pcost:0,en:0,ok:()=>s.me.party==='mov'?'Un mouvement n’a pas encore de députés':s.me.party===PRES.party?'Votre parti soutient le gouvernement':s.week<(s.flags.qag||0)+2?'Déjà fait la semaine dernière':'',go(){s.flags.qag=s.week;const g=pf();s.me.not=Math.min(100,s.me.not+1.5*g);s.me.elan+=.35*g*eff();cote(-.6);return `Vos députés interpellent ${pmName()} : notoriété +${f1(1.5*g)}, la cote de l’exécutif fléchit.`}},
 {id:'distance',sl:'me',t:'Prendre vos distances avec l’exécutif',d:'Vous marquez votre différence avec le président sortant : son bilan pèse moins sur vous, mais le parti grince.',cost:0,en:8,ok:()=>s.me.party!==PRES.party?'Réservé au candidat de la majorité sortante':s.pv.dist>=.6?'Vous avez déjà pris vos distances':'',go(){s.pv.dist=Math.min(.6,s.pv.dist+.2);unite(-4);const g=s.pv.cote<35?1:-1;s.me.img+=g;return `Vous prenez vos distances avec ${PRES.name} : le bilan pèse ${Math.round((1-s.pv.dist)*100)} % sur vous, unité du parti −4, image ${g>0?'+1':'−1'}.`}},
 {id:'apport',sl:'pa',t:'Le parti finance la campagne',d:'Le parti verse une partie de sa trésorerie à votre campagne.',pcost:0,en:0,ok:()=>s.pt.cash<.3?'Caisses du parti presque vides':'',go(){const n=+Math.min(.8,s.pt.cash-.1).toFixed(2);s.pt.cash-=n;s.st.cash+=n;unite(-2);return `Le parti verse ${eur(n)} à votre campagne. Certains cadres grincent : unité −2.`}},
 {id:'rest',t:'Journée de repos',d:'Récupérer de l’énergie pour éviter les gaffes.',cost:0,en:0,go(){s.energy=Math.min(100,s.energy+35);return 'Journée off : énergie +35.'}}
];
function why(a){
 if(s.phase!=='play'||s.queue.length)return 'En attente';
 if((a.ap??1)>0&&!freeSlot(a)){const L=slotsOf(a).map(x=>SLOTS.find(y=>y.id===x).l);return L.length>1?'Plus de créneau disponible':`${L[0]} a déjà agi cette semaine`}
 if(a.pcost&&s.pt.cash<a.pcost)return 'Caisses du parti insuffisantes';
 if(a.pcost&&a.camp&&s.st.spent+a.pcost>CEIL1)return 'Plafond légal des dépenses atteint';
 if(a.en&&s.energy<a.en)return 'Trop fatigué·e : prenez du repos';
 if(a.cost&&s.st.cash<a.cost)return 'Trésorerie insuffisante';
 if(a.cost&&s.st.spent+a.cost>CEIL1)return 'Plafond légal des dépenses atteint';
 return a.ok?a.ok():'';
}
const visibleActs=()=>ACTS.filter(a=>!a.only||a.only());
function pay(a){let x=null;if((a.ap??1)>0){x=freeSlot(a);if(x)s.sl[x]--;syncAp()}s.energy-=a.en||0;if(a.cost)spend(a.cost);if(a.pcost){s.pt.cash-=a.pcost;if(a.camp)s.st.spent+=a.pcost}return x}
function doAct(id){
 const a=ACTS.find(x=>x.id===id);if(!a||why(a))return;
 if(a.tab){s.tab=a.tab;return}
 if(a.modal){s.modal={k:a.modal,post:(freePosts()[0]||{}).id};return}
 const x=pay(a);const role=a.role||{spot:'pp',fonds:'tre',maires:'elus'}[a.id];
 if(x==='eq'&&role&&R()<teamFail(role)){wl(`${a.t} : votre équipe s’est mal coordonnée, l’action tombe à plat.${c(role)?'':' Confiez ce rôle à un lieutenant compétent.'}`);polls();return}
 wl(a.go());polls();
}
function doVisit(g){const a=ACTS.find(x=>x.id==='visit');if(why(a))return;pay(a);const b=(.045+.01*c('terr'))*eff();s.me.segB[g]=(s.me.segB[g]||0)+b;s.me.elan+=.2*eff();s.modal=null;wl(`${VISITS[g]} : vous progressez chez les ${SG(g).s.toLowerCase()}.`);polls()}
// ===== Actions sur les mesures (SPEC-mesures §4, §7) =====
const MES_OPS={pour:{cost:.05,en:8},contre:{cost:.05,en:8},phare:{cost:.15,en:12},retirer:{cost:0,en:5}};
const OP_L={pour:'Proposer',contre:'S’y opposer',phare:'En faire une mesure phare',retirer:'Retirer'};
const newPos=op=>op==='phare'?'pour':op==='retirer'?null:op;
const mesAct=op=>({id:'mes',sl:['me','pa'],...MES_OPS[op]});
// contexte : un événement sur le thème dans les 2 dernières semaines, ou un indicateur lié qui a bougé (fiction, §6), rend l'évolution défendable
const contexte=id=>{const m=MIDX[id];if(!m||!s)return false;const w=(s.evth||{})[m.theme];return (w!=null&&s.week-w<=2)||(m.indicateurs_lies||[]).some(i=>s.fict&&s.fict[i]&&s.week-s.fict[i].week<=2)};
// ===== Dossiers à crans (lot D) : mesures exclusives sur un même sujet, rangées autour du statu quo =====
const DOS=MR.dossiers||[],DOS_OF={};DOS.forEach(d=>d.crans.forEach((c,i)=>{if(c.mesure)DOS_OF[c.mesure]={d,i}}));
const DOSX=id=>DOS.find(d=>d.id===id);
const dosSq=d=>d.crans.findIndex(c=>!c.mesure);
// cran k choisi : sa mesure « pour », celles de l'autre côté du statu quo « contre », celles du même côté sans position ; statu quo = contre tout ; k<0 = sans position
function dosTarget(d,k){const sq=dosSq(d),o={};d.crans.forEach((c,i)=>{if(c.mesure)o[c.mesure]=k<0?null:i===k?'pour':(k===sq||(i-sq)*(k-sq)<0)?'contre':null});return o}
// cran actuel d'un programme : index, -1 sans position, -2 positions partielles
function dosCran(prog,d){const L=d.crans.filter(c=>c.mesure).map(c=>prog.pos[c.mesure]??null);const i=d.crans.findIndex(c=>c.mesure&&prog.pos[c.mesure]==='pour');if(i>=0)return i;
 if(L.every(x=>x==null))return -1;if(L.every(x=>x==='contre'))return dosSq(d);return -2}
// changements de positions induits par une opération (les crans voisins suivent quand on soutient une mesure d'un dossier)
function mesChanges(prog,id,op,camp){const np=newPos(op),ch={[id]:np},D=DOS_OF[id];
 if(np==='pour'&&D){const o=dosTarget(D.d,D.i);for(const j in o)if(j!==id){let v=o[j];if(v==='contre'&&camp&&statut(camp,j)==='marqueur')v=null;ch[j]=v}}
 for(const j in ch)if((prog.pos[j]??null)===ch[j]&&j!==id)delete ch[j];return ch}
// applique la règle d'exclusivité après qu'une mesure d'un dossier est passée « pour » (IA, ralliements, négociations)
function dosFix(prog,id,camp){const ch=mesChanges(prog,id,'pour',camp);for(const j in ch)if(j!==id){prog.pos[j]=ch[j];if(ch[j]!=='pour')prog.phare=prog.phare.filter(x=>x!==j)}}
const revIds=ch=>Object.keys(ch).filter(j=>{const cur=s.prog.pos[j]??null;return cur!=null&&ch[j]!==cur});
const isRev=(id,op)=>op!=='phare'&&revIds(mesChanges(s.prog,id,op)).length>0;
const revCost=id=>3*(.5+s.week/18)*(s.prog.phare.includes(id)?1.8:1)*(contexte(id)?.4:1)*(1-.12*c('prog'));
const revCostCh=ch=>Math.max(0,...revIds(ch).map(revCost));
function mesWhy(id,op){
 if(!MIDX[id]||!MES_OPS[op])return 'Mesure inconnue';
 const w=why(mesAct(op));if(w)return w;const cur=s.prog.pos[id]??null;
 if(op==='phare'){if(cur!=='pour')return 'Proposez d’abord la mesure';if(s.prog.phare.includes(id))return 'Déjà une mesure phare';if(s.prog.phare.length>=3)return 'Trois mesures phares au maximum';return ''}
 if(op==='retirer'&&cur==null)return 'Aucune position à retirer';
 if(newPos(op)===cur)return 'Position déjà prise';
 return ''}
function applyCh(prog,ch){const p=JSON.parse(JSON.stringify(prog));for(const j in ch){p.pos[j]=ch[j];if(ch[j]!=='pour')p.phare=p.phare.filter(x=>x!==j)}return p}
function applyMes(prog,id,op){const p=applyCh(prog,mesChanges(prog,id,op)),np=newPos(op);p.pos[id]=np;
 if(op==='phare'){if(!p.phare.includes(id))p.phare.push(id)}else if(np!=='pour')p.phare=p.phare.filter(x=>x!==id);return p}
// réaction du parti quand on touche à ses marqueurs ou à ses lignes rouges
function socleHitCh(ch){if(s.me.party==='mov')return 0;for(const j in ch){const st=statut(s.me.camp,j),np=ch[j];if((st==='ligne_rouge'&&np==='pour')||(st==='marqueur'&&np!=='pour'))return 1}return 0}
const socleHit=(id,op)=>socleHitCh(mesChanges(s.prog,id,op));
function mesPreview(id,op){return chPreview(applyMes(s.prog,id,op),mesChanges(s.prog,id,op),op==='phare'?MIDX[id].theme:null)}
function dosPreview(did,k){const ch=dosCh(did,k);return chPreview(applyCh(s.prog,ch),ch,null)}
function chPreview(alt,ch,ph){
 const rev=revIds(ch).length>0,cost=rev?revCostCh(ch):0,c0=chiffrage(s.prog),c1=chiffrage(alt);
 const t=ph||'',s0=s.saillance[t];if(ph)salAdd(t,.25);
 const A=compute(alt,s.me.img-cost),B=s.P;if(ph)s.saillance[t]=s0;
 return {ctx:rev&&revIds(ch).some(contexte),gir:rev&&(s.flags.gir||0)>s.week,nat:A.nat.me-B.nat.me,segs:SEGS.map(g=>({g,d:A.seg.me[g.id]-B.seg.me[g.id]})),exact:c('prog')>=3,rev,cost,socle:socleHitCh(ch),def0:c0.def,def1:c1.def,cred0:s.prog.credibilite,cred1:c1.cred,note0:c0.comite.note,note1:c1.comite.note};
}
function doMes(id,op){
 if(mesWhy(id,op))return;const p=s.prog,n0=chiffrage(s.prog),M=MIDX[id],np=newPos(op),ch=mesChanges(s.prog,id,op),rev=isRev(id,op),cost=rev?revCostCh(ch):0,hit=socleHitCh(ch);
 pay(mesAct(op));
 (p.hist[id]=p.hist[id]||[]).push({week:s.week,pos:np,phare:op==='phare'});
 const sib=Object.keys(ch).filter(j=>j!==id);for(const j of sib){(p.hist[j]=p.hist[j]||[]).push({week:s.week,pos:ch[j],phare:false});p.pos[j]=ch[j];if(ch[j]!=='pour')p.phare=p.phare.filter(x=>x!==j)}
 if(op==='phare'&&!p.phare.includes(id))p.phare.push(id);else if(np!=='pour')p.phare=p.phare.filter(x=>x!==id);
 p.pos[id]=np;
 let m=op==='phare'?`Mesure phare : ${M.titre}.`:np==='pour'?`Vous proposez : ${M.titre}.`:np==='contre'?`Vous vous opposez : ${M.titre}.`:`Vous retirez votre position : ${M.titre}.`;
 if(sib.length)m+=` Dossier « ${DOS_OF[id].d.titre} » : ${DOS_OF[id].d.crans[DOS_OF[id].i].libelle}.`;
 if(rev){const ctx=revIds(ch).some(contexte),own=themeOwner(M.theme);s.me.img-=cost;s.me.flips++;s.flags.gir=s.week+3;unite(-2);
  m+=` Revirement relevé par la presse${ctx?', mais l’actualité le rend défendable':''} : image −${f1(cost)}.`;
  if(own){own.grudge=(own.grudge||0)+1;m+=` ${own.name} vous guette sur ce terrain.`}}
 else s.me.elan+=(op==='phare'?.5:.3)*eff();
 if(np==='pour')for(const a of s.ai)if(!a.out&&a.prog.phare.includes(id)&&statut(a.party,id)!=='marqueur'&&!(a.thx||[]).includes(id)){(a.thx=a.thx||[]).push(id);a.dette=(a.dette||0)+1;m+=` ${a.name} salue votre soutien à sa mesure phare.`}
 if(op==='phare'){salAdd(M.theme,.25);m+=` Le thème « ${MTH_L[M.theme]} » monte dans le débat.`}
 if(hit){s.st.mil=Math.max(0,s.st.mil-1);unite(-4);m+=' Le parti grince des dents : militants −1 000.';if(inPrim()){s.prim.me-=3;m+=' Soutien interne −3.'}}
 progChanged(s.me);const n1=chiffrage(s.prog);s.flags.progWk=s.week;
 if(INSTITUTS.some(I=>n0[I.id].note!==n1[I.id].note))m+=` Nouvelles notes des instituts : ${INSTITUTS.map(I=>`${I.c} ${n1[I.id].note}`).join(', ')}.`;
 s.modal=null;wl(m);polls();
}
function dosCh(did,k){const d=DOSX(did),o=dosTarget(d,k),ch={};for(const j in o)if((s.prog.pos[j]??null)!==o[j])ch[j]=o[j];return ch}
function dosWhy(did,k){const d=DOSX(did);if(!d)return 'Dossier inconnu';const w=why(mesAct('pour'));if(w)return w;if(!Object.keys(dosCh(did,k)).length)return 'Position déjà prise';return ''}
function doDos(did,k){const d=DOSX(did);if(!d||dosWhy(did,k))return;const c=d.crans[k];if(c&&c.mesure){doMes(c.mesure,'pour');return}
 const p=s.prog,n0=chiffrage(p),ch=dosCh(did,k),rev=revIds(ch).length>0,cost=rev?revCostCh(ch):0,hit=socleHitCh(ch);
 pay(mesAct(k<0?'retirer':'contre'));
 for(const j in ch){(p.hist[j]=p.hist[j]||[]).push({week:s.week,pos:ch[j],phare:false});p.pos[j]=ch[j];if(ch[j]!=='pour')p.phare=p.phare.filter(x=>x!==j)}
 let m=k<0?`Dossier « ${d.titre} » : vous ne prenez plus position.`:`Dossier « ${d.titre} » : vous défendez le statu quo (${c.libelle}).`;
 if(rev){s.me.img-=cost;s.me.flips++;s.flags.gir=s.week+3;unite(-2);m+=` Revirement relevé par la presse : image −${f1(cost)}.`}else s.me.elan+=.3*eff();
 if(hit){s.st.mil=Math.max(0,s.st.mil-1);unite(-4);m+=' Le parti grince des dents : militants −1 000.';if(inPrim()){s.prim.me-=3;m+=' Soutien interne −3.'}}
 progChanged(s.me);const n1=chiffrage(p);s.flags.progWk=s.week;
 if(INSTITUTS.some(I=>n0[I.id].note!==n1[I.id].note))m+=` Nouvelles notes des instituts : ${INSTITUTS.map(I=>`${I.c} ${n1[I.id].note}`).join(', ')}.`;
 s.modal=null;wl(m);polls()}
// ===== Interviews (SPEC-mesures §10.1) : trois questions sur des mesures, réponses tirées des arguments pour et contre =====
const MEDIA=id=>MEDIAS.find(x=>x.id===id);
const hasArgs=m=>m.debat&&(m.debat.arguments_pour||[]).length&&(m.debat.arguments_contre||[]).length;
function itwStart(md){
 const a=ACTS.find(x=>x.id==='itw'),M=MEDIA(md);if(why(a)||!M)return;pay(a);
 const sc=m=>(M.th.includes(m.theme)?2:0)+(s.prog.pos[m.id]?1.5:0)+(s.prog.phare.includes(m.id)?1:0)+R()*1.2;
 const qs=MES.filter(hasArgs).sort((x,y)=>sc(y)-sc(x)).slice(0,3).map(m=>({id:m.id,r:shuffle([{k:'pour',t:pick(m.debat.arguments_pour)},{k:'contre',t:pick(m.debat.arguments_contre)},{k:'esq',t:pick(ESQUIVES)}])}));
 s.modal={k:'itw',md,qs,i:0,res:[]};
}
// une réponse cohérente avec le programme rapporte ; une contradiction coûte et ouvre une attaque ; l'esquive déçoit un peu
function itwVal(id,k){const p=s.prog.pos[id]??null;if(k==='esq')return {v:-.3,c:'esq'};if(p==null)return {v:.5,c:'piste'};return p===k?{v:1,c:'ok'}:{v:-1.5,c:'contra'}}
function itwAnswer(j){
 const m=s.modal;if(!m||m.k!=='itw'||m.i>=m.qs.length)return;const q=m.qs[m.i],r=q.r[j];if(!r)return;
 m.res.push({id:q.id,k:r.k,...itwVal(q.id,r.k)});m.i++;
 if(m.i<m.qs.length)return;
 const M=MEDIA(m.md),V=m.res.reduce((x,y)=>x+y.v,0),contra=m.res.filter(x=>x.c==='contra');
 M.seg.forEach(g=>s.me.segB[g]=(s.me.segB[g]||0)+.025*V);
 if(M.reg)s.me.regB[s.sel]=(s.me.regB[s.sel]||0)+.02*Math.max(0,V);
 s.me.not=Math.min(100,s.me.not+2+(M.not||0));s.me.elan+=.25*V*eff();
 m.res.filter(x=>x.c==='ok').forEach(x=>salAdd(MIDX[x.id].theme,.1));
 const nok=m.res.filter(x=>x.c==='ok').length;let t=`Interview à ${M.l} : ${nok?nok+' réponse'+(nok>1?'s fidèles':' fidèle'):'aucune réponse fidèle'} à votre programme`;
 if(contra.length){s.me.img-=((s.flags.prep||0)>=s.week?1:2)*contra.length;s.flags.gir=s.week+3;s.flags.contra={week:s.week,id:contra[0].id};t+=`, ${contra.length>1?contra.length+' contradictions relevées':'une contradiction relevée'} sur « ${MIDX[contra[0].id].titre} » : image −${2*contra.length}`}
 t+=`. Notoriété +${2+(M.not||0)}${V>0?', percée auprès de son public':V<0?', son public reste sceptique':''}.`;
 s.modal=null;wl(t);polls();
}
const recruitObj=id=>RECRUITS.find(r=>r.id===id);
// ===== Saillance des thèmes (SPEC-mesures §5) =====
const SAL_MIN=.6,SAL_MAX=2;
function salAdd(t,v){if(!s.saillance||s.saillance[t]==null)return;s.saillance[t]=clamp(s.saillance[t]+v,SAL_MIN,SAL_MAX)}
// retour vers 1 de 15 % par semaine
function salDecay(){for(const t in s.saillance)s.saillance[t]=1+(s.saillance[t]-1)*.85}
const topThemes=n=>Object.entries(s.saillance||{}).filter(x=>x[1]>1.05).sort((a,b)=>b[1]-a[1]).slice(0,n).map(x=>x[0]);
// un événement sur le thème : saillance en hausse, et un revirement sur ce thème devient défendable pendant 2 semaines
// indicateurs fictifs : un événement de la partie fait « bouger » un indicateur réel ; la valeur réelle reste intacte et la valeur fictive est étiquetée « fiction »
function fictMove(id,dv,why){const I=indic(id);if(!I||typeof I.valeur!=='number')return;const cur=s.fict[id]?s.fict[id].v:I.valeur;s.fict[id]={v:Math.round((cur+dv)*10)/10,why,week:s.week}}
const fictTxt=id=>{const I=indic(id),F=s.fict[id];if(!I)return '';const v=F?F.v:I.valeur;return `${String(v).replace('.',',')}${I.unite.startsWith('%')?' %':' '+I.unite}`};
function evThemes(e){if(!e)return;if(e.fx)e.fx();if(!e.th)return;for(const t in e.th){salAdd(t,e.th[t]);s.evth[t]=s.week}}
// l'adversaire qui « possède » un thème : celui qui y porte le plus de mesures (phares et marqueurs comptent double)
function themeOwner(t){let best=null,bv=0;for(const a of s.ai){if(a.out)continue;let v=0;for(const id in a.prog.pos){const m=MIDX[id];if(!m||m.theme!==t||!a.prog.pos[id])continue;v+=(a.prog.phare.includes(id)?2:1)*(statut(a.party,id)==='marqueur'?1.5:1)}if(v>bv){bv=v;best=a}}return best}
// attrait moyen d'une mesure pour un candidat (électorat pondéré par son socle)
function mesAppeal(k,id){const m=MIDX[id],es=PJ(m).effet_segments,p=k.prog.pos[id];let v=0,w=0;for(const g of SEGS){const x=g.w*k.S0[g.id];v+=x*es[g.id];w+=x}return (p==='contre'?-1:1)*v/w}
// annonce phare d'une IA, toutes les 3 à 4 semaines, sur la mesure qui lui rapporte le plus
function aiPhare(a){
 if(s.week<(a.nextPhare||0))return;a.nextPhare=s.week+3+rint(2);
 const cands=progIds(a.prog,'pour').filter(id=>MIDX[id]&&!a.prog.phare.includes(id)).sort((x,y)=>mesAppeal(a,y)-mesAppeal(a,x));
 if(a.prog.phare.length<3&&cands.length){const id=cands[0],m=MIDX[id];a.prog.phare.push(id);progChanged(a);salAdd(m.theme,.25);feed(`${a.name} fait de « ${m.titre} » une mesure phare.`)}
 else if(a.prog.phare.length){const id=pick(a.prog.phare),m=MIDX[id];salAdd(m.theme,.15);feed(`${a.name} remet en avant sa mesure phare : « ${m.titre} ».`)}
}
function doRecruit(id){
 const a=ACTS.find(x=>x.id==='recruit'),r=recruitObj(id);if(why(a)||!r)return;
 if(s.P.nat.me<r.min||s.st.cash<r.cost)return;
 pay(a);spend(r.cost);s.recruits=s.recruits.filter(x=>x!==id);
 const l={id:r.id,name:r.name,comp:r.comp,loy:r.loy,amb:r.amb,spec:r.spec,role:'',prom:false,rival:null,bio:r.bio};
 if(s.lts.length&&R()<.3){const o=pick(s.lts);if(!o.rival){o.rival=l.id;l.rival=o.id}}
 s.lts.push(l);s.modal=null;wl(`${r.name} rejoint votre équipe.${l.rival?` Elle ou il est en froid avec ${LT(l.rival).name}.`:''}`);
}
function doAttack(id){
 const a=ACTS.find(x=>x.id==='attack'),t=cand(id);if(why(a)||!t)return;pay(a);
 const g=(1.2+.25*c('pp'))*eff();t.elan-=g;t.grudge=(t.grudge||0)+1;s.me.img-=2;
 let m=`Vous attaquez ${t.name} : sa dynamique −${f1(g)}, votre image −2.`;
 const lead=Object.entries(s.P.nat).filter(([k])=>k!=='div').sort((x,y)=>y[1]-x[1])[0][0];
 if(lead===id&&s.P.nat.me<s.P.nat[id]){s.me.not=Math.min(100,s.me.not+2);m+=' S’en prendre au favori vous expose : notoriété +2.'}
 s.modal=null;wl(m);polls();
}
const rallyBlock=k=>s.P.nat[k.id]>12?'Refuse catégoriquement : trop haut dans les sondages':(k.noUntil||0)>s.week?`Vous a éconduit·e, à revoir dans ${k.noUntil-s.week} semaine${k.noUntil-s.week>1?'s':''}`:'';
const memo=k=>.04*((k.dette||0)-(k.grudge||0));
const rallyChance=(k,post)=>rallyBlock(k)?0:clamp((.05+memo(k)+(1-dist(k.x,s.me.x))*.3+clamp((s.P.nat.me-s.P.nat[k.id])*.01,-.3,.15)+post.w*.8+.02*c('elus'))*(s.P.nat[k.id]>10?.35:s.P.nat[k.id]>6?.7:1),.02,.8);
function absorb(k,f){SEGS.forEach(g=>s.me.S0[g.id]+=k.S0[g.id]*f);k.out=true;k.toMe=1}
function doRally(id){
 const a=ACTS.find(x=>x.id==='rally'),k=cand(id),post=POSTS.find(p=>p.id===s.modal.post);
 if(why(a)||!k||!post||s.promises[post.id]||rallyBlock(k))return;pay(a);const d=dist(k.x,s.me.x);
 if(R()<rallyChance(k,post)){
  absorb(k,.5-.3*d);s.promises[post.id]={name:k.name,party:k.party};s.rallied.push(k.id);s.lts.forEach(l=>l.loy=Math.max(0,l.loy-1));s.me.img-=1;
  let m=`${k.name} se retire et appelle à voter pour vous. Promesse : ${post.l}. Votre équipe grince (loyauté −1), la presse parle de tambouille (image −1).`;
  if(d>.55){s.me.img-=7;m+=' Alliance jugée contre-nature : image −7.'}
  wl(m);feed(`${k.name} se retire de la course et rallie ${s.me.name}.`,true);
 }else{s.me.img-=2;k.noUntil=s.week+4;wl(`${k.name} refuse votre offre et s’en moque publiquement : image −2.`)}
 s.modal=null;polls();
}
// union : réservée aux camps voisins (écart idéologique ≤ UNI_D), possible même avec un partenaire un peu plus haut que vous,
// sans « tambouille » : électeurs mieux reportés qu'avec un ralliement, mais programme commun (compromis sur les désaccords forts)
// l'union est l'arme des petits : chacun des deux partenaires doit être sous UNI_MAX % ; deux unions au plus par campagne
// « petit » parti = socle électoral structurel (moyenne pondérée de S0 dans data.js) sous UNI_BASE : Terre commune, Parti du progrès social, La Riposte, Le Socle, un mouvement
const UNI_D=.25,UNI_MAX=18,UNI_N=2,UNI_BASE=.15;
const baseOf=id=>{if(id==='mov')return 0;const P=pObj(id);return SEGS.reduce((a,g)=>a+g.w*P.S0[g.id],0)};
const small=id=>baseOf(id)<UNI_BASE;
const unionCands=()=>small(s.me.party)?s.ai.filter(k=>!k.out&&small(k.party)&&dist(k.x,s.me.x)<=UNI_D+1e-9):[];
const unionsDone=()=>(s.flags.unions||0)+(s.me.party==='mov'?UNI_N-1:0);
const unionBlock=k=>{const me=s.P.nat.me,v=s.P.nat[k.id];
 if(!small(s.me.party))return 'Votre parti est trop puissant pour une union de petits';
 if(!small(k.party))return 'Parti trop puissant pour se fondre dans une union';
 if(dist(k.x,s.me.x)>UNI_D+1e-9)return 'Trop éloigné·e de votre ligne';
 if(unionsDone()>=UNI_N)return s.me.party==='mov'?'Un mouvement ne scelle qu’une union':'Vous avez déjà scellé deux unions';
 if(me>=UNI_MAX)return `Vous pesez déjà plus de ${UNI_MAX} % : on vous soupçonne de vouloir l’hégémonie`;
 if((k.noUntil||0)>s.week)return `Vous a éconduit·e, à revoir dans ${k.noUntil-s.week} semaine${k.noUntil-s.week>1?'s':''}`;
 if(v>=UNI_MAX)return `Pèse plus de ${UNI_MAX} % et veut porter seul·e la candidature`;
 if(v>me*1.6+4)return 'Se juge mieux placé·e que vous pour porter l’union';
 return ''};
const unionChance=k=>unionBlock(k)?0:clamp(.25+memo(k)+.25*(1-dist(k.x,s.me.x)/UNI_D)+clamp((s.P.nat.me-s.P.nat[k.id])*.02,-.25,.25)+.03*c('elus')+.01*Math.max(0,s.week-6),.05,.85);
// un mouvement sans appareil retient moins bien les électeurs d'un parti ; la seconde union rapporte moins que la première
const unionShare=k=>(.72-.8*dist(k.x,s.me.x))*(s.me.party==='mov'?.6:1)*((s.flags.unions||0)?.75:1);
// programme commun : on retire ses positions opposées à celles du partenaire
function compromise(k){const ch=[];for(const id in s.prog.pos){const a=s.prog.pos[id],b=k.prog.pos[id];if(a&&b&&a!==b){s.prog.pos[id]=null;s.prog.phare=s.prog.phare.filter(x=>x!==id);ch.push(MIDX[id].titre)}}progChanged(s.me);return ch}
function doUnion(id){
 const a=ACTS.find(x=>x.id==='union'),k=cand(id);if(why(a)||!k||k.out||unionBlock(k))return;pay(a);
 if(R()<unionChance(k)){
  absorb(k,unionShare(k));s.rallied.push(k.id);s.flags.unions=(s.flags.unions||0)+1;s.me.elan+=2*eff();s.me.img+=1;s.me.not=Math.min(100,s.me.not+2);s.st.mil+=2;
  const ch=compromise(k),post=[...freePosts()].sort((x,y)=>y.w-x.w)[0];
  let m=`Union scellée avec ${k.name} (${pName(k.party)}) : candidature commune derrière vous, dynamique et image en hausse.`;
  if(post){s.promises[post.id]={name:k.name,party:k.party};m+=` Promesse : ${post.l}.`}
  if(ch.length)m+=` Programme commun : vous abandonnez ${ch.length>1?ch.length+" positions contraires":"une position contraire"} à celles de votre partenaire.`;
  wl(m);feed(`Union : ${k.name} se range derrière ${s.me.name}.`,true);
 }else{k.noUntil=s.week+3;s.me.img-=1;wl(`${k.name} refuse l’union et préfère faire cavalier seul : image −1.`)}
 s.modal=null;polls();
}

// adversaires
function bestReg(a){return [...REGS].filter(r=>r.id!=='cor').sort((x,y)=>(y.lean[a.party]||0)+(R()*.3)-((x.lean[a.party]||0)+(R()*.3)))[0]}
// ===== Adversaires et programme (SPEC-mesures §8) =====
// gain estimé d'un programme pour une IA : variation de ses termes, pondérée par l'électorat qu'elle peut encore gagner
function aiGain(a,prog){const T=progTerms(a,prog,chiffrage(prog).cred),T0=progTerms(a,a.prog,a.prog.credibilite);let v=0;
 for(const g of SEGS){const sh=((s.P&&s.P.seg[a.id]&&s.P.seg[a.id][g.id])||0)/100;v+=g.w*g.t*sh*(1-sh)*(T.A[g.id]-T0.A[g.id]+T.So[g.id]-T0.So[g.id]+T.C[g.id]-T0.C[g.id])}return v}
// triangulation : toutes les 2 à 3 semaines, l'IA reprend la mesure qui lui rapporte le plus (jamais contre sa ligne rouge ni contre son marqueur)
const AI_TRI=.4; // probabilité de triangulation à chaque échéance (×LV().ai)
function aiTriang(a){
 if(s.week<(a.nextAdd||0))return;a.nextAdd=s.week+2+rint(2);const T=a.tr||{con:.6,pop:.4};if(R()>=AI_TRI*LV().ai*(1.6-T.con))return;let best=null,bv=0;
 if(T.con<.45&&R()<.25*(1-T.con)){const ds=Object.keys(a.prog.pos).filter(id=>a.prog.pos[id]&&MIDX[id]&&statut(a.party,id)!=='marqueur'&&!a.prog.phare.includes(id));if(ds.length){const id=pick(ds),m=MIDX[id];a.prog.pos[id]=null;a.flips=(a.flips||0)+1;a.img=Math.max(20,a.img-1);progChanged(a);feed(`${a.name} abandonne sa position sur « ${m.titre} » : la presse parle de flottement.`);return}}
 for(const m of MES){if(a.prog.pos[m.id])continue;const st=statut(a.party,m.id);
  for(const p of ['pour','contre']){if((p==='pour'&&st==='ligne_rouge')||(p==='contre'&&st==='marqueur'))continue;
   let v=aiGain(a,{...a.prog,pos:{...a.prog.pos,[m.id]:p}});if(v>0){const es=PJ(m).effet_segments,pp=(p==='pour'?1:-1)*((es.pop||0)+(es.jeu||0))/4;v*=1+T.pop*pp}if(v>bv){bv=v;best={id:m.id,p}}}}
 if(!best)return;a.prog.pos[best.id]=best.p;if(best.p==='pour')dosFix(a.prog,best.id,a.party);progChanged(a);const m=MIDX[best.id],mine=s.prog.pos[best.id]==='pour'&&best.p==='pour';
 const t=`${a.name} ${best.p==='pour'?'reprend la mesure':'s’oppose désormais à la mesure'} « ${m.titre} »${mine?', que vous portiez déjà':''}.`;feed(t);addLog(t)}
// angles d'attaque contre le joueur, selon ses faiblesses
function atkAngles(a){const o=[],ch=chiffrage(s.prog);
 if((s.flags.gir||0)>s.week)o.push({t:'flip',w:3});else if(s.me.flips>0)o.push({t:'flip',w:.5});
 if(ch.comite.note==='D'||ch.comite.note==='E')o.push({t:'fin',w:ch.comite.note==='E'?2.5:1.5});
 const vol=progIds(s.prog,'pour').filter(id=>MIDX[id]&&statut(a.party,id)==='marqueur');if(vol.length)o.push({t:'vol',m:pick(vol),w:1.5});
 if(s.flags.contra&&s.week-s.flags.contra.week<=2&&MIDX[s.flags.contra.id])o.push({t:'contra',m:s.flags.contra.id,w:3});
 const fz=s.prog.phare.filter(id=>MIDX[id]&&MIDX[id].fiabilite_chiffrage==='faible');if(fz.length)o.push({t:'chif',m:pick(fz),w:1.5});
 return o}
const ATK_TXT={flip:()=>'sur vos revirements',fin:()=>'sur un programme non financé',vol:p=>`pour lui avoir pris « ${MIDX[p.m].titre} »`,chif:p=>`sur le chiffrage de « ${MIDX[p.m].titre} »`,contra:p=>`sur sa contradiction à propos de « ${MIDX[p.m].titre} »`};
function aiAttack(a){
 const nat=s.P.nat,lead=Object.entries(nat).filter(([k])=>k!=='div').sort((x,y)=>y[1]-x[1])[0][0];
 const ts=[s.me,...s.ai.filter(o=>!o.out&&o!==a)].filter(t=>!(t.me&&inPrim()));
 const ws=ts.map(t=>(1/(1+Math.abs(nat[t.id]-nat[a.id])/4))*(Math.abs(t.x-a.x)<.6?2:1)*(t.me?(1+(a.grudge||0)*(.5+(a.tr?a.tr.agr:.5)))/(1+(a.dette||0)):1)*(t.id===lead?1.5:1));
 let r=R()*ws.reduce((x,y)=>x+y,0),t=ts[0];for(let i=0;i<ts.length;i++){if(r<ws[i]){t=ts[i];break}r-=ws[i]}
 let th=null,best=-1;THEMES.forEach(x=>{const d=Math.abs((a.pos[x.id]??0)-(t.pos[x.id]??0));if(d>best){best=d;th=x.id}});
 let ang=null;if(t.me){const os=atkAngles(a),W=os.reduce((x,y)=>x+y.w,0);let r=R()*(W+2);for(const o of os){if(r<o.w){ang=o;break}r-=o.w}}
 const rip=t.me&&(s.flags.rip||0)>=s.week;t.elan-=rip?.6:1.2;
 if(t.me){const p=ang?{by:a.id,t:ang.t,m:ang.m}:{by:a.id,t:th};if(!s.pend.some(x=>x.id==='attaque'))s.pend.push({k:'ev',id:'attaque',p});feed(`${a.name} vous attaque ${ang?ATK_TXT[ang.t](p):'sur le thème « '+TH(th).l+' »'}.`,true)}
 else feed(`${a.name} s’en prend à ${t.name} sur le thème « ${TH(th).l} ».`);
}
function withdrawAI(a){
 const nat=s.P.nat,os=[s.me,...s.ai.filter(o=>!o.out&&o!==a)].filter(o=>nat[o.id]>nat[a.id]);if(!os.length)return;
 const ben=os.sort((x,y)=>(Math.abs(x.x-a.x)-nat[x.id]/60)-(Math.abs(y.x-a.x)-nat[y.id]/60))[0];
 if(ben.me){if(!a.offered){a.offered=1;s.pend.push({k:'ev',id:'offre',p:{by:a.id}})}return}
 SEGS.forEach(g=>ben.S0[g.id]+=a.S0[g.id]*.6);a.out=true;feed(`${a.name} se retire et appelle à voter pour ${ben.name}.`,true);
}
function aiTurn(){
 const act=s.ai.filter(a=>!a.out),m=LV().ai;
 for(const a of act){
  a.elan=clamp(a.elan*.9+(R()-.42)*1.4,-15,25);decay(a);
  if(s.week>=OFFICIAL)a.not=Math.max(a.not,55);
  for(let k=0;k<3;k++){const r=R();
   if(r<.35){const reg=bestReg(a);a.regB[reg.id]=(a.regB[reg.id]||0)+.12*m;a.elan+=.45*m;if(R()<.2)feed(`${a.name} tient un grand meeting en ${reg.l}.`)}
   else if(r<.6){a.elan+=.7*m;const t=pick(THEMES.filter(x=>a.pos[x.id]!==0)),best=[...SEGS].sort((x,y)=>(PREF[y.id][t.id][1]*match(a.pos[t.id],PREF[y.id][t.id][0]))-(PREF[x.id][t.id][1]*match(a.pos[t.id],PREF[x.id][t.id][0])))[0];a.segB[best.id]=(a.segB[best.id]||0)+.06*m;if(R()<.35){feed(`${a.name} met en avant : « ${pole(t,a.pos[t.id])} ».`)}}
   else if(r<.6+.35*a.aggr*m)aiAttack(a);
   else if(R()<.12){a.elan-=1.5;feed(`Gaffe de ${a.name} en direct à la télévision.`,true)}else a.elan+=.5*m}
  aiPhare(a);aiTriang(a);
  if(R()<.025){a.elan-=3;a.img=Math.max(20,a.img-4);feed(`Affaire : ${a.name} visé·e par une enquête préliminaire.`,true)}
 }
 polls();
 if(s.week>=8)for(const a of act)if(!a.out&&s.ai.filter(o=>!o.out).length>3&&s.P.nat[a.id]<3.8&&R()<.3)withdrawAI(a);
 aiAlliances();
}
// Alliances entre IA (SPEC §10.5) : un petit candidat distancé rejoint un voisin mieux placé dont le programme recouvre le sien.
const AIA={from:6,to:15,max:2,seuil:9,ecart:3,d:.35,ov:.6,p:.12};
function aiAlliances(){
 if(s.week<AIA.from||s.week>AIA.to||(s.flags.aiAll||0)>=AIA.max||s.ai.filter(o=>!o.out).length<=3)return;
 for(const a of s.ai){if(a.out||s.P.nat[a.id]>=AIA.seuil)continue;
  const c=s.ai.filter(b=>!b.out&&b!==a&&s.P.nat[b.id]>=s.P.nat[a.id]+AIA.ecart&&dist(a.x,b.x)<=AIA.d).map(b=>({b,ov:overlap(a,b)})).filter(x=>x.ov>=AIA.ov).sort((x,y)=>y.ov-x.ov)[0];
  if(c&&R()<AIA.p*LV().ai){aiAlly(a,c.b);polls();return}}
}
function aiAlly(a,b){
 const lab=b.x<-.2?'Union de la gauche':b.x>.2?'Pacte à droite':'Accord au centre',sh=clamp(.7-.8*dist(a.x,b.x),.35,.65);
 SEGS.forEach(g=>b.S0[g.id]+=a.S0[g.id]*sh);b.elan+=1.5;b.not=Math.min(100,b.not+2);
 const add=progIds(a.prog,'pour').filter(id=>MIDX[id]&&!b.prog.pos[id]&&statut(b.party,id)!=='ligne_rouge').slice(0,2);add.forEach(id=>{b.prog.pos[id]='pour';dosFix(b.prog,id,b.party)});if(add.length)progChanged(b);
 a.out=true;a.allied={by:b.id,l:lab};s.flags.aiAll=(s.flags.aiAll||0)+1;
 const m=`${lab} : ${a.name} se retire au profit de ${b.name}${add.length?`, qui reprend « ${MIDX[add[0]].titre} »`:''}.`;feed(m,true);addLog(m);
}

// événements
const EVENTS=[
 {id:'voeux',forced:1,t:'Vos vœux aux Français',d:()=>'Le 31 décembre au soir, chaque candidat publie sa vidéo de vœux. Quel ton choisir ?',a:[
  {l:'Grave et présidentiel',sub:'Image +3',f:()=>{s.me.img+=3;return 'Vœux présidentiels : image +3.'}},
  {l:'Chaleureux et proche des gens',sub:'Dynamique +0,8, percée chez les jeunes et les ouvriers',f:()=>{s.me.elan+=.8;s.me.segB.jeu=(s.me.segB.jeu||0)+.05;s.me.segB.pop=(s.me.segB.pop||0)+.05;return 'Vœux chaleureux : dynamique +0,8.'}}]},
 {id:'primdebat',forced:1,t:'Le débat de la primaire',d:()=>`Face à ${s.prim.rival}, devant les adhérents et les caméras.`,a:[
  {l:'Défendre la ligne du parti',sub:'Soutien interne +6',f:()=>{s.prim.me+=6;return 'Vous rassurez les militants : soutien interne +6.'}},
  {l:'Parler à tous les Français',sub:'Soutien interne −2, dynamique +1,5, notoriété +3',f:()=>{s.prim.me-=2;s.me.elan+=1.5;s.me.not=Math.min(100,s.me.not+3);return 'Vous parlez au pays : dynamique +1,5, mais les militants tiquent.'}}]},
 {id:'baron',c:()=>inPrim()&&freePosts().length>0,t:'Un baron monnaye son soutien',d:()=>'Un président de région influent promet de faire voter ses fédérations pour vous, contre un ministère.',a:[
  {l:'Lui promettre un ministère',sub:'Soutien interne +7, un poste de moins à offrir',f:()=>{const p=[...freePosts()].sort((x,y)=>x.w-y.w)[0];s.promises[p.id]={name:'Un baron du parti',party:s.me.party};s.prim.me+=7;return `Ministère promis au baron (${p.l}) : soutien interne +7.`}},
  {l:'Refuser le marchandage',sub:'Soutien interne −2, image +1',f:()=>{s.prim.me-=2;s.me.img+=1;return 'Vous refusez : soutien interne −2, image +1.'}}]},
 {id:'scandale',th:{institutions:.15},suite:(i,p)=>i===0?{id:'scandale2',p}:null,c:()=>s.lts.length>0,init:()=>({id:pick(s.lts).id}),t:'Révélations dans la presse',d:p=>`Un hebdomadaire affirme que ${LT(p.id).name} a fait embaucher un proche comme collaborateur parlementaire.`,a:[
  {l:'Le ou la défendre',sub:'Image −4, loyauté +1',f:p=>{s.me.img-=4;const l=LT(p.id);if(l)l.loy=Math.min(5,l.loy+1);return 'Vous défendez votre lieutenant : image −4.'}},
  {l:'L’écarter de l’équipe',sub:'Image +2, vous perdez un lieutenant',f:p=>{const l=LT(p.id);if(l)dropLt(l);s.me.img+=2;return `${l?l.name:'Votre lieutenant'} quitte l’équipe : image +2.`}}]},
 {id:'greve',th:{pouvoir_achat:.3,travail_social:.3},suite:i=>({id:'greve2',p:{side:i}}),t:'Grève dans les transports',d:()=>'Le pays est paralysé depuis trois jours. Chaque candidat est sommé de choisir son camp.',a:[
  {l:'Soutenir les grévistes',sub:'Ouvriers-employés et prof. intermédiaires en hausse, retraités et indépendants en baisse',f:()=>{bump({pop:.1,int:.05,ret:-.06,ind:-.1});return 'Soutien aux grévistes.'}},
  {l:'Appeler à reprendre le travail',sub:'Retraités et indépendants en hausse, ouvriers-employés en baisse',f:()=>{bump({pop:-.08,ret:.08,ind:.1});return 'Appel à la reprise du travail.'}}]},
 {id:'agri',th:{ecologie_energie:.3,pouvoir_achat:.15},t:'Colère agricole',d:()=>'Les agriculteurs bloquent les autoroutes contre les normes et les prix trop bas.',a:[
  {l:'Les soutenir sans réserve',sub:'Forte hausse chez les indépendants, baisse chez les jeunes',f:()=>{bump({ind:.15,jeu:-.05,cad:-.03});let m='Soutien total aux agriculteurs.';if(s.me.pos.eco!=null&&s.me.pos.eco<0){s.me.img-=2;m+=' Incohérent avec votre programme écologique : image −2.'}return m}},
  {l:'Promettre une transition accompagnée',sub:'Hausse chez les jeunes, baisse chez les indépendants',f:()=>{bump({jeu:.06,ind:-.06});return 'Vous proposez une transition accompagnée.'}}]},
 {id:'campus',th:{education_jeunesse:.35},t:'Mobilisation étudiante',d:()=>'Les universités se mobilisent contre la précarité étudiante.',a:[
  {l:'Rejoindre le cortège',sub:'Forte hausse chez les jeunes, baisse chez les retraités',f:()=>{bump({jeu:.15,ret:-.05});return 'Vous défilez avec les étudiants.'}},
  {l:'Appeler au calme et au dialogue',sub:'Légère hausse chez les retraités, baisse chez les jeunes',f:()=>{bump({ret:.05,jeu:-.05});return 'Vous appelez au calme.'}}]},
 {id:'urgences',th:{travail_social:.2},t:'Urgences saturées',d:()=>'Plusieurs services d’urgences ferment la nuit faute de soignants.',a:[
  {l:'Promettre un plan massif pour l’hôpital',sub:'Retraités et prof. intermédiaires en hausse, cadres en baisse',f:()=>{bump({ret:.08,int:.08,cad:-.04});return 'Plan hôpital promis.'}},
  {l:'Dénoncer la mauvaise gestion',sub:'Cadres et indépendants en hausse, prof. intermédiaires en baisse',f:()=>{bump({cad:.04,ind:.04,int:-.05});return 'Vous dénoncez la gestion hospitalière.'}}]},
 {id:'faitdivers',th:{securite_justice:.4,immigration:.15},t:'Un fait divers à la une',d:()=>'Un fait divers violent émeut le pays et s’invite dans la campagne.',a:[
  {l:'Réclamer la fermeté',sub:'Retraités et ouvriers-employés en hausse, jeunes en baisse',f:()=>{bump({ret:.08,pop:.05,jeu:-.07});return 'Vous réclamez la fermeté.'}},
  {l:'Refuser l’instrumentalisation',sub:'Jeunes et cadres en hausse, image +1, retraités en baisse',f:()=>{bump({jeu:.06,cad:.03,ret:-.05});s.me.img+=1;return 'Vous refusez de récupérer le drame : image +1.'}}]},
 {id:'phrase',t:'Petite phrase virale',d:()=>'Une de vos formules, sortie de son contexte, tourne en boucle sur les réseaux.',a:[
  {l:'L’assumer',sub:'Notoriété +6, image −4',f:()=>{s.me.not=Math.min(100,s.me.not+6);s.me.img-=4;s.me.elan+=.5;return 'Vous assumez : notoriété +6, image −4.'}},
  {l:'S’excuser',sub:'Image −1, dynamique −0,5',f:()=>{s.me.img-=1;s.me.elan-=.5;return 'Vous vous excusez, l’affaire retombe.'}}]},
 {id:'soutien',th:{retraites:.2},t:'Un soutien encombrant',d:()=>'Un ancien Premier ministre, populaire chez les seniors mais symbole du « vieux monde », veut vous soutenir.',a:[
  {l:'Accepter',sub:'Retraités en hausse, image −3',f:()=>{bump({ret:.1});s.me.img-=3;return 'Soutien accepté : percée chez les retraités, image −3.'}},
  {l:'Décliner poliment',sub:'Image +2',f:()=>{s.me.img+=2;return 'Vous déclinez : image +2.'}}]},
 {id:'fuite',th:{fiscalite:.25},t:'Fuite du programme',d:()=>'Votre programme chiffré fuite dans la presse avant sa présentation.',a:[
  {l:'Tout publier immédiatement',sub:'Image +3, 0,1 M€ de frais',f:()=>{s.me.img+=3;spend(.1);return 'Programme publié en avance : image +3.'}},
  {l:'Démentir',sub:'Image −4',f:()=>{s.me.img-=4;return 'Le démenti ne convainc personne : image −4.'}}]},
 {id:'ambition',c:()=>s.lts.some(l=>!l.prom&&l.amb>=3),init:()=>({id:[...s.lts].filter(l=>!l.prom).sort((a,b)=>b.amb-a.amb)[0].id}),t:'Un lieutenant ambitieux',d:p=>`${LT(p.id).name} vous demande, en tête-à-tête, la promesse d’un grand ministère.`,a:[
  {l:'Le lui promettre',sub:'Loyauté +2, il faudra tenir parole',f:p=>{const l=LT(p.id);l.prom=true;l.loy=Math.min(5,l.loy+2);return `Ministère promis à ${l.name}.`}},
  {l:'Refuser',sub:'Loyauté −2, risque de trahison',f:p=>{const l=LT(p.id);l.loy=Math.max(0,l.loy-2);return `${l.name} repart vexé·e.`}}]},
 {id:'live',th:{education_jeunesse:.15},t:'Invitation d’un streamer',d:()=>'Un streamer suivi par deux millions de jeunes vous propose trois heures de direct, sans filet.',a:[
  {l:'Accepter',sub:'Notoriété +5, résultat imprévisible',f:()=>{s.me.not=Math.min(100,s.me.not+5);if(R()<gaffeP()+.1){s.me.img-=5;return 'Le direct dérape : image −5.'}bump({jeu:.12});return 'Le direct cartonne : forte percée chez les jeunes.'}},
  {l:'Refuser',sub:'Rien ne change',f:()=>'Vous déclinez l’invitation.'}]},
 {id:'crise',th:{defense:.4,europe:.3},suite:i=>({id:'crise2',p:{side:i}}),t:'Crise internationale',d:()=>'Une crise diplomatique majeure éclate. Les Français regardent qui a l’étoffe d’un chef d’État.',a:[
  {l:'Adopter une posture présidentielle',sub:'Image en hausse, surtout si vous êtes connu·e',f:()=>{const g=s.me.not>55?4:1;s.me.img+=g;return `Posture présidentielle : image +${g}.`}},
  {l:'Rester sur vos thèmes',sub:'Dynamique +0,8, image −1',f:()=>{s.me.elan+=.8;s.me.img-=1;return 'Vous restez sur vos thèmes : dynamique +0,8.'}}]},
 {id:'greve2',forced:true,th:{travail_social:.25},t:'La grève s’enlise',d:p=>p.side===0?'Trois semaines plus tard, le conflit dure. Les grévistes vous citent en exemple, vos adversaires vous accusent de souffler sur les braises.':'Trois semaines plus tard, le conflit dure et les syndicats vous reprochent votre appel à la reprise.',a:[
  {l:'Proposer une médiation',sub:'Image +2, dynamique −0,3',f:()=>{s.me.img+=2;s.me.elan-=.3;return 'Vous proposez une médiation : image +2.'}},
  {l:'Tenir votre ligne',sub:'Dynamique +0,5, même effet sur les catégories qu’au début du conflit, en plus faible',f:p=>{s.me.elan+=.5*eff();bump(p.side===0?{pop:.05,int:.03,ret:-.03,ind:-.05}:{pop:-.04,ret:.04,ind:.05});return 'Vous tenez votre ligne dans la grève : dynamique +0,5.'}}]},
 {id:'scandale2',forced:true,th:{institutions:.2},t:'Nouvelles révélations',d:p=>`Le parquet ouvre une enquête préliminaire visant ${LT(p.id).name}, que vous aviez défendu·e.`,a:[
  {l:'Maintenir votre confiance',sub:'Image −3, loyauté de l’équipe +1',f:p=>{s.me.img-=3;s.lts.forEach(l=>l.loy=Math.min(5,l.loy+1));return 'Vous maintenez votre confiance : image −3, l’équipe apprécie.'}},
  {l:'Le ou la mettre en retrait',sub:'Image +1, vous perdez un lieutenant, loyauté −1',f:p=>{const l=LT(p.id);if(l)dropLt(l);s.lts.forEach(x=>x.loy=Math.max(0,x.loy-1));s.me.img+=1;return `${l?l.name:'Votre lieutenant'} se met en retrait : image +1, l’équipe s’inquiète.`}}]},
 {id:'crise2',forced:true,th:{defense:.3,europe:.3},t:'La crise s’aggrave',d:p=>p.side===0?'La crise internationale s’aggrave. Votre posture présidentielle vous oblige : on attend une proposition.':'La crise internationale s’aggrave et éclipse le reste de la campagne.',a:[
  {l:'Proposer une initiative européenne',sub:'Image +2, cadres en hausse',f:p=>{const g=p.side===0?3:2;s.me.img+=g;bump({cad:.04,ret:.02});return `Initiative européenne : image +${g}.`}},
  {l:'Réclamer un débat au Parlement',sub:'Dynamique +0,6, professions intermédiaires en hausse',f:()=>{s.me.elan+=.6*eff();bump({int:.04});return 'Vous réclamez un débat au Parlement : dynamique +0,6.'}}]},

 // ===== Événements du lot B, par familles =====
 // social
 {id:'retmob',th:{retraites:.3},t:'Journée de mobilisation sur les retraites',d:()=>'Les syndicats appellent à une grande journée de grève et de manifestations sur les retraites.',a:[
  {l:'Défiler aux côtés des manifestants',sub:'Ouvriers-employés et prof. intermédiaires en hausse, cadres en baisse',f:()=>{bump({pop:.07,int:.05,cad:-.05});s.me.elan+=.3*eff();return 'Vous défilez avec les manifestants.'}},
  {l:'Appeler au dialogue social',sub:'Image +1, retraités en hausse',f:()=>{s.me.img+=1;bump({ret:.04});return 'Vous appelez syndicats et gouvernement au dialogue : image +1.'}}]},
 {id:'materni',th:{travail_social:.25},init:()=>({r:pick(REGS.filter(x=>!['om','idf'].includes(x.id))).id}),t:'Une maternité menacée de fermeture',d:p=>`En ${RG(p.r).l}, une maternité rurale doit fermer faute de médecins. Les habitants manifestent.`,a:[
  {l:'Vous rendre sur place',sub:'Percée dans la région, énergie −10',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.07;s.energy-=10;return `Vous êtes aux côtés des habitants en ${RG(p.r).l}.`}},
  {l:'Promettre un plan national pour les déserts médicaux',sub:'Notoriété +2, retraités en hausse',f:()=>{s.me.not=Math.min(100,s.me.not+2);bump({ret:.04});return 'Vous promettez un plan contre les déserts médicaux.'}}]},
 {id:'logement',th:{pouvoir_achat:.2},t:'Crise du logement',d:()=>'Des centaines de jeunes font la queue pour visiter un studio : la photo fait le tour des réseaux.',a:[
  {l:'Annoncer un plan pour le logement des jeunes',sub:'Jeunes en hausse, crédibilité discutée',f:()=>{bump({jeu:.07});s.me.elan+=.2*eff();return 'Vous annoncez un plan pour le logement des jeunes.'}},
  {l:'Libérer la construction',sub:'Cadres et indépendants en hausse, jeunes un peu en hausse',f:()=>{bump({cad:.04,ind:.04,jeu:.02});return 'Vous voulez libérer la construction.'}}]},
 {id:'carbu',th:{pouvoir_achat:.3,ecologie_energie:.1},t:'Les prix à la pompe s’envolent',d:()=>'Le plein n’a jamais coûté aussi cher : colère dans les zones rurales.',a:[
  {l:'Réclamer une baisse des taxes sur le carburant',sub:'Ouvriers-employés et indépendants en hausse, cadres et jeunes en baisse',f:()=>{bump({pop:.06,ind:.06,cad:-.04,jeu:-.03});return 'Vous réclamez une baisse des taxes sur le carburant.'}},
  {l:'Proposer une aide ciblée aux gros rouleurs',sub:'Hausse modérée chez les ouvriers-employés, image +1',f:()=>{bump({pop:.03});s.me.img+=1;return 'Vous proposez une aide ciblée : image +1.'}}]},
 {id:'profs',th:{education_jeunesse:.3},t:'Des classes sans professeur',d:()=>'Après les vacances de Noël, des milliers d’élèves n’ont toujours pas de professeur.',a:[
  {l:'Promettre une revalorisation du métier',sub:'Prof. intermédiaires en hausse',f:()=>{bump({int:.07});return 'Vous promettez de revaloriser le métier d’enseignant.'}},
  {l:'Réclamer plus d’autonomie pour les établissements',sub:'Cadres en hausse, prof. intermédiaires en baisse',f:()=>{bump({cad:.05,int:-.03});return 'Vous réclamez plus d’autonomie pour les établissements.'}}]},
 {id:'routiers',th:{pouvoir_achat:.2},t:'Blocage des routiers',d:()=>'Les routiers bloquent les dépôts pétroliers : des stations-service sont à sec.',a:[
  {l:'Comprendre leur colère',sub:'Indépendants et ouvriers-employés en hausse, cadres en baisse',f:()=>{bump({ind:.05,pop:.04,cad:-.04});return 'Vous dites comprendre la colère des routiers.'}},
  {l:'Exiger la levée des blocages',sub:'Retraités et cadres en hausse, indépendants en baisse',f:()=>{bump({ret:.04,cad:.03,ind:-.04});return 'Vous exigez la levée des blocages.'}}]},
 // économie
 {id:'usine',th:{travail_social:.25},init:()=>({r:pick(['hdf','ge','ara','bfc','nor','pdl'])}),t:'Fermeture d’usine',d:p=>`Une usine automobile de ${RG(p.r).l} annonce sa fermeture : 900 emplois menacés.`,a:[
  {l:'Aller soutenir les salariés',sub:'Percée dans la région, ouvriers-employés en hausse',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.07;bump({pop:.04});s.energy-=10;return `Vous êtes devant l’usine, en ${RG(p.r).l}.`}},
  {l:'Proposer un plan de reconversion du site',sub:'Cadres en hausse, image +1',f:()=>{bump({cad:.03});s.me.img+=1;return 'Vous proposez un plan de reconversion : image +1.'}}]},
 {id:'bourse',th:{fiscalite:.2},t:'Chute des marchés financiers',d:()=>'Les bourses mondiales dévissent. Les épargnants s’inquiètent.',a:[
  {l:'Rassurer les épargnants',sub:'Retraités et cadres en hausse, image +1',f:()=>{bump({ret:.05,cad:.04});s.me.img+=1;return 'Vous rassurez les épargnants : image +1.'}},
  {l:'Dénoncer les excès de la finance',sub:'Ouvriers-employés en hausse, cadres en baisse',f:()=>{bump({pop:.06,cad:-.05});s.me.elan+=.3*eff();return 'Vous dénoncez les excès de la finance.'}}]},
 {id:'notation',th:{fiscalite:.3},t:'La note de la France dégradée',d:()=>'Une agence de notation dégrade la note de la dette française. Les taux d’intérêt montent.',a:[
  {l:'Promettre le sérieux budgétaire',sub:'Cadres et retraités en hausse, ouvriers-employés en baisse',f:()=>{bump({cad:.06,ret:.04,pop:-.04});return 'Vous promettez le sérieux budgétaire.'}},
  {l:'Refuser de gouverner sous la dictée des marchés',sub:'Ouvriers-employés en hausse, cadres en baisse',f:()=>{bump({pop:.06,cad:-.05});return 'Vous refusez de gouverner sous la dictée des marchés.'}}]},
 {id:'licorne',th:{education_jeunesse:.15},t:'Une jeune pousse française devient une licorne',d:()=>'Une start-up française d’intelligence artificielle est valorisée à plus d’un milliard d’euros.',a:[
  {l:'Saluer l’innovation française',sub:'Cadres et jeunes en hausse',f:()=>{bump({cad:.05,jeu:.04});return 'Vous saluez la réussite de l’innovation française.'}},
  {l:'Rappeler que tout le monde doit payer ses impôts',sub:'Ouvriers-employés en hausse, cadres en baisse',f:()=>{bump({pop:.05,cad:-.03});return 'Vous rappelez que chacun doit payer sa juste part.'}}]},
 {id:'douane',th:{europe:.25},t:'Guerre commerciale sur le vin',d:()=>'Un grand partenaire commercial taxe lourdement les vins et spiritueux européens.',a:[
  {l:'Réclamer une riposte européenne commune',sub:'Cadres en hausse',f:()=>{bump({cad:.05});return 'Vous réclamez une riposte européenne commune.'}},
  {l:'Aller soutenir les viticulteurs',sub:'Percée en Nouvelle-Aquitaine et en Occitanie, indépendants en hausse',f:()=>{for(const x of ['na','occ'])s.me.regB[x]=(s.me.regB[x]||0)+.04;bump({ind:.04});s.energy-=10;return 'Vous êtes dans les vignes aux côtés des viticulteurs.'}}]},
 // international
 {id:'sommetdef',th:{defense:.3,europe:.2},t:'Sommet européen sur la défense',d:()=>'Les dirigeants européens se réunissent pour une défense commune.',a:[
  {l:'Soutenir une défense européenne',sub:'Cadres et prof. intermédiaires en hausse, retraités en baisse',f:()=>{bump({cad:.05,int:.03,ret:-.03});return 'Vous soutenez une défense européenne.'}},
  {l:'Défendre la souveraineté nationale',sub:'Retraités et indépendants en hausse, cadres en baisse',f:()=>{bump({ret:.05,ind:.03,cad:-.03});return 'Vous défendez la souveraineté nationale.'}}]},
 {id:'naufrage',th:{immigration:.35},t:'Naufrage en Méditerranée',d:()=>'Un naufrage fait des dizaines de morts au large des côtes européennes.',a:[
  {l:'Rappeler le devoir d’accueil',sub:'Jeunes et prof. intermédiaires en hausse, retraités en baisse',f:()=>{bump({jeu:.05,int:.04,ret:-.04});return 'Vous rappelez le devoir d’accueil.'}},
  {l:'Réclamer un contrôle des frontières européennes',sub:'Retraités et indépendants en hausse, jeunes en baisse',f:()=>{bump({ret:.05,ind:.03,jeu:-.04});return 'Vous réclamez un contrôle renforcé des frontières européennes.'}}]},
 {id:'cyber',th:{defense:.25,securite_justice:.1},t:'Cyberattaque contre des hôpitaux',d:()=>'Plusieurs hôpitaux sont paralysés par une cyberattaque venue de l’étranger.',a:[
  {l:'Proposer un plan de cybersécurité',sub:'Cadres en hausse, image +1',f:()=>{bump({cad:.04});s.me.img+=1;return 'Vous proposez un plan de cybersécurité : image +1.'}},
  {l:'Accuser le gouvernement d’imprévoyance',sub:'Dynamique +0,5, image −1',f:()=>{s.me.elan+=.5*eff();s.me.img-=1;return 'Vous accusez le gouvernement d’imprévoyance.'}}]},
 {id:'otages',th:{defense:.15},t:'Des Français retenus à l’étranger',d:()=>'Trois ressortissants français sont retenus dans un pays en guerre.',a:[
  {l:'Observer la retenue et soutenir la diplomatie',sub:'Image +2',f:()=>{s.me.img+=2;return 'Vous observez une retenue républicaine : image +2.'}},
  {l:'Critiquer la faiblesse de la diplomatie',sub:'Dynamique +0,6, image −2',f:()=>{s.me.elan+=.6*eff();s.me.img-=2;return 'Vous critiquez la diplomatie française : image −2.'}}]},
 {id:'voisin',th:{europe:.2},t:'Surprise électorale chez un voisin',d:()=>'Chez un voisin européen, un parti né il y a deux ans arrive en tête des législatives.',a:[
  {l:'Y voir un avertissement pour l’Europe',sub:'Cadres et prof. intermédiaires en hausse',f:()=>{bump({cad:.04,int:.03});return 'Vous y voyez un avertissement pour l’Europe.'}},
  {l:'Y voir le signe d’une colère légitime',sub:'Ouvriers-employés et retraités en hausse',f:()=>{bump({pop:.04,ret:.03});return 'Vous y voyez le signe d’une colère légitime.'}}]},
 // sécurité
 {id:'violences',th:{securite_justice:.4},t:'Nuits de violences urbaines',d:()=>'Des voitures brûlent dans plusieurs villes après une interpellation qui a mal tourné.',a:[
  {l:'Exiger le retour de l’ordre',sub:'Retraités et indépendants en hausse, jeunes en baisse',f:()=>{bump({ret:.07,ind:.04,jeu:-.05});return 'Vous exigez le retour de l’ordre.'}},
  {l:'Appeler au calme et parler des quartiers',sub:'Jeunes et prof. intermédiaires en hausse, retraités en baisse',f:()=>{bump({jeu:.06,int:.03,ret:-.04});return 'Vous appelez au calme et parlez des quartiers.'}}]},
 {id:'trafic',th:{securite_justice:.35},init:()=>({r:pick(['paca','idf','occ','ara'])}),t:'Règlements de comptes',d:p=>`En ${RG(p.r).l}, une série de règlements de comptes liés au trafic de drogue inquiète les habitants.`,a:[
  {l:'Vous rendre sur place avec les policiers',sub:'Percée dans la région, retraités en hausse',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.05;bump({ret:.04});s.energy-=10;return `Vous êtes sur le terrain en ${RG(p.r).l}.`}},
  {l:'Proposer un plan contre l’argent de la drogue',sub:'Cadres en hausse, image +1',f:()=>{bump({cad:.03});s.me.img+=1;return 'Vous proposez de s’attaquer à l’argent de la drogue : image +1.'}}]},
 {id:'conjug',th:{securite_justice:.2},t:'Violences conjugales',d:()=>'Les signalements de violences conjugales atteignent un niveau record.',a:[
  {l:'Proposer un plan d’urgence pour les victimes',sub:'Prof. intermédiaires et jeunes en hausse, image +1',f:()=>{bump({int:.04,jeu:.03});s.me.img+=1;return 'Vous proposez un plan d’urgence : image +1.'}},
  {l:'Réclamer des peines plus sévères',sub:'Retraités en hausse',f:()=>{bump({ret:.05});return 'Vous réclamez des peines plus sévères.'}}]},
 // climat et énergie
 {id:'chaleur',th:{ecologie_energie:.35},t:'Chaleur record en mars',d:()=>'Des températures estivales en plein mois de mars : les scientifiques alertent.',a:[
  {l:'Présenter un plan d’adaptation',sub:'Jeunes et prof. intermédiaires en hausse',f:()=>{bump({jeu:.06,int:.03});return 'Vous présentez un plan d’adaptation au climat.'}},
  {l:'Refuser le catastrophisme',sub:'Indépendants et retraités en hausse, jeunes en baisse',f:()=>{bump({ind:.04,ret:.03,jeu:-.04});return 'Vous refusez le catastrophisme.'}}]},
 {id:'crue',th:{ecologie_energie:.25},init:()=>({r:pick(['bre','pdl','na','occ','paca','hdf'])}),t:'Inondations',d:p=>`Des crues dévastatrices frappent la région ${RG(p.r).l}.`,a:[
  {l:'Vous rendre auprès des sinistrés',sub:'Percée dans la région, image +1, énergie −15',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.08;s.me.img+=1;s.energy-=15;return `Vous êtes auprès des sinistrés en ${RG(p.r).l} : image +1.`}},
  {l:'Réclamer une indemnisation rapide',sub:'Percée modérée dans la région',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.03;return 'Vous réclamez une indemnisation rapide des sinistrés.'}}]},
 {id:'eau',th:{ecologie_energie:.25},t:'Restrictions d’eau',d:()=>'La sécheresse de l’hiver impose déjà des restrictions d’eau dans quarante départements.',a:[
  {l:'Défendre un partage équitable de l’eau',sub:'Jeunes et prof. intermédiaires en hausse, indépendants en baisse',f:()=>{bump({jeu:.04,int:.03,ind:-.04});return 'Vous défendez un partage équitable de l’eau.'}},
  {l:'Défendre les agriculteurs et l’irrigation',sub:'Indépendants en hausse, jeunes en baisse',f:()=>{bump({ind:.07,jeu:-.03});return 'Vous défendez l’irrigation agricole.'}}]},
 {id:'centrale',th:{ecologie_energie:.3},t:'Incident dans une centrale nucléaire',d:()=>'Un incident sans conséquence sur la santé met un réacteur à l’arrêt.',a:[
  {l:'Réaffirmer votre confiance dans la filière',sub:'Cadres et retraités en hausse, jeunes en baisse',f:()=>{bump({cad:.04,ret:.04,jeu:-.03});return 'Vous réaffirmez votre confiance dans la filière nucléaire.'}},
  {l:'Réclamer d’accélérer les renouvelables',sub:'Jeunes et prof. intermédiaires en hausse, retraités en baisse',f:()=>{bump({jeu:.05,int:.03,ret:-.03});return 'Vous réclamez d’accélérer les renouvelables.'}}]},
 // médias et réseaux
 {id:'archive',t:'Une vieille vidéo ressort',d:()=>'Une vidéo d’il y a dix ans, où vous tenez des propos maladroits, circule sur les réseaux.',a:[
  {l:'Assumer et expliquer',sub:'Dynamique +0,3, image −1',f:()=>{s.me.elan+=.3*eff();s.me.img-=1;return 'Vous assumez et expliquez : image −1.'}},
  {l:'Présenter vos excuses',sub:'Image +1, dynamique −0,3',f:()=>{s.me.img+=1;s.me.elan-=.3;return 'Vous présentez vos excuses : image +1.'}}]},
 {id:'rumeur',t:'Une rumeur sur votre santé',d:()=>'Une rumeur sans fondement sur votre santé enfle sur les réseaux sociaux.',a:[
  {l:'Démentir avec humour en vidéo',sub:'Notoriété +2, image +1',f:()=>{s.me.not=Math.min(100,s.me.not+2);s.me.img+=1;return 'Votre démenti plein d’humour fait le tour des réseaux.'}},
  {l:'Porter plainte',sub:'Énergie −5, la rumeur s’éteint',f:()=>{s.energy-=5;return 'Vous portez plainte : la rumeur s’éteint.'}}]},
 {id:'docu',t:'Un documentaire sur votre parcours',d:()=>'Une chaîne propose de vous suivre pendant une semaine pour un documentaire.',a:[
  {l:'Accepter',sub:'Notoriété +4 ; un moment volé peut coûter de l’image',f:()=>{s.me.not=Math.min(100,s.me.not+4);if(R()<.3){s.me.img-=3;return 'Le documentaire montre un moment d’agacement : notoriété +4, image −3.'}s.me.img+=1;return 'Le documentaire vous montre sous un bon jour : notoriété +4, image +1.'}},
  {l:'Refuser poliment',sub:'Rien ne change',f:()=>'Vous déclinez le documentaire.'}]},
 {id:'influ',t:'Un influenceur vous invite',d:()=>'Un créateur de contenu suivi par des millions de jeunes veut vous interviewer.',a:[
  {l:'Accepter l’interview',sub:'Jeunes en hausse, notoriété +3, un risque de gaffe',f:()=>{bump({jeu:.06});s.me.not=Math.min(100,s.me.not+3);if(R()<.25){s.me.img-=3;return 'Une réponse maladroite devient virale : image −3.'}return 'Interview réussie : notoriété +3, percée chez les jeunes.'}},
  {l:'Décliner',sub:'Cadres un peu en hausse',f:()=>{bump({cad:.02});return 'Vous déclinez l’invitation.'}}]},
 {id:'truquee',t:'Une fausse vidéo truquée',d:()=>'Une vidéo truquée par intelligence artificielle vous fait dire l’inverse de votre programme.',a:[
  {l:'Dénoncer le trucage et porter plainte',sub:'Image +1, dynamique +0,3',f:()=>{s.me.img+=1;s.me.elan+=.3*eff();return 'Vous dénoncez le trucage : la presse vous suit.'}},
  {l:'Ne pas lui donner d’écho',sub:'Image −2',f:()=>{s.me.img-=2;return 'La fausse vidéo continue de circuler : image −2.'}}]},
 {id:'sondchoc',c:()=>s.P.nat.me<s.prev.nat.me,t:'Un sondage vous donne en net recul',d:()=>'Un institut vous donne en net recul. Votre équipe s’inquiète.',a:[
  {l:'Dramatiser pour mobiliser',sub:'Militants +1 000, dynamique +0,5',f:()=>{s.st.mil+=1;s.me.elan+=.5*eff();return 'Vous mobilisez vos troupes : militants +1 000.'}},
  {l:'Relativiser avec calme',sub:'Image +1',f:()=>{s.me.img+=1;return 'Vous relativisez : image +1.'}}]},
 // vie du parti
 {id:'patronko',forced:true,th:{fiscalite:.15},t:'Un grand patron monte au créneau',d:p=>{const e=ENTX(p.e),m=MIDX[p.m];return `${e.patron}, PDG ${deN(e.nom)} (${SECX(e.secteur).nom.toLowerCase()}), attaque votre programme${m?`, en particulier ${entMes(p.m)}`:''}, et laisse planer la menace de délocalisations.`},a:[
  {l:'Répondre sur le fond',sub:'Cadres et indépendants rassurés, image −1',f:p=>{bump({cad:.03,ind:.03});s.me.img-=1;return `Vous répondez point par point à ${ENTX(p.e).patron}.`}},
  {l:'Dénoncer le chantage',sub:'Ouvriers-employés et jeunes en hausse, cadres en baisse',f:p=>{bump({pop:.04,jeu:.03,cad:-.03});return `« Les emplois ne sont pas un otage » : votre réplique à ${ENTX(p.e).nom} porte auprès des salariés.`}},
  {l:'Ne pas répondre',sub:'Indépendants en baisse',f:()=>{bump({ind:-.02});return 'Vous laissez passer l’attaque ; les milieux économiques retiennent le silence.'}}]},
 {id:'patronok',forced:true,t:'Un grand patron salue votre programme',d:p=>{const e=ENTX(p.e),m=MIDX[p.m];return `Dans une tribune, ${e.patron}, PDG ${deN(e.nom)} (${SECX(e.secteur).nom.toLowerCase()}), salue votre programme${m?`, notamment ${entMes(p.m)}`:''}. Une entreprise ne peut pas financer une campagne : c’est un soutien d’image.`},a:[
  {l:'Remercier publiquement',sub:'Cadres et indépendants en hausse, ouvriers-employés en baisse',f:p=>{bump({cad:.04,ind:.03,pop:-.02});return `Vous saluez le soutien de ${ENTX(p.e).nom}.`}},
  {l:'Garder ses distances',sub:'Image +1',f:()=>{s.me.img+=1;return 'Vous remerciez sobrement : « Mon programme n’est l’affaire d’aucun intérêt particulier. »'}}]},
 {id:'fronde',forced:true,t:'Fronde dans le parti',d:()=>'Des cadres contestent ouvertement votre stratégie et réclament un bureau national.',a:[
  {l:'Réunir le bureau national',sub:'Unité +12, image −1',f:()=>{unite(12);s.me.img-=1;return 'Le bureau national apaise les tensions : unité +12, image −1.'}},
  {l:'Sanctionner les frondeurs',sub:'Unité +5, militants −1 000, image +1',f:()=>{unite(5);s.st.mil=Math.max(0,s.st.mil-1);s.me.img+=1;return 'Les frondeurs sont sanctionnés : unité +5, militants −1 000.'}}]},
 {id:'caisses',c:()=>s.pt&&s.pt.cash<.4,t:'Les caisses du parti sont vides',d:()=>'Le trésorier du parti alerte : il faut trouver de l’argent ou réduire les dépenses.',a:[
  {l:'Appel aux dons des adhérents',sub:'Trésorerie du parti +0,3 M€, unité −2',f:()=>{s.pt.cash+=.3;unite(-2);return 'Les adhérents mettent la main à la poche : trésorerie du parti +0,3 M€.'}},
  {l:'Réduire le train de vie',sub:'Unité −1, dynamique −0,3',f:()=>{unite(-1);s.me.elan-=.3;return 'Le parti réduit son train de vie.'}}]},
 {id:'dissident',c:()=>s.me.party!=='mov'&&s.pt&&s.pt.elus>50,init:()=>({by:pick(s.ai.filter(a=>!a.out)).id}),t:'Un élu soutient un adversaire',d:p=>`Un député de votre parti annonce qu’il votera pour ${cand(p.by).name}.`,a:[
  {l:'L’exclure du parti',sub:'Unité +3, élus locaux −20',f:()=>{unite(3);s.pt.elus=Math.max(0,s.pt.elus-20);return 'Le dissident est exclu : unité +3.'}},
  {l:'Laisser faire',sub:'Unité −5',f:()=>{unite(-5);return 'Vous laissez faire : unité −5.'}}]},
 {id:'afflux',c:()=>s.st.mil<25,t:'Afflux d’adhésions',d:()=>'Votre dernier meeting a provoqué une vague d’adhésions en ligne.',a:[
  {l:'Accueillir tout le monde',sub:'Militants +1 500, unité −2',f:()=>{s.st.mil+=1.5;unite(-2);return 'Militants +1 500, mais les anciens se sentent dépassés : unité −2.'}},
  {l:'Organiser une journée d’accueil',sub:'Militants +1 000, unité +2, trésorerie du parti −0,05 M€',f:()=>{s.st.mil+=1;unite(2);if(s.pt)s.pt.cash=Math.max(0,s.pt.cash-.05);return 'Journée d’accueil réussie : militants +1 000, unité +2.'}}]},
 {id:'motion',c:()=>s.me.party!=='mov',t:'Une motion interne réclame un virage',d:()=>'Une motion signée par un tiers des cadres réclame un changement de ligne.',a:[
  {l:'Intégrer une partie de leurs demandes',sub:'Unité +8, image −1',f:()=>{unite(8);s.me.img-=1;return 'Vous intégrez une partie de la motion : unité +8, image −1.'}},
  {l:'Tenir votre ligne',sub:'Unité −6, image +1',f:()=>{unite(-6);s.me.img+=1;return 'Vous tenez votre ligne : unité −6, image +1.'}}]},
 // équipe
 {id:'epuise',c:()=>s.lts.length>=2,init:()=>({id:(lt('dir')||pick(s.lts)).id}),t:'Un lieutenant épuisé',d:p=>`${LT(p.id).name} enchaîne les nuits blanches et frôle le surmenage.`,a:[
  {l:'Lui imposer une semaine de repos',sub:'Votre équipe n’agira pas la semaine prochaine, loyauté +1',f:p=>{s.flags.apMalus=1;const l=LT(p.id);if(l)l.loy=Math.min(5,l.loy+1);return 'Vous imposez une semaine de repos : loyauté +1.'}},
  {l:'Tenir le rythme',sub:'Loyauté −1, risque de perdre en efficacité',f:p=>{const l=LT(p.id);if(l){l.loy=Math.max(0,l.loy-1);if(R()<.3)l.comp=Math.max(1,l.comp-1)}return 'L’équipe tient le rythme, mais au prix de la fatigue.'}}]},
 {id:'bavard',c:()=>s.lts.length>=2,init:()=>({id:pick(s.lts).id}),t:'Des confidences dans la presse',d:p=>`Un quotidien publie des confidences de ${LT(p.id).name} sur les coulisses de votre campagne.`,a:[
  {l:'Le ou la recadrer',sub:'Sa loyauté −1, image +1',f:p=>{const l=LT(p.id);if(l)l.loy=Math.max(0,l.loy-1);s.me.img+=1;return 'Recadrage en interne : image +1.'}},
  {l:'S’en séparer',sub:'Vous perdez un lieutenant, image +1',f:p=>{const l=LT(p.id);if(l)dropLt(l);s.me.img+=1;return `${l?l.name:'Votre lieutenant'} quitte l’équipe.`}}]},
 {id:'debauche',c:()=>s.lts.length>=2,init:()=>({id:pick(s.lts).id,by:pick(s.ai.filter(a=>!a.out)).id}),t:'Tentative de débauchage',d:p=>`L’équipe de ${cand(p.by).name} propose un poste à ${LT(p.id).name}.`,a:[
  {l:'Lui proposer une promotion',sub:'0,1 M€, loyauté +1',f:p=>{s.st.cash-=.1;const l=LT(p.id);if(l)l.loy=Math.min(5,l.loy+1);return 'Promotion accordée : loyauté +1.'}},
  {l:'Ne rien faire',sub:'Un ambitieux peut partir',f:p=>{const l=LT(p.id);if(l&&l.amb>l.loy){dropLt(l);return `${l.name} part chez ${cand(p.by).name}.`}if(l)l.loy=Math.min(5,l.loy+1);return `${l?l.name:'Votre lieutenant'} reste fidèle : loyauté +1.`}}]},
 // régions et élus
 {id:'invitreg',init:()=>({r:pick(REGS.filter(x=>!['om','cor'].includes(x.id))).id}),t:'Une invitation en région',d:p=>`Le président de la région ${RG(p.r).l} vous invite à visiter un grand chantier.`,a:[
  {l:'Accepter',sub:'Percée dans la région, énergie −10',f:p=>{s.me.regB[p.r]=(s.me.regB[p.r]||0)+.06;s.energy-=10;return `Visite réussie en ${RG(p.r).l}.`}},
  {l:'Décliner poliment',sub:'Rien ne change',f:()=>'Vous déclinez l’invitation.'}]},
 {id:'mairegv',c:()=>s.week<=DEADLINE,init:()=>({r:pick(['idf','ara','paca','occ','na','hdf','pdl','ge']).toString()}),t:'Un maire de grande ville hésite',d:p=>`Le maire d’une grande ville de la région ${RG(p.r).l} hésite à vous apporter son soutien.`,a:[
  {l:'Lui promettre un grand projet pour sa ville',sub:'Parrainages +25, percée dans la région',f:p=>{addParr(25,{reg:p.r});s.me.regB[p.r]=(s.me.regB[p.r]||0)+.04;return 'Le maire vous soutient : parrainages +25.'}},
  {l:'Ne rien promettre',sub:'Image +1',f:()=>{s.me.img+=1;return 'Vous refusez les promesses de circonstance : image +1.'}}]},
 {id:'viechere',th:{pouvoir_achat:.2},t:'Vie chère en outre-mer',d:()=>'Des manifestations contre la vie chère paralysent plusieurs territoires d’outre-mer.',a:[
  {l:'Vous rendre sur place',sub:'Forte percée en outre-mer, 0,1 M€, énergie −20',f:()=>{s.me.regB.om=(s.me.regB.om||0)+.1;s.st.cash-=.1;s.energy-=20;return 'Vous êtes en outre-mer aux côtés des habitants.'}},
  {l:'Proposer un plan contre la vie chère',sub:'Percée modérée en outre-mer, notoriété +1',f:()=>{s.me.regB.om=(s.me.regB.om||0)+.04;s.me.not=Math.min(100,s.me.not+1);return 'Vous proposez un plan contre la vie chère.'}}]},
 {id:'censure',forced:true,th:{institutions:.3},t:'Motion de censure',d:()=>`L’opposition dépose une motion de censure contre le gouvernement ${pmName()}. Il faut ${MAJ_ABS} voix pour le renverser.`,a:[
  {l:()=>s.me.party==='mov'?'Soutenir la censure':'Faire voter la censure par vos députés',sub:'Dynamique +0,5, image −1 ; le gouvernement peut tomber',f:()=>{s.me.elan+=.5*eff();s.me.img-=1;const r=censureVote(true);return r.ok?`La censure est adoptée avec ${r.pour} voix : le gouvernement tombe.`:`La censure échoue avec ${r.pour} voix.`}},
  {l:()=>s.me.party==='mov'?'Appeler à la stabilité':'Ne pas voter la censure',sub:'Image +1, unité du parti −3',f:()=>{s.me.img+=1;unite(-3);const r=censureVote(false);return r.ok?`Malgré vous, la censure est adoptée (${r.pour} voix) : le gouvernement tombe.`:`La censure échoue (${r.pour} voix) ; vous apparaissez responsable.`}}]},
 {id:'censmaj',forced:true,th:{institutions:.3},t:'Motion de censure contre votre camp',d:()=>`L’opposition veut renverser le gouvernement ${pmName()}, issu de votre majorité. Il faut ${MAJ_ABS} voix.`,a:[
  {l:'Défendre le gouvernement à la tribune',sub:'Unité +4, le bilan pèse davantage sur vous',f:()=>{unite(4);s.pv.dist=Math.max(0,s.pv.dist-.1);const r=censureVote(false);return r.ok?`Le gouvernement tombe malgré votre défense (${r.pour} voix).`:`La censure échoue (${r.pour} voix) : vous avez tenu la majorité.`}},
  {l:'Rester en retrait',sub:'Le bilan pèse moins sur vous, unité −3',f:()=>{unite(-3);s.pv.dist=Math.min(.6,s.pv.dist+.1);const r=censureVote(false);return r.ok?`Le gouvernement tombe (${r.pour} voix) ; vous restez à distance.`:`La censure échoue (${r.pour} voix).`}}]},
 {id:'mairesh',th:{institutions:.15},c:()=>s.week<DEADLINE-1&&s.st.parr<500,t:'Des maires hésitent',d:()=>'Des maires ruraux hésitent à vous accorder leur parrainage.',a:[
  {l:'Promettre un plan pour les communes',sub:'Parrainages +50, indépendants en hausse',f:()=>{addParr(50);bump({ind:.04});return 'Plan communes annoncé : +50 parrainages.'}},
  {l:'Laisser faire',sub:'Parrainages +10',f:()=>{addParr(10);return 'Quelques maires signent quand même : +10.'}}]},
 {id:'don',th:{institutions:.15},t:'Une offre de financement',d:()=>'Un homme d’affaires propose de financer discrètement votre campagne, bien au-delà du plafond légal des dons.',a:[
  {l:'Refuser',sub:'Image +2',f:()=>{s.me.img+=2;return 'Vous refusez l’argent : image +2.'}},
  {l:'Accepter',sub:'+0,6 M€… pour l’instant',f:()=>{s.st.cash+=.6;s.flags.dirty=1;return 'Les caisses se remplissent : +0,6 M€.'}}]},
 {id:'justice',th:{institutions:.25},c:()=>s.flags.dirty&&s.week>=7,t:'Enquête judiciaire',d:()=>'La justice ouvre une enquête sur le financement de votre campagne.',a:[
  {l:'Nier en bloc',sub:'Image −12, dynamique −2,5',f:()=>{s.me.img-=12;s.me.elan-=2.5;return 'L’affaire vous colle à la peau : image −12.'}},
  {l:'Rembourser et s’expliquer',sub:'0,8 M€, image −6',f:()=>{spend(.8);s.me.img-=6;return 'Vous remboursez et vous expliquez : image −6.'}}]},
 {id:'sondage',t:'Sondage choc',d:()=>'Un institut publie une étude qui vous donne en net recul. Votre équipe doute.',a:[
  {l:'Dramatiser l’enjeu',sub:'Militants +2 000, dynamique +0,6',f:()=>{s.st.mil+=2;s.me.elan+=.6;return 'Vous mobilisez vos troupes.'}},
  {l:'Garder le cap',sub:'Image +1',f:()=>{s.me.img+=1;return 'Vous gardez le cap : image +1.'}}]},
 {id:'prixenergie',th:{ecologie_energie:.3,pouvoir_achat:.3},fx:()=>fictMove('inflation_energie_nov_2026',3+rint(4),'Flambée des prix de l’énergie (événement de la partie)'),t:'Flambée des prix de l’énergie',d:()=>`Nouvelle poussée des prix de l’énergie (fiction : ${fictTxt('inflation_energie_nov_2026')} sur un an). Les factures s’envolent et la campagne s’en empare.`,a:[
  {l:'Promettre un bouclier tarifaire',sub:'Percée chez les ouvriers et les retraités, les cadres doutent du coût',f:()=>{bump({pop:.06,ret:.05,cad:-.03});return 'Vous promettez de protéger les factures : percée populaire.'}},
  {l:'Appeler à la sobriété et à l’investissement',sub:'Percée chez les cadres et les jeunes, baisse chez les ouvriers',f:()=>{bump({cad:.05,jeu:.04,pop:-.04});return 'Vous plaidez pour la sobriété : les cadres et les jeunes suivent.'}}]},
 {id:'plansocial',th:{travail_social:.3,pouvoir_achat:.15},fx:()=>fictMove('chomage_t3_2026',.2+rint(2)/10,'Plans sociaux en série (événement de la partie)'),t:'Plans sociaux en série',d:()=>`Plusieurs sites industriels ferment. Le chômage remonte (fiction : ${fictTxt('chomage_t3_2026')}).`,a:[
  {l:'Se rendre sur place, aux côtés des salariés',sub:'Percée chez les ouvriers, dynamique +0,5',f:()=>{bump({pop:.07});s.me.elan+=.5;return 'Aux côtés des salariés : percée chez les ouvriers-employés.'}},
  {l:'Défendre un plan de reconversion',sub:'Image +2, percée chez les professions intermédiaires',f:()=>{s.me.img+=2;bump({int:.04});return 'Votre plan de reconversion est salué : image +2.'}}]},
 {id:'grandebat',forced:1,t:'Le grand débat à onze',d:()=>'Tous les candidats sur un même plateau, trois heures de direct.',a:[
  {l:'Viser le favori',sub:'Coup d’éclat ou fiasco, selon votre porte-parole',f:()=>{const lead=leader();if(R()<.35+.08*c('pp')){s.me.elan+=2;if(lead&&!lead.me)lead.elan-=1.2;return 'Votre attaque contre le favori fait mouche : dynamique +2.'}s.me.img-=3;return 'Votre attaque tombe à plat : image −3.'}},
  {l:'Dérouler votre programme',sub:'Dynamique +1, notoriété +3',f:()=>{s.me.elan+=1;s.me.not=Math.min(100,s.me.not+3);return 'Vous déroulez votre programme : dynamique +1.'}},
  {l:'Jouer la sérénité',sub:'Image +3',f:()=>{s.me.img+=3;return 'Vous apparaissez serein·e : image +3.'}}]}
];
const DYN={
 attaque:{t:'Vous êtes attaqué·e',d:p=>`${cand(p.by).name} vous accuse ${p.t==='flip'?'de girouettisme après vos revirements':p.t==='fin'?`de présenter un programme non financé : le Comité indépendant de chiffrage lui donne ${chiffrage(s.prog).comite.note}`:p.t==='vol'&&MIDX[p.m]?`de lui avoir pris sa mesure « ${MIDX[p.m].titre} », sans y croire`:p.t==='contra'&&MIDX[p.m]?`de dire tout et son contraire sur « ${MIDX[p.m].titre} »`:p.t==='chif'&&MIDX[p.m]?`de bâtir sa campagne sur « ${MIDX[p.m].titre} », une mesure au chiffrage très incertain`:'d’irresponsabilité sur le thème « '+TH(p.t).l+' »'}.`,a:[
  {l:'Riposter sur les plateaux',sub:'Réussite selon votre porte-parole',f:p=>{const A=cand(p.by);if(R()<.35+.1*c('pp')){A.elan-=1;s.me.img+=1;return `Riposte réussie face à ${A.name} : image +1.`}s.me.img-=2;return 'Votre riposte s’enlise : image −2.'}},
  {l:'Ignorer et dérouler',sub:'Dynamique −0,6',f:()=>{s.me.elan-=.6;return 'Vous ignorez l’attaque : dynamique −0,6.'}},
  {l:'Contre-attaquer sur son bilan',sub:'Sa dynamique −1,5, votre image −2, il vous en voudra',f:p=>{const A=cand(p.by);A.elan-=1.5;A.grudge=(A.grudge||0)+1;s.me.img-=2;return `Contre-attaque contre ${A.name} : sa dynamique −1,5, votre image −2.`}}]},
 offre:{t:'Une offre de ralliement',d:p=>`À la peine dans les sondages, ${cand(p.by).name} propose de se retirer et d’appeler à voter pour vous${freePosts().length?', en échange d’un ministère':''}.`,a:[
  {l:'Accepter',sub:'Ses électeurs se reportent en partie sur vous',f:p=>{const k=cand(p.by),d=dist(k.x,s.me.x),post=[...freePosts()].sort((a,b)=>a.w-b.w)[0];absorb(k,.55-.3*d);s.rallied.push(k.id);let m=`${k.name} se retire et vous soutient.`;if(post){s.promises[post.id]={name:k.name,party:k.party};m+=` Promesse : ${post.l}.`}if(d>.55){s.me.img-=5;m+=' Alliance contre-nature : image −5.'}feed(`${k.name} se retire et rallie ${s.me.name}.`,true);return m}},
  {l:'Décliner',sub:'Il ou elle reste en course',f:p=>`Vous déclinez l’offre de ${cand(p.by).name}.`}]},
 trahison:{t:'Trahison en vue',d:p=>`${LT(p.id).name}, plus ambitieux·se que loyal·e, est approché·e par l’équipe de ${cand(p.to).name}.`,a:[
  {l:'Le ou la laisser partir',sub:'Image −4, l’adversaire gagne en dynamique',f:p=>{const l=LT(p.id),A=cand(p.to);dropLt(l);s.me.img-=4;A.elan+=1.5;feed(`${l.name} quitte l’équipe de ${s.me.name} pour celle de ${A.name}.`,true);return `${l.name} rejoint ${A.name} : image −4.`}},
  {l:'Le ou la retenir avec une promesse de ministère',sub:'Il ou elle reste, mais exigera son dû',f:p=>{const l=LT(p.id);l.loy=Math.max(l.loy,l.amb);l.prom=true;return `${l.name} reste, contre la promesse d’un ministère.`}}]},
 clash:{t:'Rivalité dans l’équipe',d:p=>`${LT(p.a).name} et ${LT(p.b).name} s’écharpent en pleine réunion stratégique. Toute l’équipe attend votre arbitrage.`,a:[
  {l:p=>`Donner raison à ${LT(p.a).name}`,sub:'L’un gagne en loyauté, l’autre en perd beaucoup',f:p=>{LT(p.a).loy=Math.min(5,LT(p.a).loy+1);LT(p.b).loy=Math.max(0,LT(p.b).loy-2);return `Vous tranchez pour ${LT(p.a).name}.`}},
  {l:p=>`Donner raison à ${LT(p.b).name}`,sub:'L’un gagne en loyauté, l’autre en perd beaucoup',f:p=>{LT(p.b).loy=Math.min(5,LT(p.b).loy+1);LT(p.a).loy=Math.max(0,LT(p.a).loy-2);return `Vous tranchez pour ${LT(p.b).name}.`}},
  {l:'Les réconcilier autour d’un dîner',sub:'Votre équipe n’agira pas la semaine prochaine',f:p=>{s.flags.apMalus=1;LT(p.a).rival=null;LT(p.b).rival=null;return 'Réconciliation obtenue, au prix d’une soirée entière.'}}]}
};
const EV=id=>EVENTS.find(e=>e.id===id)||DYN[id];
function bump(o){for(const g in o)s.me.segB[g]=(s.me.segB[g]||0)+o[g]}
function dropLt(l){if(!l)return;s.lts=s.lts.filter(x=>x!==l);s.lts.forEach(x=>{if(x.rival===l.id)x.rival=null})}
function leader(){const e=Object.entries(s.P.nat).filter(([k])=>k!=='div').sort((x,y)=>y[1]-x[1])[0];return cand(e[0])}
function evKey(id){return id}

const weekFin=()=>({dons:s.st.mil*.009+s.me.not/100*.05,costs:.12+.035*s.lts.length});
function endWeek(){
 if(s.phase!=='play'||s.queue.length)return;
 const {costs,dons}=weekFin();
 s.st.cash+=dons-costs;s.st.spent+=costs;s.flags.wfin={dons,costs};
 if(s.st.cash<0){s.lts.forEach(l=>l.loy=Math.max(0,l.loy-1));wl('Salaires payés en retard : loyauté de l’équipe −1.')}
 s.st.mil+=.3+.25*c('terr');
 if(s.pt){s.pt.cash+=.012*s.st.mil+.00012*s.pt.elus;s.pt.unite+=(60-s.pt.unite)*.05;if(s.pt.unite<35&&R()<.3&&!s.pend.some(p=>p.id==='fronde'))s.flags.fronde=1}
 s.feed=[];s.pend=[];salDecay();aiTurn();execTurn();maireSync();
 s.me.elan=clamp(s.me.elan*.85,-15,25);decay(s.me);s.energy=Math.min(100,s.energy+30);
 s.me.img=clamp(s.me.img,0,100);
 if(inPrim()){s.prim.me=clamp(s.prim.me+(s.P.nat.me>=s.flags.nat0?1.5:-1.5)+(R()-.55)*3,5,95)}
 checkMissions();
 const q=[];
 if(s.week===1)q.push({k:'ev',id:'voeux',p:{}});
 if(inPrim()&&s.week===1)q.push({k:'ev',id:'primdebat',p:{}});
 if(s.week===14)q.push({k:'ev',id:'grandebat',p:{}});
 if(s.pend.length)q.push(s.pend.find(p=>p.id==='offre')||s.pend[0]);
 const tr=s.lts.find(l=>l.amb-l.loy>=2&&R()<.25);
 if(tr){const al=s.ai.filter(a=>!a.out);if(al.length)q.push({k:'ev',id:'trahison',p:{id:tr.id,to:pick(al).id}})}
 const ra=s.lts.find(l=>l.rival&&l.role&&LT(l.rival)&&LT(l.rival).role);
 if(ra&&R()<.2)q.push({k:'ev',id:'clash',p:{a:ra.id,b:ra.rival}});
 const due=(s.suites||[]).filter(x=>x.w<=s.week);if(due.length&&q.length<2){const x=due[0];s.suites=s.suites.filter(y=>y!==x);if(evValid({id:x.id,p:x.p}))q.push({k:'ev',id:x.id,p:x.p})}
 if(s.flags.fronde){s.flags.fronde=0;q.push({k:'ev',id:'fronde',p:{}})}
 entTurn(q);
 if(q.length<2&&censureDue())q.push({k:'ev',id:s.me.party===PRES.party?'censmaj':'censure',p:{}});
 if(q.length<2){const pool=EVENTS.filter(e=>!e.forced&&!s.used.includes(e.id)&&(!e.c||e.c()));if(pool.length&&R()<.85){const e=pick(pool);s.used.push(e.id);q.push({k:'ev',id:e.id,p:e.init?e.init():{}})}}
 if(inPrim()&&s.week===PRIM_END)q.push({k:'prim'});
 q.forEach(x=>{if(x.k==='ev')evThemes(EV(x.id))});
 q.push({k:'une'});
 s.queue=q;polls();
}
function cleanQueue(){while(s.queue.length&&s.queue[0].k==='ev'&&!evValid(s.queue[0]))s.queue.shift()}
function evValid(q){const p=q.p||{};if(['scandale','scandale2','ambition','trahison','epuise','bavard','debauche'].includes(q.id)&&!LT(p.id))return false;if(q.id==='clash'&&!(LT(p.a)&&LT(p.b)))return false;if(['dissident','debauche'].includes(q.id)&&p.by&&cand(p.by).out)return false;if(q.id==='offre'&&(cand(p.by).out||s.ai.filter(o=>!o.out).length<=2))return false;return true}
function choose(i){
 cleanQueue();const q=s.queue[0];if(!q||q.k!=='ev')return;const E=EV(q.id),a=E.a[i];if(!a)return;
 const m=a.f(q.p||{});if(m)wl(m);{const al=typeof a.l==='function'?a.l(q.p||{}):a.l,et=typeof E.t==='function'?E.t(q.p||{}):E.t;wev(et+' : '+String(al).toLowerCase())}if(E.suite){const nx=E.suite(i,q.p||{});if(nx)(s.suites=s.suites||[]).push({id:nx.id,w:s.week+2+rint(3),p:nx.p||{}})}s.me.img=clamp(s.me.img,0,100);s.queue.shift();polls();
}
function primResult(){if(s.prim.res==null){const v=clamp(s.prim.me+(R()-.5)*6,2,98);s.prim.score=v;s.prim.res=v>=50?'win':'lose'}return s.prim}
function primContinue(leave){
 const pr=primResult();s.queue.shift();
 if(pr.res==='win'){addLog(`${s.me.name} remporte la primaire avec ${f1(pr.score)} % des voix.`);s.prim.done=1;return}
 if(!leave){s.phase='out';s.outWhy='prim';s.queue=[];return}
 const P=pObj(s.me.party);s.ai.push(mkCand(P));
 SEGS.forEach(g=>s.me.S0[g.id]=.03+.3*P.S0[g.id]);
 s.me.party='mov';s.me.col=MOVCOL;progChanged(s.me);setBase(s.me);
 s.me.img+=3;s.me.not=Math.min(100,s.me.not+5);s.st.cash*=.4;s.st.mil*=.4;addParr(-Math.round(s.st.parr*.5));
 s.prim.done=1;s.setup.party='mov';s.setup.mv=s.setup.mv||'Nouvel Élan';
 wl(`Battu·e à la primaire, ${s.me.name} claque la porte et lance ${pName('mov')}.`);feed(`${s.me.name} quitte ${P.name} et se présente en indépendant·e.`,true);polls();
}
function startWeek(){
 s.queue=[];s.week++;if(s.tuto!=null)s.tuto=null;s.sl={me:1,eq:s.flags.apMalus?0:1,pa:1};syncAp();s.flags.apMalus=0;s.wlog=[];
 if(s.week===DEADLINE+1){if(!parrOK()){s.phase='out';s.outWhy='parr';return}addLog('Le Conseil constitutionnel valide votre candidature.')}
 if(s.week>=OFFICIAL)s.me.not=Math.max(s.me.not,55);
 if(s.week>=TURNS){firstRound();return}
 polls();snap();newMissions();
}
function headline(){
 const big=s.feed.find(f=>f.big&&!/vous attaque/.test(f.t));
 const d=s.P.nat.me-s.prev.nat.me,ld=leader();
 if(big)return {h:big.t,sub:`Et vous ? ${f1(s.P.nat.me)} % des intentions de vote (${sg(d)}).`};
 if(d>=1)return {h:`${s.me.name} gagne ${f1(d)} points en une semaine`,sub:`La dynamique est de son côté : ${f1(s.P.nat.me)} % des intentions de vote.`};
 if(d<=-1)return {h:`Coup de froid pour ${s.me.name}`,sub:`Recul de ${f1(-d)} points, à ${f1(s.P.nat.me)} %.`};
 return {h:ld.me?`${s.me.name} conforte sa première place`:`${ld.name} toujours en tête`,sub:`${ld.me?'Vous êtes':ld.name+' est'} à ${f1(s.P.nat[ld.id])} %, vous à ${f1(s.P.nat.me)} %.`};
}

// premier tour, entre-deux-tours, second tour
function firstRound(){
 polls();const P=s.P,cs=actives(),noise={};cs.forEach(k=>noise[k.id]=1+(R()-.5)*.12);
 let t=0;cs.forEach(k=>t+=P.nat[k.id]*noise[k.id]);
 const nat=cs.map(k=>({id:k.id,name:k.name,party:k.party,col:k.col,me:!!k.me,v:P.nat[k.id]*noise[k.id]/t*100})).sort((a,b)=>b.v-a.v);
 const seg={},reg={};cs.forEach(k=>{seg[k.id]={};reg[k.id]={}});
 SEGS.forEach(g=>{let u=0;cs.forEach(k=>u+=P.seg[k.id][g.id]*noise[k.id]);cs.forEach(k=>seg[k.id][g.id]=P.seg[k.id][g.id]*noise[k.id]/u*100)});
 REGS.forEach(r=>{let u=0;cs.forEach(k=>u+=P.reg[k.id][r.id]*noise[k.id]);cs.forEach(k=>reg[k.id][r.id]=P.reg[k.id][r.id]*noise[k.id]/u*100)});
 const q=nat.filter(r=>r.id!=='div').slice(0,2).map(r=>r.id);
 s.r1={nat,seg,reg,q};s.phase='r1';s.queue=[];s.modal=null;
 if(!q.includes('me'))s.fin=money(false);
}
function money(final2){
 const v=s.r1.nat.find(r=>r.me).v,ceil=final2?CEIL2*.475:(v>=5?CEIL1*.475:CEIL1*.0475);
 const reimb=Math.min(s.st.spent,ceil);
 return {reimb,bal:s.st.cash+reimb-s.st.debt,v};
}
// recouvrement des programmes : mesures prises dans le même sens contre mesures opposées (0 à 1, 0,5 sans point commun)
function overlap(k,f){const a=k&&(k.me?s.prog:k.prog),b=f&&(f.me?s.prog:f.prog);if(!a||!b)return .5;let ag=0,op=0;
 for(const id in a.pos){const x=a.pos[id],y=b.pos[id];if(!x||!y)continue;if(x===y)ag++;else op++}return (ag+1)/(ag+op+2)}
// poids de l’affinité de report : distance gauche-droite, positions sur les 8 axes, recouvrement des programmes
const AFF_W=[.35,.2,.45];
function aff(k,f,g){
 let d=0,w=0;for(const t of THEMES){const sa=PREF[g][t.id][1];d+=sa*Math.abs(((k.pos||{})[t.id]??0)-((f.pos||{})[t.id]??0))/4;w+=sa}
 return AFF_W[0]*(1-dist(k.x,f.x))+AFF_W[1]*(1-d/w)+AFF_W[2]*overlap(k,f);
}
function startR2(){s.r2={opp:s.r1.q.find(id=>id!=='me'),neg:{},post:(freePosts()[0]||{}).id,deb:[],pts:0,topics:[]};s.r2.topics=debateTopics();s.r2.reps=s.r2.topics.map(debReplies);s.phase='r2';polls()}
const opp=()=>cand(s.r2.opp);
function transferShare(id,g){const k=cand(id),am=aff(k,s.me,g),ao=aff(k,opp(),g);return am**2/(am**2+ao**2)}
function natTransfer(id){let a=0,b=0;SEGS.forEach(g=>{const v=s.r1.seg[id][g.id]*g.w*g.t;a+=v*transferShare(id,g.id);b+=v});return a/b}
// négociations : un ministère, l'adoption d'une ou deux mesures de l'éliminé, ou les deux
function negDemand(k){if(!k||!k.prog)return [];const sc=id=>(k.prog.phare.includes(id)?2:0)+(statut(k.party,id)==='marqueur'?1:0);
 return progIds(k.prog,'pour').filter(id=>MIDX[id]&&s.prog.pos[id]!=='pour').sort((x,y)=>sc(y)-sc(x)).slice(0,2)}
const negChance=(id,post,mes)=>clamp(.15+memo(cand(id))+(natTransfer(id)-.5)*1.1+(post?post.w:0)+(mes?.12*negDemand(cand(id)).length:0)+.03*c('elus'),.05,.9);
function adoptMes(ids,dry){let img=0;for(const id of ids){if(s.prog.pos[id]==='contre')img+=revCost(id);if(!dry){(s.prog.hist[id]=s.prog.hist[id]||[]).push({week:s.week,pos:'pour',phare:false});s.prog.pos[id]='pour';dosFix(s.prog,id)}}return img}
// aperçu : report de voix, image et déficit si l'on adopte les mesures demandées
function negPreview(id){const k=cand(id),ms=negDemand(k);if(!ms.length)return null;
 const t0=natTransfer(id),d0=chiffrage(s.prog).def,save=JSON.stringify(s.prog),pos=s.me.pos,img=adoptMes(ms,true);
 ms.forEach(m=>s.prog.pos[m]='pour');s.me.pos=axisPos(s.me,s.prog);const t1=natTransfer(id),d1=chiffrage(s.prog).def;s.prog=JSON.parse(save);s.me.pos=pos;
 return {ms,t0,t1,img,d0,d1}}
function doNeg(id,mode){
 mode=mode||'post';const k=cand(id),post=mode==='mes'?null:POSTS.find(p=>p.id===s.r2.post),ms=mode==='post'?[]:negDemand(k);
 if(!k||s.r2.neg[id]||(mode!=='mes'&&(!post||s.promises[post.id]))||(mode!=='post'&&!ms.length))return;
 if(R()<negChance(id,post,mode!=='post')){s.r2.neg[id]='ok';let m=`${k.name} appelle à voter pour vous.`;
  if(post){s.promises[post.id]={name:k.name,party:k.party};s.lts.forEach(l=>l.loy=Math.max(0,l.loy-1));m+=` Promesse : ${post.l}.`}
  if(ms.length){const im=adoptMes(ms);s.me.img=clamp(s.me.img-im,0,100);progChanged(s.me);m+=` Vous reprenez ${ms.map(x=>`« ${MIDX[x].titre} »`).join(' et ')}${im?` (revirement : image −${f1(im)})`:''}.`}
  if(dist(k.x,s.me.x)>.55)s.me.img-=5;addLog(m)}
 else{s.r2.neg[id]='non';addLog(`${k.name} refuse de donner une consigne de vote.`)}
 s.r2.post=(freePosts()[0]||{}).id;
}
// Débat écrit (SPEC §10.3) : une séquence par thème saillant, trois répliques tirées des mesures des deux finalistes.
// poids des électeurs à convaincre : ceux des candidats éliminés au premier tour
function undec(){const o=s.r2.opp,w={};let T=0;SEGS.forEach(g=>{let v=0;s.r1.nat.forEach(x=>{if(!x.me&&x.id!==o)v+=(s.r1.seg[x.id]||{})[g.id]||0});w[g.id]=g.w*g.t*v;T+=w[g.id]});SEGS.forEach(g=>w[g.id]=T?w[g.id]/T:1/SEGS.length);return w}
// effet d'une position sur les indécis (−2 à +2)
function mesFit(id,pos,U){const es=PJ(MIDX[id]).effet_segments;let v=0;SEGS.forEach(g=>v+=U[g.id]*(es[g.id]||0));return (pos==='contre'?-1:1)*v}
function debateTopics(){const o=opp(),has=th=>MES.some(m=>m.theme===th&&(s.prog.pos[m.id]||(o.prog&&o.prog.pos[m.id])));
 const L=MTHEMES.filter(has).sort((x,y)=>(s.saillance[y]||1)-(s.saillance[x]||1));return [...L,...MTHEMES.filter(x=>!L.includes(x))].slice(0,4)}
function chiffreTxt(m){const b=m.budget||{},c=b.solde_md&&b.solde_md.central;if(!c)return '';const src=(((m.sources||[])[0]||{}).organisme||'').replace(/\s*\(([^)]*)\)/,', $1');return `${c<0?'coûte':'rapporte'} ${f1(Math.abs(c))} Md€${b.nature==='annuel'?' par an':''}${src?` (source : ${src})`:''}`}
const argOf=(m,side)=>{const a=((m.debat||{})[side==='pour'?'arguments_pour':'arguments_contre']||[])[0]||'';return a?' : '+(/^.[a-zéèêàç ]/.test(a)?a[0].toLowerCase()+a.slice(1):a):'.'};
function debReplies(th){
 const o=opp(),U=undec(),Ms=MES.filter(m=>m.theme===th),mine=Ms.filter(m=>s.prog.pos[m.id]),theirs=Ms.filter(m=>o.prog&&o.prog.pos[m.id]),L=MTH_L[th]||th;
 const best=mine.map(m=>({m,p:s.prog.pos[m.id],f:mesFit(m.id,s.prog.pos[m.id],U)+(s.prog.phare.includes(m.id)?.3:0)})).sort((x,y)=>y.f-x.f)[0];
 const tgt=theirs.map(m=>({m,p:o.prog.pos[m.id],f:mesFit(m.id,o.prog.pos[m.id],U)-(m.fiabilite_chiffrage==='faible'?.5:0)})).sort((x,y)=>x.f-y.f)[0];
 const oBest=theirs.filter(m=>o.prog.pos[m.id]==='pour').map(m=>({m,f:mesFit(m.id,'pour',U)})).sort((x,y)=>y.f-x.f)[0];
 const R={};
 if(best){const m=best.m,ch=best.p==='pour'?chiffreTxt(m):'';R.exp={m:m.id,fit:+mesFit(m.id,best.p,U).toFixed(2),fi:m.fiabilite_chiffrage,t:best.p==='pour'?`Je propose « ${m.titre} »${argOf(m,'pour')}${ch?` Cette mesure ${ch}, nous l’avons chiffrée.`:''}`:`Je refuse « ${m.titre} »${argOf(m,'contre')}`}}
 else R.exp={m:null,fit:0,t:`Sur « ${L} », je veux d’abord écouter les Français avant d’arrêter une mesure.`};
 if(tgt){const m=tgt.m,ch=tgt.p==='pour'?chiffreTxt(m):'';R.atk={m:m.id,fit:+mesFit(m.id,tgt.p,U).toFixed(2),fi:m.fiabilite_chiffrage,t:tgt.p==='pour'?`Vous promettez « ${m.titre} »${argOf(m,'contre')}${ch?` Votre mesure ${ch} : qui paiera ?`:''}`:`Vous refusez « ${m.titre} ». Pourtant${argOf(m,'pour')}`}}
 else R.atk={m:null,fit:0,t:`Sur « ${L} », votre programme est muet. Les Français méritent mieux qu’un silence.`};
 const shared=Ms.find(m=>s.prog.pos[m.id]&&o.prog&&o.prog.pos[m.id]===s.prog.pos[m.id]),el=s.r1.nat.filter(x=>!x.me&&x.id!==o.id&&x.id!=='div').sort((x,y)=>y.v-x.v)[0];
 R.ras={m:shared?shared.id:null,t:shared?`Sur « ${shared.titre} », nous sommes d’accord : je m’engage à la faire voter dès l’été, avec toutes les bonnes volontés.`:`Sur « ${L} », je tends la main aux électeurs${el?` de ${el.name}`:''} : leurs attentes seront dans mon gouvernement.`};
 R.ofi=oBest?oBest.m.fiabilite_chiffrage:null;R.om=oBest?oBest.m.id:null;return R}
// avantage attendu de « Expliquer » sur ce thème (sert à l'interface et au bot d'équilibrage)
function fitAdv(th){const i=s.r2.topics.indexOf(th),R=(s.r2.reps||[])[i];if(!R)return 0;return R.exp.m?.5*R.exp.fit+.4*(s.prog.credibilite-60)/40:-.3}
function debate(k){
 const n=s.r2.deb.length;if(n>=4)return;const o=opp(),th=s.r2.topics[n],w=STY[o.party]||STY.mov,R0=(s.r2.reps||[])[n]||debReplies(th),rp=R0[k]||{};
 let x=R(),os='ras';for(let i=0;i<3;i++){if(x<w[i]){os=SK[i];break}x-=w[i]}
 let g=k===os?.2:BEATS[k]===os?1.2:-1.2,fc=null;
 if(k==='exp'){g+=fitAdv(th);if(rp.m&&rp.fi==='faible'&&R()<.5){g-=.8;fc='me'}}
 else if(k==='atk')g+=rp.m?-.35*rp.fit+(rp.fi==='faible'?.4:0)-.1:-.3;
 else g+=(s.me.img-50)/40+(rp.m?.3:0);
 if(os==='exp'&&R0.ofi==='faible'&&R()<.35){g+=.5;fc=fc||'opp'}
 g+=.12*c('pp');s.r2.pts+=g;s.r2.deb.push({t:th,k,o:os,g,fc});
}
function finish(){
 const me=s.me,o=opp();let P=0,O=0;
 s.r2.oppDeal={};s.r1.nat.forEach(r=>{if(r.me||r.id===o.id||r.id==='div'||s.r2.neg[r.id]==='ok')return;if(R()<.55*(1-natTransfer(r.id))){s.r2.oppDeal[r.id]=1;addLog(`${cand(r.id).name} appelle à voter pour ${o.name}.`)}});
 SEGS.forEach(g=>{const W=g.w*g.t;let p=s.r1.seg.me[g.id],q=s.r1.seg[o.id][g.id];
  s.r1.nat.forEach(r=>{if(r.id==='me'||r.id===o.id)return;const v=s.r1.seg[r.id][g.id];
   if(r.id==='div'){p+=v*.25;q+=v*.25;return}
   const k=cand(r.id),am=aff(k,me,g.id),ao=aff(k,o,g.id);let sh=am**2/(am**2+ao**2);if(s.r2.neg[r.id]==='ok')sh=Math.min(.95,sh+.2);else if(s.r2.oppDeal&&s.r2.oppDeal[r.id])sh=Math.max(.05,sh-.2);
   const ab=clamp(.2+.7*(1-Math.max(am,ao)),.2,.75);p+=v*(1-ab)*sh;q+=v*(1-ab)*(1-sh)});
  P+=W*p;O+=W*q});
 const pct=clamp(P/(P+O)*100-2.5+s.r2.pts*.5+(me.img-o.img)*.05+(R()-.5)*5,1,99);
 const nA=s.rallied.length+Object.values(s.r2.neg).filter(v=>v==='ok').length;
 const sh=clamp(.2+(pct-50)*.012+.035*nA+(me.img-50)*.002+(me.party==='mov'?-.03:.03),.08,.78);
 s.fin={...money(true),p:pct,win:pct>50,seats:Math.round(577*sh),gov:{}};s.phase='fin';
}
