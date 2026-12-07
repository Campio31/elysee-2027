// Élysée 2027 · données du jeu (partis, électorat, régions, thèmes). Tout est fictif, inspiré de la vie politique française.
// Six familles d’électeurs (le découpage d’avant le lot I) : clés des réglages anciens (socles, effets des mesures, bonus).
const FAM=[
 {id:'jeu',l:'Jeunes (18-29 ans)',s:'Jeunes',w:.14,t:.55},
 {id:'pop',l:'Ouvriers et employés',s:'Ouvriers-employés',w:.26,t:.65},
 {id:'int',l:'Professions intermédiaires',s:'Prof. intermédiaires',w:.14,t:.75},
 {id:'cad',l:'Cadres et professions libérales',s:'Cadres',w:.12,t:.82},
 {id:'ind',l:'Indépendants et agriculteurs',s:'Indépendants',w:.08,t:.78},
 {id:'ret',l:'Retraités',s:'Retraités',w:.26,t:.85}
];
// Électorat (lot I) : 11 catégories. Poids régionaux et participation calculés à partir de data/electorat.json (Insee) ;
// le rattachement de chaque catégorie aux six familles (p) est un réglage de jeu.
const EL=typeof ELECTORAT!=='undefined'?ELECTORAT:null;
const SEGS=EL.categories.map(c=>({id:c.id,l:c.l,s:c.s,p:c.famille,w:0,t:0}));
// Valeur d'un réglage pour une catégorie : clé propre à la catégorie, sinon moyenne de ses familles pondérée par p (déf. pour une famille absente).
const fx=(d,g,def=0)=>{if(d[g.id]!=null)return d[g.id];let v=0;for(const f in g.p)v+=g.p[f]*(d[f]??def);return v};
const famOf=id=>{const g=SEGS.find(x=>x.id===id);if(!g)return id;let b=null;for(const f in g.p)if(b==null||g.p[f]>g.p[b])b=f;return b};
// Ajoute aux réglages indexés par famille la valeur de chaque catégorie (les clés de famille restent).
const xIn=(d,def=0)=>{SEGS.forEach(g=>{if(d[g.id]==null)d[g.id]=fx(d,g,def)});return d};
// Effets propres à une catégorie (lot I, réglage de jeu) : remplacent, pour cette catégorie, la valeur tirée des familles (parametres_jeu.effet_segments).
const ES_X={
 abroger_retraites_2023:{fp:2},retraite_65_ans:{fp:-1},enseignants_plus_10:{fp:2},point_indice_enseignants:{fp:2},policiers_10000:{fp:1},privatiser_audiovisuel:{fp:-1},
 smic_1600_net:{ce:-2,ag:-1},exonerer_hausses_salaires:{ce:1},surtaxe_is_perenne:{ce:-2},cvae_2028:{ce:2},cir_divise_par_deux:{ce:-2},taxe_rachats_actions:{ce:-1},
 heures_sup_totales:{ce:1},supprimer_deux_feries:{ce:1},semaine_32h:{ce:-2,ag:-2},
 rsa_des_18_ans:{etu:2,ch:2},durcir_assurance_chomage:{ch:-2},allocation_sociale_unifiee:{ch:-1},cheque_energie_double:{ch:2},cantine_gratuite:{ch:1},
 supprimer_zfe:{ag:2},moratoire_eolien:{ag:1},tva_energie_5_5:{ag:2},annuler_hausse_taxe_avion:{etu:-1}};
const THEMES=[
 {id:'pa',l:'Pouvoir d’achat',a:'Hausse du SMIC et blocage des prix',b:'Baisse des impôts et des charges'},
 {id:'rtr',l:'Retraites',a:'Retour de l’âge légal à 62 ans',b:'Report de l’âge légal à 65 ans'},
 {id:'secu',l:'Sécurité et justice',a:'Prévention et police de proximité',b:'Fermeté pénale et peines plancher'},
 {id:'imm',l:'Immigration',a:'Accueil et régularisations',b:'Forte réduction des entrées'},
 {id:'eco',l:'Écologie',a:'Planification écologique ambitieuse',b:'Refus de l’écologie « punitive »'},
 {id:'eur',l:'Europe',a:'Plus d’intégration européenne',b:'Souveraineté nationale d’abord'},
 {id:'san',l:'Santé',a:'Grand plan pour l’hôpital public',b:'Liberté d’organisation et place du privé'},
 {id:'inst',l:'Institutions',a:'Proportionnelle et VIe République',b:'Ve République et exécutif fort'}
];
// préférence (-2 = pôle a, +2 = pôle b) et importance (0 à 1) de chaque thème pour chaque segment
const PREF={
 jeu:{pa:[-1,.6],rtr:[-1,.3],secu:[-.5,.3],imm:[-.8,.4],eco:[-1.5,.8],eur:[-.5,.3],san:[-.5,.3],inst:[-1,.4]},
 pop:{pa:[-1.5,.9],rtr:[-1.5,.7],secu:[1,.6],imm:[1.2,.6],eco:[.5,.3],eur:[.8,.4],san:[-1,.5],inst:[-.3,.2]},
 int:{pa:[-.8,.6],rtr:[-1,.5],secu:[.3,.4],imm:[0,.4],eco:[-.8,.5],eur:[-.3,.3],san:[-1,.6],inst:[-.3,.2]},
 cad:{pa:[.8,.4],rtr:[.5,.3],secu:[.2,.3],imm:[-.4,.3],eco:[-.6,.5],eur:[-1.2,.5],san:[.3,.3],inst:[.2,.2]},
 ind:{pa:[1.5,.8],rtr:[.5,.4],secu:[1.2,.5],imm:[1,.5],eco:[1.3,.6],eur:[.8,.4],san:[.8,.3],inst:[.5,.2]},
 ret:{pa:[-.3,.5],rtr:[.3,.6],secu:[1.2,.7],imm:[.8,.5],eco:[0,.3],eur:[-.3,.4],san:[-.8,.7],inst:[.5,.3]}
};
const PARTIES=[
 {id:'rip',diff:'Moyen',name:'La Riposte',fam:'Gauche radicale',x:-.85,col:'#d7263d',cand:'Yanis Ferrand',cash:3.0,mil:14,parr:260,not:78,img:45,aggr:.6,
  pos:{pa:-2,rtr:-2,secu:-1,imm:-2,eco:-2,eur:1,san:-2,inst:-2},S0:{jeu:.30,pop:.16,int:.17,cad:.13,ind:.07,ret:.06}},
 {id:'tc',diff:'Très difficile',name:'Terre commune',fam:'Écologistes',x:-.55,col:'#2f9e55',cand:'Inès Vautrin',cash:1.6,mil:7,parr:200,not:52,img:55,aggr:.3,
  pos:{pa:-1,rtr:-1,secu:-1,imm:-2,eco:-2,eur:-2,san:-1,inst:-2},S0:{jeu:.12,pop:.04,int:.09,cad:.10,ind:.04,ret:.04}},
 {id:'pps',diff:'Difficile',name:'Parti du progrès social',fam:'Gauche sociale-démocrate',x:-.45,col:'#e0559b',cand:'Claire Dumontel',cash:4.2,mil:9,parr:360,not:58,img:52,aggr:.35,
  pos:{pa:-1,rtr:-1,secu:0,imm:-1,eco:-1,eur:-2,san:-2,inst:-1},S0:{jeu:.07,pop:.06,int:.12,cad:.12,ind:.06,ret:.10}},
 {id:'cap',diff:'Facile',name:'Cap central',fam:'Centre libéral',x:.1,col:'#e8a400',cand:'Gabriel Saint-Aubin',cash:5.5,mil:8,parr:330,not:75,img:48,aggr:.4,
  pos:{pa:1,rtr:2,secu:1,imm:0,eco:0,eur:-2,san:1,inst:1},S0:{jeu:.12,pop:.10,int:.18,cad:.30,ind:.17,ret:.27}},
 {id:'soc',diff:'Moyen',name:'Le Socle',fam:'Droite républicaine',x:.5,col:'#2b59c3',cand:'Bertrand Lacombe',cash:4.8,mil:10,parr:380,not:62,img:50,aggr:.45,
  pos:{pa:2,rtr:2,secu:2,imm:1,eco:1,eur:0,san:1,inst:2},S0:{jeu:.05,pop:.07,int:.09,cad:.15,ind:.20,ret:.18}},
 {id:'fs',diff:'Facile',name:'Front souverain',fam:'Droite nationale',x:.9,col:'#5b4fc0',cand:'Victor Delmas',cash:3.6,mil:16,parr:170,not:85,img:47,aggr:.55,
  pos:{pa:-1,rtr:-1,secu:2,imm:2,eco:2,eur:2,san:0,inst:1},S0:{jeu:.22,pop:.42,int:.23,cad:.10,ind:.33,ret:.25}}
];
// Socle par catégorie (lot I) : moyenne des familles, ajustée par S0X (réglage de jeu, multiplicatif).
const S0X={
 fp:{rip:1.15,tc:1.2,pps:1.3,cap:.9,soc:.85,fs:.75},
 ce:{rip:.4,tc:.6,pps:.7,cap:1.4,soc:1.4,fs:.6},
 ag:{rip:.5,tc:.7,pps:.8,cap:.8,soc:1.4,fs:1.2},
 ch:{rip:1.3,tc:.9,pps:.9,cap:.6,soc:.6,fs:1.15},
 etu:{rip:1.15,tc:1.4,cap:.9,soc:.7,fs:.6},
 ouv:{rip:.95,cap:.85,fs:1.1},
 ac:{soc:1.1,fs:1.05}};
PARTIES.forEach(P=>{xIn(P.S0);for(const g in S0X)if(S0X[g][P.id])P.S0[g]*=S0X[g][P.id]});
const DIVS0=xIn({jeu:.12,pop:.15,int:.12,cad:.10,ind:.13,ret:.10});
const MOVCOL='#0f9d9a',DIVCOL='#8a8fa8';
// populations arrondies (millions), composition sociale relative, tropismes partisans, position sur la carte schématique
const REGS=[
 {id:'idf',l:'Île-de-France',c:'IDF',pop:12.3,m:[1.3,.85,1.05,1.9,.7,.7],lean:{rip:.25,cap:.2,tc:.15,fs:-.45},xy:[3,1]},
 {id:'hdf',l:'Hauts-de-France',c:'HDF',pop:6.0,m:[1.05,1.25,.95,.75,.8,.95],lean:{fs:.3,rip:.05,cap:-.1},xy:[3,0]},
 {id:'ge',l:'Grand Est',c:'GE',pop:5.5,m:[1,1.15,1,.85,.9,1],lean:{fs:.25,soc:.05},xy:[4,1]},
 {id:'nor',l:'Normandie',c:'NOR',pop:3.3,m:[.9,1.15,1,.75,1.1,1.1],lean:{fs:.15,pps:.05},xy:[2,1]},
 {id:'bre',l:'Bretagne',c:'BRE',pop:3.4,m:[.95,.95,1.05,.9,1.1,1.1],lean:{pps:.2,cap:.15,tc:.1,fs:-.25},xy:[1,2]},
 {id:'pdl',l:'Pays de la Loire',c:'PDL',pop:3.9,m:[1,1,1.05,.9,1.1,1.05],lean:{cap:.15,soc:.1,fs:-.15},xy:[2,2]},
 {id:'cvl',l:'Centre-Val de Loire',c:'CVL',pop:2.6,m:[.9,1.05,1,.8,1.2,1.15],lean:{fs:.1,soc:.05},xy:[3,2]},
 {id:'bfc',l:'Bourgogne-Franche-Comté',c:'BFC',pop:2.8,m:[.9,1.1,1,.75,1.25,1.15],lean:{fs:.15},xy:[4,2]},
 {id:'na',l:'Nouvelle-Aquitaine',c:'NAQ',pop:6.1,m:[.95,.95,1,.9,1.15,1.15],lean:{pps:.1,cap:.05},xy:[2,3]},
 {id:'ara',l:'Auvergne-Rhône-Alpes',c:'ARA',pop:8.1,m:[1.05,1,1.05,1.1,1,.95],lean:{cap:.1,soc:.1,tc:.1},xy:[3.3,3]},
 {id:'occ',l:'Occitanie',c:'OCC',pop:6.0,m:[1,.95,1,.9,1.1,1.15],lean:{rip:.15,pps:.1,fs:.05},xy:[2.5,4]},
 {id:'paca',l:'Provence-Alpes-Côte d’Azur',c:'PACA',pop:5.1,m:[.95,.95,.95,.95,1.1,1.2],lean:{fs:.3,soc:.1,rip:-.1},xy:[3.7,4]},
 {id:'cor',l:'Corse',c:'COR',pop:.35,m:[.9,1,.95,.8,1.3,1.2],lean:{fs:.1,soc:.15},xy:[4.85,4.5]},
 {id:'om',l:'Outre-mer',c:'OM',pop:2.2,m:[1.2,1.2,.9,.6,1,.8],lean:{rip:.35,fs:.05,cap:-.15},xy:[0,4.3]}
];
// Calcul de l'électorat (lot I) : effectifs de 18 ans ou plus par région du jeu et par catégorie, poids nationaux, participation.
// Méthodes détaillées dans data/electorat.json (statut « calcul »).
function elCalc(){
 const R=EL.regions,FP=EL.fonction_publique,PA=EL.participation,A=PA.abstention_systematique_pct,G=['agriculteurs','artisans_commercants_chefs','cadres','prof_intermediaires','employes','ouvriers'];
 const occ={};G.forEach(g=>occ[g]=0);for(const k in R)G.forEach(g=>occ[g]+=R[k].actifs_15_64_par_groupe[g].dont_emploi);
 const fpN={cadres:FP.effectif*FP.parts_pct.cadres/100,prof_intermediaires:FP.effectif*FP.parts_pct.prof_intermediaires/100},eo=FP.effectif*FP.parts_pct.employes_ouvriers/100;
 fpN.employes=eo*occ.employes/(occ.employes+occ.ouvriers);fpN.ouvriers=eo*occ.ouvriers/(occ.employes+occ.ouvriers);
 const comp={},nat={};SEGS.forEach(g=>nat[g.id]=0);
 for(const k in R){const r=R[k],p=r.pop15_par_groupe,a=r.actifs_15_64_par_groupe,sc=r.scolarisation;
  const cho=g=>a[g].actifs-a[g].dont_emploi,fp=g=>fpN[g]?a[g].dont_emploi*fpN[g]/occ[g]:0;
  let occT=0,choT=0;G.forEach(g=>{occT+=a[g].dont_emploi;choT+=cho(g)});
  const ce=occT*EL.chefs_entreprise.part_actifs_occupes_pct/100,etu=sc['18_24'].scolarises+sc['25_29'].scolarises+sc['30_plus'].scolarises;
  const v={etu,ouv:p.ouvriers-cho('ouvriers')-fp('ouvriers'),emp:p.employes-cho('employes')-fp('employes'),
   pi:p.prof_intermediaires-cho('prof_intermediaires')-fp('prof_intermediaires'),cs:p.cadres-cho('cadres')-fp('cadres'),
   fp:fp('cadres')+fp('prof_intermediaires')+fp('employes')+fp('ouvriers'),ac:p.artisans_commercants_chefs-cho('artisans_commercants_chefs')-ce,ce,
   ag:p.agriculteurs-cho('agriculteurs'),ch:p.autres_inactifs-sc['15_17'].ensemble-etu+choT,re:p.retraites};
  const j=r.region_jeu;comp[j]=comp[j]||{n:0};SEGS.forEach(g=>{const x=Math.max(0,v[g.id]||0);comp[j][g.id]=(comp[j][g.id]||0)+x;comp[j].n+=x;nat[g.id]+=x})}
 let tot=0;SEGS.forEach(g=>tot+=nat[g.id]);
 for(const j in comp)SEGS.forEach(g=>comp[j][g.id]/=comp[j].n);
 const ab=x=>Array.isArray(x)?x.reduce((s,y)=>s+A[y],0)/x.length:typeof x==='object'?Object.keys(x).reduce((s,y)=>s+x[y]*A[y],0)/100:A[x];
 SEGS.forEach(g=>{const c=EL.categories.find(x=>x.id===g.id);g.w=nat[g.id]/tot;g.n=nat[g.id];g.ab=ab(c.abst);g.t=PA.presidentielle_t1_pct/100*(100-g.ab)/(100-A.ensemble)});
 REGS.forEach(r=>{if(comp[r.id])r.el=comp[r.id].n/1e6});
 return {comp,n:tot};
}
const ELC=elCalc();
const PROFILES=[
 {id:'min',name:'Ministre sortant·e',d:'Connu·e de tous, solide chez les retraités, usé·e par le pouvoir.',not:72,img:42,cash:.5,parr:40,interne:48,tw:{ret:1.2,cad:1.1}},
 {id:'dep',name:'Député·e frondeur·se',d:'Franc-tireur apprécié des actifs, notoriété à construire.',not:44,img:62,cash:0,parr:0,interne:42,tw:{pop:1.1,int:1.1}},
 {id:'mai',name:'Maire de grande ville',d:'Réseau d’élus et fief régional, peu connu·e ailleurs.',not:40,img:60,cash:.3,parr:140,interne:46,tw:{}},
 {id:'civ',name:'Figure de la société civile',d:'Neuf·ve, populaire chez les jeunes, sans réseau politique.',not:58,img:68,cash:.6,parr:-100,interne:36,tw:{jeu:1.3,cad:1.15}}
];PROFILES.forEach(p=>xIn(p.tw,1));
// niveau de difficulté, indépendant du parti choisi : me = bonus d'attractivité du joueur, ai = vigueur des adversaires
const LEVELS=[
 {id:'fac',l:'Découverte',d:'Adversaires moins mordants, trésorerie plus confortable, moins de gaffes.',me:.06,ai:.8,cash:1,gaffe:-.06},
 {id:'nor',l:'Classique',d:'Le jeu tel qu’il a été équilibré.',me:0,ai:1,cash:0,gaffe:0},
 {id:'dif',l:'Chevronné',d:'Adversaires offensifs, caisses plus vides, la moindre erreur se paie.',me:-.06,ai:1.25,cash:-.5,gaffe:.05}
];
const ORIS=[{x:-.5,l:'Plutôt à gauche',tw:{jeu:.05,int:.04}},{x:0,l:'Au centre',tw:{cad:.05,int:.04}},{x:.5,l:'Plutôt à droite',tw:{ind:.05,ret:.04}}];ORIS.forEach(o=>xIn(o.tw));
const ROLES=[
 {id:'dir',l:'Direction de campagne',h:'Amplifie l’effet de toutes vos actions'},
 {id:'pp',l:'Porte-parole',h:'Réduit les gaffes, gagne les ripostes et les débats'},
 {id:'prog',l:'Programme',h:'Estimation précise des effets d’une mesure, revirements moins coûteux'},
 {id:'tre',l:'Trésorerie',h:'Levées de fonds et prêts bancaires'},
 {id:'elus',l:'Relations avec les élus',h:'Parrainages et ralliements'},
 {id:'terr',l:'Terrain et militants',h:'Déplacements ciblés et recrutement de militants'}
];
const POSTS=[
 {id:'mat',l:'Matignon',d:'Premier ministre',w:.22},
 {id:'ber',l:'Bercy',d:'Économie et finances',w:.14},
 {id:'bea',l:'Place Beauvau',d:'Intérieur',w:.12},
 {id:'qo',l:'Quai d’Orsay',d:'Affaires étrangères',w:.08},
 {id:'edu',l:'Rue de Grenelle',d:'Éducation nationale',w:.06},
 {id:'tec',l:'Hôtel de Roquelaure',d:'Transition écologique',w:.06}
];
const NAMES=['Camille Ortiz','Hugo Bensaïd','Léa Fontanel','Karim Delorme','Sophie Marchal','Thomas Ribeiro','Nadia Kessler','Bastien Lavergne','Aïcha Durand','Paul-Henri Vasseur','Élodie Brunet','Malik Traoré'];
const RECRUITS=[
 {id:'r1',name:'Mathilde Carrère',bio:'Ancienne préfète, réputée pour sa rigueur.',spec:'dir',comp:5,loy:3,amb:4,cost:.25,min:12},
 {id:'r2',name:'Samir Haddad',bio:'Économiste médiatique, à l’aise en plateau.',spec:'pp',comp:4,loy:3,amb:3,cost:.15,min:8},
 {id:'r3',name:'Josiane Peyrol',bio:'Maire rurale au carnet d’adresses épais.',spec:'elus',comp:4,loy:4,amb:2,cost:.08,min:0},
 {id:'r4',name:'Quentin Morvan',bio:'Ancien trésorier de parti, connaît les banques.',spec:'tre',comp:4,loy:3,amb:2,cost:.12,min:5},
 {id:'r5',name:'Lina Benali',bio:'Militante associative très suivie par les jeunes.',spec:'terr',comp:3,loy:4,amb:3,cost:.05,min:0},
 {id:'r6',name:'Henri de Valbonne',bio:'Haut fonctionnaire, auteur de rapports sur tout.',spec:'prog',comp:5,loy:2,amb:4,cost:.2,min:10},
 {id:'r7',name:'Fanny Roussel',bio:'Ex-journaliste politique devenue communicante.',spec:'pp',comp:5,loy:2,amb:5,cost:.22,min:15},
 {id:'r8',name:'Marc Ollivier',bio:'Syndicaliste respecté, ancré dans le monde du travail.',spec:'terr',comp:4,loy:4,amb:2,cost:.1,min:6}
];
const STY={rip:[.55,.15,.3],fs:[.55,.2,.25],soc:[.35,.45,.2],cap:[.2,.55,.25],pps:[.2,.3,.5],tc:[.25,.25,.5],mov:[.33,.33,.34]};
const STYL={atk:'Attaquer',exp:'Expliquer votre projet',ras:'Rassembler'},SK=['atk','exp','ras'],BEATS={atk:'ras',exp:'atk',ras:'exp'};
const VISITS={etu:'Rencontre sur un campus',ouv:'Visite d’une usine',emp:'Journée dans un entrepôt et un supermarché',pi:'Rencontre avec des techniciens et des infirmiers',cs:'Débat dans un incubateur de start-up',fp:'Journée dans un hôpital et une école',ac:'Tournée des artisans et des commerces',ce:'Petit-déjeuner avec des patrons de PME',ag:'Visite d’exploitations agricoles',ch:'Rencontre dans une agence pour l’emploi',re:'Après-midi dans un club du troisième âge'};
// calendrier : premier tour le dimanche 18 avril 2027, second tour le dimanche 2 mai 2027
// Lot H : 52 semaines, du lundi 20 avril 2026 au 1er tour (18 avril 2027). Semaine 46 = clôture des parrainages (vendredi 12 mars 2027), 50 = campagne officielle (5 avril).
const START=[2026,3,20],TURNS=52,PRIM_END=6,DEADLINE=46,OFFICIAL=50,TREVE=[14,15,16,17,35,36],ETE=[14,15,16,17],PARR_OPEN=20,PRECAMP=20,W_VOEUX=36,W_DEBAT=48;
const CEIL1=16.851,CEIL2=22.509;
const PAPER='L’Écho national';

// Données réelles (js/data-reel.js, généré depuis data/*.json par tools/build-data.js).
// Les chiffres de budget, d'impacts et de la fiche pays sont sourcés ; le bloc parametres_jeu de chaque mesure est un réglage de jeu.
const MR=typeof MESURES_REEL!=='undefined'?MESURES_REEL:{meta:{},themes:[],mesures:[]};
const FP=typeof FICHE_PAYS!=='undefined'?FICHE_PAYS:{meta:{},sections:[],contexte:[]};
const MES=MR.mesures,MTHEMES=MR.themes;
const MTH_L={retraites:'Retraites',fiscalite:'Fiscalité',pouvoir_achat:'Pouvoir d’achat',travail_social:'Travail et social',immigration:'Immigration',education_jeunesse:'Éducation et jeunesse',defense:'Défense',securite_justice:'Sécurité et justice',ecologie_energie:'Écologie et énergie',europe:'Europe',institutions:'Institutions'};
const MTYPE_L={creer:'Créer',reformer:'Réformer',abroger:'Abroger',supprimer:'Supprimer'};
// validation au chargement : une mesure incomplète est signalée en console, sans bloquer le jeu
(function(){
 const pids=['rip','tc','pps','cap','soc','fs'],gids=['jeu','pop','int','cad','ind','ret'],bad=[];
 if(!MES.length)bad.push('aucune mesure chargée (js/data-reel.js absent ?)');
 MES.forEach((m,i)=>{const w=[],sm=m.budget&&m.budget.solde_md,pj=m.parametres_jeu||{};
  if(!m.id)w.push('id');if(!m.titre)w.push('titre');
  if(!sm||['bas','central','haut'].some(k=>typeof sm[k]!=='number'))w.push('budget.solde_md');
  if(!pj.effet_segments||gids.some(g=>typeof pj.effet_segments[g]!=='number'))w.push('effet_segments');
  if(!pj.accueil_par_camp||pids.some(p=>!pj.accueil_par_camp[p]))w.push('accueil_par_camp');
  if(!MTH_L[m.theme])w.push('theme');
  if(w.length)bad.push(`${m.id||'#'+i} : ${w.join(', ')}`)});
 if(bad.length&&typeof console!=='undefined')console.warn('Élysée 2027 · données de mesures incomplètes : '+bad.join(' ; '));
})();

// ===== Lot 2 : médias fictifs (SPEC-mesures §10.1) — titres inventés, chacun avec ses thèmes et son public =====
const MEDIAS=[
 {id:'aff',l:'Le Courrier des affaires',d:'Presse économique',th:['fiscalite','retraites','pouvoir_achat'],seg:['cad','ind']},
 {id:'aube',l:'L’Aube sociale',d:'Presse de gauche',th:['travail_social','pouvoir_achat','ecologie_energie'],seg:['int','pop']},
 {id:'direct',l:'Canal Direct',d:'Chaîne d’information en continu',th:['securite_justice','immigration','defense'],seg:['ret','pop'],not:3},
 {id:'clocher',l:'Le Clocher',d:'Presse régionale',th:['pouvoir_achat','ecologie_energie','institutions'],seg:['ret','ind'],reg:1},
 {id:'flux',l:'Flux',d:'Média en ligne des jeunes',th:['education_jeunesse','ecologie_energie','europe'],seg:['jeu']}
];
const ESQUIVES=['« Ce n’est pas le sujet qui préoccupe les Français ce matin. »','« Nous présenterons le détail en temps utile. »','« Je ne vais pas entrer dans ce jeu-là. »','« Laissez-moi d’abord finir de consulter. »'];
// ===== Lot M : médias. Réglages de jeu (fiction) : audience relative, minutes de politique par semaine, ligne éditoriale (bonus d’accueil par parti fictif) =====
const MED_X={aff:{aud:.5,min:60,lig:{cap:.2,soc:.2,rip:-.2}},aube:{aud:.4,min:60,lig:{pps:.2,tc:.15,rip:.15,fs:-.2,cap:-.1}},direct:{aud:.9,min:180,tv:1,lig:{fs:.15,soc:.1,tc:-.1}},clocher:{aud:.7,min:90,lig:{}},flux:{aud:.6,min:90,lig:{tc:.15,rip:.15,mov:.2,soc:-.1}}};
MEDIAS.forEach(M=>Object.assign(M,MED_X[M.id]||{}));
// Règles réelles du temps de parole pour l’élection présidentielle de 2027 (Arcom) ; w = première semaine de jeu concernée
const ARCOM={src:{organisme:'Arcom',titre:'Protéger le pluralisme politique',url:'https://www.arcom.fr/nous-connaitre-nos-missions/garantir-le-pluralisme-et-la-cohesion-sociale/proteger-le-pluralisme-politique'},per:[
 {id:'lib',w:0,l:'Avant la période électorale',d:'Avant le 4 janvier 2027, pas encore de décompte par candidat : les médias invitent qui ils veulent, dans le respect du pluralisme.'},
 {id:'eq',w:37,l:'Équité',d:'Du 4 janvier au 15 mars 2027 : temps de parole équitable, selon la représentativité de chaque candidat (résultats aux élections, nombre d’élus, sondages, contribution au débat).'},
 {id:'eqr',w:47,l:'Équité renforcée',d:'Du 16 mars au 4 avril 2027 : temps de parole et temps d’antenne équitables, dans des conditions de programmation comparables.'},
 {id:'ega',w:50,l:'Égalité',d:'À partir du 5 avril 2027, campagne officielle : temps de parole et temps d’antenne égaux pour tous les candidats.'}]};
// Débats télévisés (fiction) : de plus en plus fréquents à l’approche du vote
const TVD_W={38:'Premier débat télévisé',42:'Débat sur l’économie et le travail',45:'Débat des régions',48:'Le grand débat',50:'Débat de la campagne officielle',51:'Dernier débat avant le vote'};
// Instituts de sondage fictifs : la méthode sur- ou sous-représente certains segments (b), le bruit (sd) change chaque semaine.
const SONDEURS=[
 {id:'mer',l:'Institut Méridienne',m:'Enquête téléphonique',b:{ret:1.15,ind:1.05,jeu:.85},sd:.035},
 {id:'hex',l:'Baromètre Hexagone',m:'Quotas en face à face',b:{},sd:.025},
 {id:'qv',l:'Panel Quatre-Vents',m:'Panel en ligne',b:{jeu:1.2,cad:1.1,ret:.9},sd:.04},
 {id:'sdn',l:'Sondo-Net',m:'Questionnaire sur mobile',b:{pop:1.12,jeu:1.1,cad:.9,ret:.92},sd:.055}];
SONDEURS.forEach(I=>xIn(I.b,1));
// Carte de France simplifiée (Lot 5) : tracé dessiné pour le jeu à partir de coordonnées approximatives (longitude, latitude),
// sans données cartographiques tierces ; il suit la licence du jeu. Les frontières communes utilisent les mêmes points nommés.
const CPTS={
 // jonctions entre régions
 jHN:[1.70,49.25],jNIC:[1.50,48.92],jNCP:[.80,48.35],jBNP:[-1.07,48.52],jBN:[-1.55,48.62],jBP:[-2.45,47.50],jPNa:[-1.20,46.27],jCPN:[.05,47.10],
 jCNA:[2.25,46.42],jCAB:[2.95,46.80],jICB:[2.95,48.15],jIGB:[3.40,48.37],jIHG:[3.07,49.10],jHG:[4.10,49.98],jGB:[7.15,47.50],jBA:[5.90,46.27],
 jNAO:[2.06,44.93],jNO:[-.30,42.82],jAPO:[4.65,44.25],jOP:[4.23,43.47],jAP:[6.63,45.10],
 // Hauts-de-France
 h1:[1.60,50.40],h2:[1.58,50.87],h3:[2.55,51.09],h4:[3.15,50.78],h5:[4.00,50.35],h6:[4.05,49.40],h7:[3.60,49.05],h8:[2.60,49.25],h9:[1.75,49.70],hT:[1.37,50.06],
 // Normandie
 n1:[.55,49.85],n2:[.10,49.55],n3:[.20,49.45],n4:[-.20,49.30],n5:[-.90,49.38],n6:[-1.25,49.40],n7:[-1.25,49.70],n8:[-1.95,49.72],n9:[-1.85,49.40],n10:[-1.60,49.00],
 n11:[.85,48.65],n12:[.05,48.40],n13:[-.50,48.50],
 // Île-de-France
 i1:[1.60,48.45],i2:[1.95,48.30],i3:[2.40,48.13],i4:[3.50,48.85],
 // Grand Est
 g1:[4.85,50.15],g2:[5.40,49.60],g3:[5.90,49.50],g4:[6.36,49.47],g5:[7.00,49.15],g6:[7.60,49.07],g7:[8.20,48.97],g8:[7.80,48.60],g9:[7.58,48.00],g10:[7.55,47.58],
 g11:[6.80,47.82],g12:[6.00,47.95],g13:[5.40,47.65],g14:[4.85,47.90],g15:[4.30,47.95],
 // Bourgogne-Franche-Comté
 b1:[6.95,47.35],b2:[6.45,46.95],b3:[6.10,46.60],b4:[5.40,46.40],b5:[4.80,46.30],b6:[4.30,46.20],b7:[3.90,46.25],b8:[2.90,47.30],b9:[2.95,47.75],
 // Centre-Val de Loire
 c1:[.60,47.75],c2:[.25,47.60],c3:[.65,46.75],c4:[1.20,46.40],c5:[1.90,46.40],c6:[2.60,46.65],
 // Bretagne
 r1:[-2.10,47.60],r2:[-1.60,47.75],r3:[-1.25,47.75],r4:[-1.05,48.10],r5:[-3.00,47.55],r6:[-3.50,47.75],r7:[-4.35,47.80],r8:[-4.70,48.05],r9:[-4.40,48.30],r10:[-4.78,48.40],
 r11:[-4.60,48.62],r12:[-3.95,48.72],r13:[-3.20,48.85],r14:[-2.60,48.55],r15:[-2.00,48.65],
 // Pays de la Loire
 p1:[-1.80,46.48],p2:[-2.15,46.85],p3:[-2.00,47.10],p4:[-2.55,47.30],p5:[-.75,46.32],p6:[-.60,46.65],p7:[-.40,47.05],
 // Nouvelle-Aquitaine
 a1:[-1.15,46.10],a2:[-1.20,45.85],a3:[-1.07,45.57],a4:[-1.25,44.65],a5:[-1.25,44.30],a6:[-1.45,43.65],a7:[-1.78,43.37],a8:[-1.40,43.10],a9:[-1.00,43.00],
 a10:[-.05,43.25],a11:[-.10,43.60],a12:[.10,44.10],a13:[.60,44.35],a14:[1.00,44.65],a15:[1.45,45.00],a16:[2.15,44.85],a17:[2.45,45.40],a18:[2.30,45.90],
 // Auvergne-Rhône-Alpes
 u1:[6.15,46.15],u2:[6.80,46.40],u3:[6.85,46.05],u4:[7.05,45.90],u5:[7.15,45.25],u6:[6.20,44.85],u7:[5.50,44.50],u8:[4.05,44.35],u9:[3.90,44.75],u10:[3.25,44.85],u11:[2.85,44.65],
 // Occitanie
 o1:[.70,42.85],o2:[1.45,42.60],o3:[2.00,42.40],o4:[3.17,42.43],o5:[3.05,42.90],o6:[3.25,43.25],o7:[3.70,43.40],o8:[4.10,43.55],o9:[4.45,43.70],
 // Provence-Alpes-Côte d’Azur
 v1:[4.85,43.35],v2:[5.35,43.20],v3:[5.95,43.08],v4:[6.60,43.18],v5:[7.00,43.55],v6:[7.50,43.78],v7:[7.70,44.15],v8:[6.90,44.40],v9:[7.00,44.85],
 // Corse
 k1:[9.40,43.00],k2:[9.55,42.55],k3:[9.40,41.95],k4:[9.15,41.38],k5:[8.80,41.55],k6:[8.60,41.90],k7:[8.60,42.35],k8:[8.90,42.65],k9:[9.30,42.70]};
const CARTE={
 hdf:'hT h1 h2 h3 h4 h5 jHG h6 h7 jIHG h8 jHN h9',
 nor:'hT h9 jHN jNIC n11 jNCP n12 n13 jBNP jBN n10 n9 n8 n7 n6 n5 n4 n3 n2 n1',
 idf:'jHN h8 jIHG i4 jIGB jICB i3 i2 i1 jNIC',
 ge:'jHG g1 g2 g3 g4 g5 g6 g7 g8 g9 g10 jGB g11 g12 g13 g14 g15 jIGB i4 jIHG h7 h6',
 bfc:'jIGB g15 g14 g13 g12 g11 jGB b1 b2 b3 jBA b4 b5 b6 b7 jCAB b8 b9 jICB',
 cvl:'jNIC i1 i2 i3 jICB b9 b8 jCAB c6 jCNA c5 c4 c3 jCPN c2 c1 jNCP n11',
 bre:'jBP r5 r6 r7 r8 r9 r10 r11 r12 r13 r14 r15 jBN jBNP r4 r3 r2 r1',
 pdl:'jBP r1 r2 r3 r4 jBNP n13 n12 jNCP c1 c2 jCPN p7 p6 p5 jPNa p1 p2 p3 p4',
 na:'jPNa p5 p6 p7 jCPN c3 c4 c5 jCNA a18 a17 a16 jNAO a15 a14 a13 a12 a11 a10 jNO a9 a8 a7 a6 a5 a4 a3 a2 a1',
 ara:'jCNA c6 jCAB b7 b6 b5 b4 jBA u1 u2 u3 u4 u5 jAP u6 u7 jAPO u8 u9 u10 u11 jNAO a16 a17 a18',
 occ:'jNO a10 a11 a12 a13 a14 a15 jNAO u11 u10 u9 u8 jAPO o9 jOP o8 o7 o6 o5 o4 o3 o2 o1',
 paca:'jOP o9 jAPO u7 u6 jAP v9 v8 v7 v6 v5 v4 v3 v2 v1',
 cor:'k1 k2 k3 k4 k5 k6 k7 k8 k9'};

// ===== Le pouvoir en place (lot C) : président sortant, gouvernement, Parlement =====
// Personnages et compositions fictifs. Faits réels : 577 députés, 348 sénateurs, censure à la majorité absolue
// des députés (289), deux mandats présidentiels consécutifs au plus (Constitution, art. 6).
const PRES={name:'Hugues Valmorel',party:'cap',cote0:31};
const GOUV0=[['pm','Premier ministre','Delphine Aubrac'],['eco','Économie et Finances','Thibault Ronsard'],['int','Intérieur','Mathilde Vernoux'],['arm','Armées','Arnaud Lestrade'],['ae','Europe et Affaires étrangères','Sophie Castelbrun'],['trav','Travail et Solidarités','Karim Bellanger'],['educ','Éducation nationale','Agnès Tournier'],['sante','Santé','Paul Mercadier'],['eco2','Transition écologique','Léa Fontvieille'],['just','Justice','Rémi Quillard'],['agri','Agriculture','Odile Ferrandou']];
const GOUV_POOL=['Bastien Lormeau','Hélène Crozatier','Yasmina Delorge','Jean-Baptiste Ravier','Clémence Aubertin','Olivier Mazerand','Nadia Fourcadier','Grégoire Saumel','Anne-Lise Pradinot','Frédéric Ombredane','Laure Ventadour','Samir Hautecœur'];
const AN_SEATS={rip:75,tc:38,pps:66,cap:160,div:36,soc:62,fs:140}; // total 577
const SEN_SEATS={rip:18,tc:16,pps:64,cap:40,div:62,soc:140,fs:8};  // total 348
// ===== Lot L : projets de loi (regroupement des mesures en textes ; réglage de jeu) =====
const PROJETS=[
 {id:'pl_age',th:'retraites',t:'Projet de loi sur l’âge de la retraite',mes:['abroger_retraites_2023','retraite_65_ans','perenniser_suspension_retraites']},
 {id:'pl_pens',th:'retraites',t:'Projet de loi sur les pensions et le minimum vieillesse',mes:['gel_pensions_un_an','gel_prestations_et_pensions','aspa_seuil_pauvrete']},
 {id:'pl_patr',th:'fiscalite',t:'Projet de loi sur l’imposition du patrimoine',mes:['taxe_zucman','retablir_isf','supprimer_ifi','taxe_holdings_tresorerie','annuler_csg_capital_2026']},
 {id:'pl_entr',th:'fiscalite',t:'Projet de loi sur la fiscalité des entreprises',mes:['surtaxe_is_perenne','cir_divise_par_deux','cvae_2028','taxe_rachats_actions']},
 {id:'pl_ir',th:'fiscalite',t:'Projet de loi sur l’impôt sur le revenu',mes:['ir_14_tranches','baisser_plafond_qf','plafonner_quotient_conjugal','rabot_niches','fin_abattement_retraites']},
 {id:'pl_sal',th:'pouvoir_achat',t:'Projet de loi sur les salaires',mes:['smic_1600_net','exonerer_hausses_salaires','heures_sup_totales','heures_sup_csg']},
 {id:'pl_prix',th:'pouvoir_achat',t:'Projet de loi sur les prix et l’énergie',mes:['tva_energie_5_5','cheque_energie_double','tva_zero_premiere_necessite']},
 {id:'pl_trav',th:'travail_social',t:'Projet de loi sur le travail et l’emploi',mes:['semaine_32h','supprimer_deux_feries','durcir_assurance_chomage']},
 {id:'pl_soli',th:'travail_social',t:'Projet de loi sur les solidarités et la santé',mes:['rsa_des_18_ans','allocation_sociale_unifiee','franchises_doublees','supprimer_franchises']},
 {id:'pl_immi',th:'immigration',t:'Projet de loi sur l’immigration',mes:['ame_vers_amu','fin_droit_du_sol','cra_3000_places']},
 {id:'pl_ecole',th:'education_jeunesse',t:'Projet de loi sur l’école',mes:['enseignants_plus_10','point_indice_enseignants','cantine_gratuite','uniforme_generalise']},
 {id:'pl_def',th:'defense',t:'Projet de loi de programmation militaire',mes:['defense_3_5','defense_3','service_militaire','snu_generalise']},
 {id:'pl_secu',th:'securite_justice',t:'Projet de loi sur la sécurité et la justice',mes:['places_prison','policiers_10000']},
 {id:'pl_transp',th:'ecologie_energie',t:'Projet de loi sur les transports',mes:['annuler_hausse_taxe_avion','taxer_aerien','supprimer_zfe','leasing_social_double']},
 {id:'pl_ener',th:'ecologie_energie',t:'Projet de loi sur l’énergie et le logement',mes:['epr2_six','moratoire_eolien','maprimerenov_doubler']},
 {id:'pl_ue',th:'europe',t:'Projet de loi sur la contribution européenne',mes:['baisser_contribution_ue']},
 {id:'pl_inst',th:'institutions',t:'Projet de loi sur les institutions',mes:['proportionnelle','ric','reduire_parlementaires','vote_obligatoire']},
 {id:'pl_av',th:'institutions',t:'Projet de loi sur l’audiovisuel public',mes:['privatiser_audiovisuel']}];
// ===== Lot K : le parti en personnes (noms inventés, tirés au hasard ; toute ressemblance serait fortuite) =====
const PREN_F=['Anne','Claire','Sophie','Isabelle','Nathalie','Sandrine','Céline','Valérie','Hélène','Laure','Camille','Julie','Émilie','Agnès','Marion','Pauline','Delphine','Florence','Karine','Muriel','Aurélie','Élodie','Mathilde','Sabine','Corinne','Inès','Leïla','Nadia','Yasmina','Maëlle','Gaëlle','Solène','Bérénice','Odile','Josiane','Mireille','Christelle','Lucie','Margaux','Chloé'];
const PREN_M=['Pierre','Jean','Michel','Philippe','Alain','Bruno','Thierry','Laurent','Olivier','Stéphane','Nicolas','Julien','Sébastien','Antoine','François','Hervé','Pascal','Didier','Arnaud','Benoît','Guillaume','Mathieu','Yannick','Gilles','Damien','Rémi','Karim','Mehdi','Rachid','Hugo','Loïc','Erwan','Bastien','Cyril','Fabrice','Gérard','Serge','Thibault','Vincent','Xavier'];
const NOMS_F=['Arnoult','Bachelier','Bertin','Blanchard','Boisselier','Bonnefoy','Bouvier','Brunel','Castel','Chabert','Charpentier','Chevalier','Collin','Cordier','Courtois','Delorme','Desmarais','Dufresne','Duval','Escoffier','Faure','Ferrier','Fleury','Fournel','Gaillard','Garnier','Gauthier','Gilbert','Guérin','Hamel','Hébert','Jacquet','Joly','Lacroix','Laffont','Lambert','Langlois','Lebrun','Leclerc','Lefèvre','Legrand','Lemaire','Marchand','Martel','Masson','Mercier','Meunier','Michaud','Moulin','Navarro','Noël','Olivier','Paris','Pelletier','Perrin','Picard','Poirier','Prévost','Raynaud','Renard','Rivière','Roche','Rolland','Rousset','Roux','Sabatier','Sauvage','Simonet','Tessier','Thibault','Tournier','Vallet','Vasseur','Vidal','Vincent','Weber','Bensaïd','Haddouche','Kerbrat','Le Bihan','Etcheverry','Agostini','Nguyen','Diallo','Ferreira','Ortega'];
// rôles des cadres du parti
const CADRES_R=[{r:'sg',l:'Secrétaire général·e'},{r:'tre',l:'Trésorier·e'},{r:'pp',l:'Porte-parole'},{r:'jeu',l:'Responsable des jeunes'}];
// Lot J : voix fictives prises en compte aux dernières législatives et écart de parité des candidatures (réglages de jeu, pour l’aide publique)
const LEG={rip:{voix:4.6e6,par:.01},tc:{voix:1.9e6,par:0},pps:{voix:3.4e6,par:.02},cap:{voix:6.2e6,par:.03},soc:{voix:2.4e6,par:.09},fs:{voix:9.0e6,par:.05}};
// part de l’aide absorbée par la structure du parti, frais fixes hebdomadaires (M€), taux annuel de l’emprunt du parti (réglages)
const PT_CHARGE=.7,PT_FIXE=.02,PT_TAUX=.04;
const HEMI_ORD=['rip','tc','pps','div','cap','soc','fs'];
const N_DEP=577,N_SEN=348,MAJ_ABS=289;
// décisions hebdomadaires de l'exécutif : c = effet sur la cote, m = effet sur le candidat de la majorité sortante, ten = tension parlementaire
const EXEC=[
 {id:'ret',t:'Le gouvernement relance la réforme des retraites',th:{retraites:.35},c:-3,m:-.5,ten:.5},
 {id:'bouclier',t:'Décret : un bouclier sur les factures d’énergie',th:{pouvoir_achat:.25},c:2,m:.4,fx:['inflation_energie_nov_2026',-2,'Bouclier sur les factures (décision fictive du gouvernement)']},
 {id:'493',t:'Budget rectificatif : le gouvernement engage sa responsabilité (49.3)',th:{fiscalite:.3,institutions:.2},c:-3,m:-.4,ten:1},
 {id:'deplac',t:'Le président en déplacement en région : bain de foule',c:1,m:.2},
 {id:'sommet',t:'Le président reçoit les dirigeants européens à Paris',th:{europe:.25},c:2,m:.2},
 {id:'trafics',t:'Le ministre de l’Intérieur présente un plan contre les trafics',th:{securite_justice:.3},c:1,m:.3},
 {id:'regul',t:'Une circulaire durcit les règles de régularisation',th:{immigration:.3},c:0,m:.2,ten:.3},
 {id:'ecole',t:'Plan pour l’école : des classes moins chargées en primaire',th:{education_jeunesse:.25},c:1,m:.2},
 {id:'derape',t:'Polémique : un ministre dérape en interview',c:-2,m:-.3},
 {id:'econ',t:'Plan d’économies : le gouvernement gèle des crédits',th:{fiscalite:.3},c:-2,m:-.2,ten:.5,fx:['deficit_public_2027',-.1,'Gel de crédits (décision fictive du gouvernement)']},
 {id:'armees',t:'Les crédits militaires augmentent',th:{defense:.25},c:1,m:.2},
 {id:'crise_ok',t:'Gestion de crise saluée après des intempéries',th:{ecologie_energie:.15},c:3,m:.4},
 {id:'crise_ko',t:'Gestion de crise critiquée : le gouvernement sur la défensive',c:-3,m:-.5,ten:.3},
 {id:'chom_bas',t:'Le chômage recule légèrement, se félicite le gouvernement',th:{travail_social:.15},c:1,m:.3,fx:['chomage_t3_2026',-.1,'Chiffres du trimestre (fiction du jeu)']},
 {id:'chom_haut',t:'Le chômage repart à la hausse',th:{travail_social:.2},c:-2,m:-.3,fx:['chomage_t3_2026',.1,'Chiffres du trimestre (fiction du jeu)']},
 {id:'agri',t:'Loi d’urgence pour les agriculteurs présentée en Conseil des ministres',th:{ecologie_energie:.15},c:1,m:.2},
 {id:'affaire',t:'Un ministre mis en cause dans une affaire démissionne',c:-3,m:-.5,ten:.3,rem:1}];
// ===== Lot E : maires fictifs des grandes villes (les villes et leur population sont réelles, dans data/territoires.json) =====
// étiquette = parti fictif du jeu ('div' = sans étiquette) ; noms inventés
const MAIRES={
 paris:{maire:'Hélène Marchetti',party:'pps'},marseille:{maire:'Karim Benhaddou',party:'div'},lyon:{maire:'Juliette Arnaudet',party:'tc'},
 toulouse:{maire:'Bernard Castagné',party:'soc'},nice:{maire:'Philippe Roustan',party:'soc'},nantes:{maire:'Anne Le Goff',party:'pps'},
 montpellier:{maire:'Rémi Delcros',party:'pps'},strasbourg:{maire:'Élise Baumgartner',party:'tc'},bordeaux:{maire:'Nicolas Lafitte',party:'tc'},
 lille:{maire:'Fatima Ouali',party:'pps'},rennes:{maire:'Yann Kerjean',party:'pps'},toulon:{maire:'Gilles Ambrosini',party:'fs'},
 reims:{maire:'Catherine Moreuil',party:'soc'},saint_etienne:{maire:'Samir Haddad',party:'rip'},le_havre:{maire:'Laurent Quesnel',party:'cap'},
 dijon:{maire:'Isabelle Charmoy',party:'pps'},saint_denis_reunion:{maire:'Johan Técher',party:'div'},tours:{maire:'Marion Bellanger',party:'tc'},
 orleans:{maire:'Pierre-Yves Gaudin',party:'cap'},ajaccio:{maire:'Paul-Antoine Mariani',party:'div'}};
// position approximative (longitude, latitude) du chef-lieu de chaque département : sert seulement à placer les tuiles du cartogramme
const DEP_LL=Object.fromEntries('01:5.23,46.2 02:3.62,49.56 03:3.33,46.57 04:6.24,44.09 05:6.08,44.56 06:7.26,43.7 07:4.6,44.73 08:4.72,49.77 09:1.61,42.96 10:4.07,48.3 11:2.35,43.21 12:2.57,44.35 13:5.37,43.3 14:-0.37,49.18 15:2.44,44.93 16:0.16,45.65 17:-1.15,46.16 18:2.4,47.08 19:1.77,45.27 2A:8.74,41.92 2B:9.45,42.7 21:5.04,47.32 22:-2.76,48.51 23:1.87,46.17 24:0.72,45.18 25:6.02,47.24 26:4.89,44.93 27:1.15,49.02 28:1.49,48.45 29:-4.1,48 30:4.36,43.84 31:1.44,43.6 32:0.59,43.65 33:-0.58,44.84 34:3.88,43.61 35:-1.68,48.11 36:1.69,46.81 37:0.69,47.39 38:5.72,45.19 39:5.55,46.67 40:-0.5,43.89 41:1.33,47.59 42:4.39,45.44 43:3.88,45.04 44:-1.55,47.22 45:1.9,47.9 46:1.44,44.45 47:0.62,44.2 48:3.5,44.52 49:-0.55,47.47 50:-1.09,49.12 51:4.36,48.96 52:5.14,48.11 53:-0.77,48.07 54:6.18,48.69 55:5.16,48.77 56:-2.76,47.66 57:6.18,49.12 58:3.16,46.99 59:3.06,50.63 60:2.08,49.43 61:0.09,48.43 62:2.78,50.29 63:3.08,45.78 64:-0.37,43.3 65:0.08,43.23 66:2.9,42.7 67:7.75,48.58 68:7.36,48.08 69:4.84,45.76 70:6.15,47.62 71:4.83,46.31 72:0.2,48 73:5.92,45.57 74:6.13,45.9 75:2.35,48.86 76:1.1,49.44 77:2.66,48.54 78:2.13,48.8 79:-0.46,46.32 80:2.3,49.89 81:2.15,43.93 82:1.35,44.02 83:5.93,43.12 84:4.81,43.95 85:-1.43,46.67 86:0.34,46.58 87:1.26,45.83 88:6.45,48.17 89:3.57,47.8 90:6.86,47.64 91:2.44,48.63 92:2.21,48.89 93:2.44,48.91 94:2.46,48.79 95:2.07,49.04 971:0,0 972:1,0 973:2,0 974:3,0 976:4,0'.split(' ').map(x=>{const [k,v]=x.split(':');return [k,v.split(',').map(Number)]}));
// ===== Lot E : grandes entreprises FICTIVES (une par secteur ; seuls les chiffres du secteur sont réels, dans data/territoires.json) =====
// att = réglage de jeu : ce que l'entreprise attend de chaque mesure (+ si elle la soutient, − si elle la redoute). Aucune n'existe.
// Les personnes morales ne peuvent pas financer une campagne (code électoral, art. L52-8) : les patrons réagissent par des prises de position.
const ENTREPRISES=[
 {id:'hexa',nom:'Hexa Énergies',secteur:'energie',patron:'Martine Vasseur',att:{epr2_six:2,tva_energie_5_5:1,moratoire_eolien:-1,surtaxe_is_perenne:-1,cheque_energie_double:.5}},
 {id:'aerostral',nom:'Aérostral',secteur:'aero',patron:'Olivier Brunel',att:{defense_3_5:2,defense_3:1,taxer_aerien:-2,cir_divise_par_deux:-2,annuler_hausse_taxe_avion:1}},
 {id:'verlaine',nom:'Maison Verlaine',secteur:'luxe',patron:'Charlotte Desroches',att:{retablir_isf:-2,taxe_zucman:-2,supprimer_ifi:1,taxe_rachats_actions:-1,surtaxe_is_perenne:-1}},
 {id:'veloce',nom:'Véloce Automobiles',secteur:'auto',patron:'Stéphane Guérin',att:{leasing_social_double:2,supprimer_zfe:1,semaine_32h:-1,exonerer_hausses_salaires:1,cir_divise_par_deux:-1}},
 {id:'egide',nom:'Égide Systèmes',secteur:'defense',patron:'Alain Roche',att:{defense_3_5:2,defense_3:1,service_militaire:1,cir_divise_par_deux:-1}},
 {id:'granges',nom:'Granges de France',secteur:'agro',patron:'Sylvie Mercadier',att:{baisser_contribution_ue:-2,tva_zero_premiere_necessite:1,supprimer_deux_feries:1,smic_1600_net:-1}},
 {id:'hexabanque',nom:'Banque Hexagonale',secteur:'banque',patron:'Édouard Lemaire',att:{taxe_zucman:-2,taxe_rachats_actions:-2,retablir_isf:-1,taxe_holdings_tresorerie:-1,annuler_csg_capital_2026:1}}];
// Lot F : pays réels, dirigeants fictifs. att = accueil de chaque mesure par le partenaire (réglage de jeu, pas une donnée réelle).
const PARTENAIRES=[
 {id:'de',pays:'Allemagne',chef:'Katrin Hollweg',f:1,titre:'chancelière fédérale',att:{baisser_contribution_ue:-2,defense_3:1,defense_3_5:.5,moratoire_eolien:-.5,taxer_aerien:.5}},
 {id:'it',pays:'Italie',chef:'Marco Benedetti',titre:'président du Conseil',att:{baisser_contribution_ue:-.5,cra_3000_places:1,ame_vers_amu:.5,defense_3:.5}},
 {id:'es',pays:'Espagne',chef:'Javier Montalbán',titre:'président du gouvernement',att:{baisser_contribution_ue:-1.5,taxer_aerien:-1,defense_3_5:-.5,semaine_32h:.5}},
 {id:'pl',pays:'Pologne',chef:'Tomasz Wierzbicki',titre:'Premier ministre',att:{defense_3_5:2,defense_3:1,service_militaire:1,baisser_contribution_ue:-1,epr2_six:.5}},
 {id:'uk',pays:'Royaume-Uni',chef:'Eleanor Whitcombe',f:1,titre:'Première ministre',att:{defense_3_5:1,defense_3:.5,epr2_six:.5,cra_3000_places:.5}},
 {id:'us',pays:'États-Unis',chef:'Richard Callahan',titre:'président',att:{defense_3_5:2,defense_3:.5,taxe_zucman:-1,surtaxe_is_perenne:-.5,taxer_aerien:-.5}}];
// Dépêches internationales (fiction) : ten = effet sur la tension, th = thème rendu saillant.
const DEPECHES=[
 {ten:6,th:'defense',t:p=>`${p.pays} : ${p.chef} réunit son gouvernement en urgence après des incidents à une frontière de l’Union.`},
 {ten:2,th:'europe',t:p=>`${p.pays} : ${p.chef} propose un emprunt européen commun pour l’industrie de défense.`},
 {ten:2,th:'europe',t:p=>`Commerce : ${p.chef} (${p.pays}) réclame une « réciprocité stricte » dans les échanges avec l’Union.`},
 {ten:3,th:'ecologie_energie',t:p=>`Gaz : les cours européens repartent à la hausse, ${p.pays} annonce des stocks renforcés.`},
 {ten:-3,t:p=>`Coopération : ${p.chef} (${p.pays}) et Paris signent une déclaration commune sur la recherche spatiale.`},
 {ten:1,th:'immigration',t:p=>`Méditerranée : ${p.chef} (${p.pays}) demande une répartition européenne des demandeurs d’asile.`},
 {ten:-8,t:p=>`Désescalade : un cessez-le-feu fragile est annoncé dans une zone de crise, selon la diplomatie de ${p.pays}.`},
 {ten:3,th:'defense',t:p=>`${p.pays} : ${p.chef} annonce une hausse de son budget militaire.`}];
