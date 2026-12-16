/* ===== Chemistry explanations, mystery cases, worlds ===== */
const TMAP={};TESTS.forEach(t=>TMAP[t.id]=t);
SAMPLES.unknown={n:'Unknown X',c:'#eceee9'};

/* Reactions: shown after results are checked ("What happened chemically").
   Each item: h (heading), eq (equation text), n (note), from/to (color chips). */
const RX = {
 molisch:[
  {h:'1 · Acid breaks and dehydrates the sugar',eq:'Hexose  —(conc. H₂SO₄, −3 H₂O)→  5-hydroxymethylfurfural (HMF)',n:'Pentoses give furfural instead. Di- and polysaccharides are first hydrolyzed to monosaccharides by the acid.'},
  {h:'2 · Condensation with α-naphthol',eq:'HMF / furfural  +  2 α-naphthol  →  purple condensation product',n:'Forms only where the acid meets the sample, so it shows as a ring at the junction.',from:'#efece2',to:'#6b2b8a'}],
 benedict:[
  {h:'Copper(II) is reduced, the sugar is oxidized',eq:'R–CHO  +  2 Cu²⁺  +  5 OH⁻  →  R–COO⁻  +  Cu₂O↓  +  3 H₂O',n:'Citrate keeps Cu²⁺ dissolved in the alkaline reagent. Cu₂O (copper(I) oxide) is insoluble and brick-red.',from:'#2f6fd6',to:'#a3341c'},
  {h:'Why sucrose does not react',eq:'Glc(α1→β2)Fru: both anomeric carbons are locked, so there is no free –CHO',n:'Without a free aldehyde (or a ketone that can isomerize to one), there is nothing to donate electrons to Cu²⁺.'}],
 barfoed:[
  {h:'Reduction in a weakly acidic medium',eq:'R–CHO  +  2 Cu²⁺  +  2 H₂O  →  R–COOH  +  Cu₂O↓  +  4 H⁺',n:'Acetic acid makes Cu²⁺ a weaker oxidant, so only fast-reacting monosaccharides succeed within 2–3 minutes.',from:'#5b9ad6',to:'#a3341c'},
  {h:'The false-positive trap',eq:'Disaccharide  +  H₂O  —(H⁺, prolonged heat)→  2 monosaccharides',n:'Heat too long and the acid hydrolyzes disaccharides, which then give a late precipitate.'}],
 seliwanoff:[
  {h:'Fast dehydration of ketoses',eq:'Fructose  —(HCl, −3 H₂O, fast)→  5-HMF',n:'Aldoses dehydrate far more slowly, which is the basis of the test.'},
  {h:'Color formation',eq:'5-HMF  +  resorcinol  →  cherry-red condensation product',from:'#f4f2ea',to:'#c41e3f'},
  {h:'Sucrose turns red too',eq:'Sucrose  +  H₂O  —(H⁺)→  glucose  +  fructose',n:'The fructose released by acid hydrolysis then reacts.'}],
 bial:[
  {h:'Pentoses form furfural',eq:'Pentose  —(HCl, −3 H₂O)→  furfural',n:'Hexoses form HMF instead, which gives a muddy brown–olive color.'},
  {h:'Orcinol complex',eq:'Furfural  +  orcinol  —(Fe³⁺)→  blue-green complex',from:'#e6d27e',to:'#1f8a7a'}],
 iodine:[
  {h:'Forming the active iodine species',eq:'I₂  +  I⁻  ⇌  I₃⁻',n:'Iodine is dissolved in KI solution.'},
  {h:'Trapped inside the starch helix',eq:'Amylose helix  +  I₃⁻ / I₅⁻  →  blue-black starch–iodine complex',n:'Not a covalent reaction: polyiodide chains sit inside the helix and absorb light strongly. Heating unwinds the helix and the color fades, then it returns on cooling.',from:'#c98a2e',to:'#1b1e48'}],
 solubility:[
  {h:'A physical change, not a reaction',eq:'Non-polar lipid  +  non-polar solvent  →  solution     |     lipid  +  water  →  two layers',n:'"Like dissolves like": nothing new forms. Lipid molecules only mix with solvents of similar polarity.'}],
 spot:[
  {h:'A physical change, not a reaction',eq:'Lipid fills the gaps between paper fibers  →  less light scattering  →  translucent spot',n:'Water evaporates; lipids are non-volatile, so the spot stays.'}],
 sudan:[
  {h:'Partitioning of a dye',eq:'Sudan III (in water, insoluble)  →  Sudan III (dissolved in lipid)',n:'A physical process: the dye is far more soluble in fat than in water, so it moves into the oil layer.',from:'#e9f1f7',to:'#c8241c'}],
 acrolein:[
  {h:'Fats release glycerol on strong heating',eq:'Triglyceride  —(heat)→  glycerol  +  fatty acids',n:''},
  {h:'Glycerol is dehydrated to acrolein',eq:'C₃H₈O₃ (glycerol)  —(KHSO₄, heat)→  CH₂=CH–CHO (acrolein)  +  2 H₂O',n:'Acrolein is a toxic, pungent, eye-watering aldehyde. That is why the test is done in a fume hood.'}],
 saponification:[
  {h:'Alkaline hydrolysis of ester bonds',eq:'Triglyceride  +  3 NaOH  →  glycerol  +  3 R–COO⁻Na⁺ (soap)',n:'The soap molecules have a polar head and a non-polar tail, so they foam when shaken with water.'},
  {h:'Why cholesterol does not react',eq:'Cholesterol has an –OH group but no ester bond  →  no soap forms',n:'It is a non-saponifiable lipid (free cholesterol).'}],
 lb:[
  {h:'Dehydration, oxidation and sulfonation of the sterol',eq:'Cholesterol  —(acetic anhydride, conc. H₂SO₄)→  conjugated polyene sulfonic acids',n:'The color develops red → blue → bluish-green as the conjugated system grows. The reagents must be dry.',from:'#f2f4f2',to:'#1f7a5e'}],
 bromine:[
  {h:'Addition across the double bond',eq:'R–CH=CH–R′  +  Br₂  →  R–CHBr–CHBr–R′',n:'The product is colorless, so the orange color of bromine disappears. Each C=C consumes one Br₂.',from:'#e5862c',to:'#f3ecc8'}],
 biuret:[
  {h:'Copper complex with peptide nitrogens',eq:'Peptide (≥ 2 peptide bonds)  +  Cu²⁺  —(OH⁻)→  violet Cu²⁺–peptide complex',n:'In alkali, Cu²⁺ is coordinated by four deprotonated amide nitrogens from neighbouring peptide bonds. Free amino acids cannot provide them.',from:'#a9c9ea',to:'#7a3e9d'}],
 ninhydrin:[
  {h:'Oxidative deamination',eq:'α-Amino acid  +  2 ninhydrin  →  Ruhemann’s purple  +  R–CHO  +  CO₂  +  3 H₂O',n:'Proline and hydroxyproline (imino acids) give a yellow product instead.',from:'#f3edd2',to:'#4b2c8c'}],
 xantho:[
  {h:'Nitration of aromatic rings',eq:'Ar–H (Tyr, Trp)  +  HNO₃  —(heat)→  Ar–NO₂ (yellow)  +  H₂O',n:''},
  {h:'Color deepens in alkali',eq:'Nitro-tyrosine  +  OH⁻  →  nitrophenolate (orange)',from:'#efcf3a',to:'#e47a17'}],
 millon:[
  {h:'Reaction with the phenol of tyrosine',eq:'Tyrosine (phenol)  +  Hg²⁺ / HNO₂  —(heat)→  red mercury complex of nitrosotyrosine',n:'Mercury first precipitates the protein (white); on heating the precipitate turns brick-red.',from:'#f4f3ee',to:'#b23a2c'}],
 hopkins:[
  {h:'Condensation with the indole ring',eq:'Tryptophan (indole)  +  glyoxylic acid  —(conc. H₂SO₄)→  violet condensation product',n:'It forms at the acid layer, giving a ring at the junction.',from:'#efeddf',to:'#6d2c8a'}],
 sulfur:[
  {h:'Alkali releases sulfide',eq:'Cysteine / cystine  —(NaOH, boil)→  Na₂S  (S²⁻)',n:'The sulfur of methionine is not released this way.'},
  {h:'Black lead sulfide',eq:'S²⁻  +  Pb²⁺ (from lead acetate)  →  PbS↓ (black)',from:'#f1f0ec',to:'#231f1c'}]
};

/* Extra results so any mystery candidate can be run through any test of its world */
const MYS_EXTRA = {
 molisch:{ribose:pos('Purple ring at the junction','Ribose (a pentose) is dehydrated to furfural, which condenses with α-naphthol.',LAYER('#eeece2','#6b2b8a'))},
 benedict:{ribose:pos('Brick-red precipitate','Ribose is an aldose with a free aldehyde, so it is a reducing sugar.',BEN_POS)},
 barfoed:{
  ribose:pos('Red precipitate within 2 min','Monosaccharide: reduces Cu²⁺ quickly even in acid.',null,{tl:[[0,BAR_BLUE],[1,BAR_FAINT],[2,BAR_RED]]}),
  starch:neg('Blue solution, no precipitate at 2 min','A polysaccharide with very few reducing ends.',null,{tl:[[0,BAR_BLUE]]})},
 seliwanoff:{
  ribose:neg('Colorless / no red color','Ribose is not a ketohexose, so no rapid cherry-red color forms.',null,{tl:[[0,SEL_CL]]}),
  starch:neg('Colorless / no red color','Starch is made of glucose (an aldose), so there is no rapid red color.',null,{tl:[[0,SEL_CL],[6,SEL_LP]]})},
 bial:{
  sucrose:neg('Muddy brown / olive color','Its hexoses form HMF, not furfural.',{fill:'#857038'}),
  lactose:neg('Muddy brown / olive color','Its hexoses form HMF, not furfural.',{fill:'#857038'}),
  starch:neg('Muddy brown / olive color','Hydrolyzed to glucose (a hexose), which forms HMF.',{fill:'#857038'})},
 iodine:{
  fructose:neg('Yellow-brown (iodine color)','A monosaccharide cannot form a helix.',{fill:'#dba24a'}),
  lactose:neg('Yellow-brown (iodine color)','A disaccharide is too short to form a helix.',{fill:'#dba24a'}),
  ribose:neg('Yellow-brown (iodine color)','A monosaccharide cannot form a helix.',{fill:'#dba24a'})},
 acrolein:{coconut:pos('Sharp, pungent odor','Coconut oil is a triglyceride, so it contains glycerol.',{fill:'#4a2f17',odor:'Sharp, pungent odor'})},
 saponification:{
  coconut:pos('Soapy lather/foam forms','Coconut oil triglycerides are saponified to soap.',{fill:'#f1ecd8',cloud:true,foam:true}),
  glycerol:neg('No lather forms','Glycerol is the alcohol part of fats, not an ester, so no soap can form.',{fill:'#f2f2ec'})},
 lb:{
  coconut:neg('No green color (pale yellow-brown)','A triglyceride, not a sterol.',{fill:'#e3cf8e'}),
  glycerol:neg('No color change','Glycerol is not a sterol.',{fill:'#f1f5f8'})},
 bromine:{
  cholesterol:pos('Orange color disappears','Cholesterol has a C=C double bond in its B ring, which adds bromine.',{fill:'#f1f2ee'}),
  glycerol:neg('Orange color persists','Glycerol has no C=C double bonds.',{fill:'#e5862c'})}
};

const MYSTERY = {
 carb:{name:'Mystery Sugar',cands:['glucose','fructose','sucrose','lactose','starch','ribose'],tests:['molisch','benedict','barfoed','seliwanoff','bial','iodine'],portions:5,best:3,
  intro:'A bottle labeled only "X" was found on the reagent shelf. It is one of six carbohydrates. You have enough for 5 tests, so choose them wisely.'},
 lipid:{name:'Mystery Lipid',cands:['oil','coconut','cholesterol','glycerol'],tests:['acrolein','saponification','lb','bromine'],portions:4,best:2,
  intro:'An unlabeled lipid sample arrived from the stockroom. It is one of four lipid-related substances. You have enough for 4 tests.'},
 protein:{name:'Mystery Protein',cands:['albumin','casein','gelatin','glycine'],tests:['biuret','ninhydrin','xantho','millon','hopkins','sulfur'],portions:4,best:2,
  intro:'A white powder dissolved in water is either a protein or an amino acid. Four candidates, enough sample for 4 tests.'}
};
function resultFor(testId,cand){const t=TMAP[testId];return(t.res[cand])||(MYS_EXTRA[testId]&&MYS_EXTRA[testId][cand]);}

/* Worlds and levels for the level map */
const LEARN = {benedict:{name:"How Benedict's works"}};
const WORLDS = [
 {id:'basics',name:'Lab Basics',sub:'Earn your lab pass',color:'#0f8a7e',light:'#d7f3ee',icon:'🥽',levels:SKILLS.map(s=>'skill:'+s.id)},
 {id:'carb',name:'Carbohydrates',sub:'Sugars & starch',color:'#2f5bd3',light:'#dce6fb',icon:'🍬',levels:['test:molisch','test:benedict','test:barfoed','test:seliwanoff','test:bial','test:iodine','mys:carb']},
 {id:'lipid',name:'Lipids',sub:'Fats, oils & sterols',color:'#c27c0e',light:'#fbecd0',icon:'🧈',levels:['test:solubility','test:spot','test:sudan','test:acrolein','test:saponification','test:lb','test:bromine','mys:lipid']},
 {id:'protein',name:'Proteins',sub:'Peptides & amino acids',color:'#7c3aed',light:'#ece3fd',icon:'🥚',levels:['test:biuret','test:ninhydrin','test:xantho','test:millon','test:hopkins','test:sulfur','mys:protein']}
];
const TEST_ICON={molisch:'💜',benedict:'🔥',barfoed:'⏱',seliwanoff:'🍒',bial:'🟢',iodine:'⚫',solubility:'💧',spot:'📄',sudan:'🔴',acrolein:'👃',saponification:'🫧',lb:'🟩',bromine:'🟠',biuret:'🟣',ninhydrin:'🔮',xantho:'🟡',millon:'🧱',hopkins:'💍',sulfur:'⚫'};

/* ===== Extra negative samples (besides water) for every test =====
   Each entry: sample id → expected result. Inserted before the water control. */
SAMPLES.nacl={n:'Sodium chloride (1%)',c:'#eef3f6'};
SAMPLES.ethanol={n:'Ethanol',c:'#f1f5f8'};
const X=MYS_EXTRA;
const ADD_NEG={
 molisch:{
  glycine:neg('No purple ring','Glycine is an amino acid, not a carbohydrate, so acid cannot turn it into furfural or HMF.',LAYER('#eef3f6')),
  nacl:neg('No purple ring','Sodium chloride is an inorganic salt with no carbohydrate in it.',LAYER('#eef3f6'))},
 benedict:{
  glycine:neg('Blue solution, no precipitate','Glycine has no aldehyde or ketone group, so it cannot reduce Cu²⁺.',BEN_NEG)},
 barfoed:{starch:X.barfoed.starch},
 seliwanoff:{maltose:neg('Colorless / no red color','Maltose is made of two glucose units (aldoses), so no rapid red color forms.',null,{tl:[[0,SEL_CL],[6,SEL_LP]]})},
 bial:{sucrose:X.bial.sucrose},
 iodine:{lactose:X.iodine.lactose,
  glycine:neg('Yellow-brown (iodine color)','Glycine is an amino acid; it has no helical polysaccharide to trap iodine.',{fill:'#dba24a'})},
 spot:{ethanol:neg('Spot disappears after drying','Ethanol is volatile and evaporates completely, leaving no greasy mark.',{paper:'none'})},
 sudan:{glycerol:neg('No red layer; scattered red specks','Glycerol mixes completely with water and is not a fat, so no oil layer forms for the dye to stain.',{fill:'#f5dcd8',specks:'#c8241c'})},
 acrolein:{nacl:neg('No pungent odor','Sodium chloride contains no glycerol, so no acrolein can form.',{fill:'#f3f3f0',odor:'No odor'})},
 saponification:{glycerol:X.saponification.glycerol},
 lb:{coconut:X.lb.coconut},
 bromine:{glycerol:X.bromine.glycerol},
 biuret:{glucose:neg('Blue color (no change)','Glucose is a sugar with no peptide bonds.',{fill:'#a9c9ea'})},
 ninhydrin:{glucose:neg('No color change','Glucose has no free amino group to react with ninhydrin.',{fill:'#f3edd2'}),
  nacl:neg('No color change','Sodium chloride has no amino group.',{fill:'#f3edd2'})},
 xantho:{nacl:neg('No color change','Sodium chloride has no aromatic ring to be nitrated.',{fill:'#f5f3e6'})},
 millon:{glucose:neg('No red color','Glucose has no phenolic (tyrosine) group.',{fill:'#f3f2ec'})},
 hopkins:{nacl:neg('No violet ring','Sodium chloride has no indole (tryptophan) ring.',LAYER('#eef3f6'))},
 sulfur:{glucose:neg('No black precipitate','Glucose contains no sulfur.',{fill:'#f1f0ec'})}
};
Object.keys(ADD_NEG).forEach(tid=>{
  const t=TMAP[tid];
  Object.keys(ADD_NEG[tid]).forEach(s=>{
    if(t.res[s])return;
    t.res[s]=ADD_NEG[tid][s];
    const wi=t.tubes.indexOf('water');
    if(wi>=0)t.tubes.splice(wi,0,s);else t.tubes.push(s);
  });
});
/* Solubility: glycerol shows that the polar part of a fat dissolves in water */
TMAP.solubility.tubes.push({s:'glycerol',id:'g',label:'Glycerol + water',steps:[R('water','2 mL'),S('3 drops'),A('shake'),W(1,'Let stand for 1 min')]});
TMAP.solubility.res.g={obs:'Clear, single layer',inf:'Soluble',why:'Glycerol (the backbone of fats) has three polar –OH groups, so unlike oil it mixes completely with water. It is not itself a lipid.',v:{fill:'#eef3f6'}};
