/* ===== World 5: Nucleic acids ===== */
Object.assign(REAGENTS,{
  dpa:{n:'Diphenylamine reagent',c:'#f3f3ee',sub:'in glacial acetic acid + H₂SO₄',hz:'Corrosive'},
  molyb:{n:'Ammonium molybdate',c:'#f4f4ee'},
  nh3:{n:'Dilute ammonia',c:'#f1f5f8',hz:'Irritant'},
  agno3:{n:'Silver nitrate (AgNO₃)',c:'#f3f3f3',hz:'Stains skin'}
});
Object.assign(SAMPLES,{
  dna:{n:'DNA',c:'#eef0f4'}, rna:{n:'RNA (yeast)',c:'#eef0f4'},
  guanine:{n:'Guanine',c:'#f2f2ee',cloud:true}, phosphate:{n:'Sodium phosphate',c:'#eef3f6'}
});
const DPA_POS={fill:'#3556b0'},DPA_NEG={fill:'#eef0e6'};
const MOL_POS={fill:'#f3e7a6',ppt:'#f2cf1d'},MOL_NEG={fill:'#f5f3e4'};
const AG_POS={fill:'#eef0ee',cloud:true,ppt:'#ffffff',specks:'#cfd5dd'},AG_NEG={fill:'#f1f5f8'};
const MUR_POS={fill:'#9b2d6f'},MUR_NEG={fill:'#f3ead0'},MUR_RES={fill:'#e9a54a'};
const NUC_TESTS=[
{id:'dpa',cat:'nucleic',name:'Diphenylamine Test',purpose:'Detects 2-deoxyribose, so it identifies DNA.',
 principle:'Hot acid releases the 2-deoxyribose bound to purines in DNA and converts it to ω-hydroxylevulinaldehyde, which reacts with diphenylamine to give a blue complex. The ribose in RNA cannot form this aldehyde, so RNA gives no blue color (Dische test).',
 safety:'The reagent contains glacial acetic acid and concentrated H₂SO₄, both corrosive. Heat only in a water bath.',
 steps:[S('2 mL'),R('dpa','4 mL'),A('shake'),H(10,'boiling water bath')],
 tubes:['dna','rna','ribose','water'],
 res:{
  dna:pos('Blue color','DNA contains 2-deoxyribose, which forms ω-hydroxylevulinaldehyde in hot acid; this reacts with diphenylamine to give blue.',DPA_POS),
  rna:neg('No blue color','RNA contains ribose (with a 2′-OH), which cannot form the aldehyde that gives the blue color.',DPA_NEG),
  ribose:neg('No blue color','Ribose is not a deoxy sugar, so no blue complex forms.',DPA_NEG),
  water:neg('No blue color','Negative control.',DPA_NEG)
 },dist:['Canary yellow precipitate','Purple-red color']},
{id:'molyb',cat:'nucleic',name:'Ammonium Molybdate Test',purpose:'Detects phosphate groups (DNA and RNA).',
 principle:'Concentrated nitric acid hydrolyzes the sugar–phosphate backbone and releases inorganic phosphate. With ammonium molybdate in acid, phosphate forms ammonium phosphomolybdate, a canary-yellow precipitate. DNA and RNA both contain phosphate, so the test does not tell them apart.',
 safety:'Conc. HNO₃ is corrosive and gives off fumes. Warm only in a water bath.',
 steps:[S('1 mL'),R('hno3','1 mL','to release the phosphate'),R('molyb','2 mL'),H(3,'warm in the water bath')],
 tubes:['dna','rna','phosphate','guanine','water'],
 res:{
  dna:pos('Canary yellow precipitate','The DNA backbone contains phosphate, released by nitric acid, which forms yellow ammonium phosphomolybdate.',MOL_POS),
  rna:pos('Canary yellow precipitate','The RNA backbone also contains phosphate.',MOL_POS),
  phosphate:pos('Canary yellow precipitate','Free phosphate reacts directly. This shows the test detects phosphate itself, not nucleic acid specifically.',MOL_POS),
  guanine:neg('No yellow precipitate','A free base contains no phosphate.',MOL_NEG),
  water:neg('No yellow precipitate','Negative control.',MOL_NEG)
 },dist:['White flocculent precipitate','Blue color']},
{id:'ag',cat:'nucleic',name:'Ammoniacal AgNO₃ Test',purpose:'Detects purine bases (DNA and RNA).',
 principle:'In ammoniacal solution, silver ions form insoluble silver salts with the purine bases adenine and guanine, giving a white, flocculent (fluffy) precipitate. Pyrimidines and phosphate stay dissolved because ammonia keeps silver as [Ag(NH₃)₂]⁺.',
 safety:'Silver nitrate stains skin dark. Ammonia vapor is irritating. Never store ammoniacal silver solutions: they can form explosive compounds. Discard right after use.',
 steps:[S('1 mL','(acid-hydrolyzed)'),R('nh3','1 mL','until alkaline'),R('agno3','1 mL'),A('shake'),W(2,'Let stand for 2 min')],
 tubes:['dna','rna','guanine','phosphate','water'],
 res:{
  dna:pos('White flocculent precipitate','DNA contains the purines adenine and guanine, which form insoluble silver salts.',AG_POS),
  rna:pos('White flocculent precipitate','RNA also contains adenine and guanine.',AG_POS),
  guanine:pos('White flocculent precipitate','Guanine is a purine base and precipitates as its silver salt.',AG_POS),
  phosphate:neg('No precipitate (clear)','In ammonia, silver stays dissolved as [Ag(NH₃)₂]⁺ and silver phosphate does not form.',AG_NEG),
  water:neg('No precipitate (clear)','Negative control.',AG_NEG)
 },dist:['Canary yellow precipitate','Black precipitate']},
{id:'murexide',cat:'nucleic',name:'Murexide Test',purpose:'Detects purine bases (DNA and RNA).',
 principle:'Evaporating a purine with concentrated nitric acid oxidizes the purine ring and leaves a yellow-red residue (alloxan and related products). Adding ammonia converts it to ammonium purpurate (murexide), which is purple-red. The test is also used for uric acid.',
 safety:'Conc. HNO₃ gives off toxic fumes when evaporated. Work in a fume hood.',
 steps:[S('5 drops'),R('hno3','3 drops'),H(5,'evaporate to dryness'),A('cool'),R('nh3','2 drops','onto the residue')],
 tubes:['dna','rna','guanine','ribose','water'],
 res:{
  dna:pos('Purple-red color','The purine bases in DNA are oxidized by HNO₃; ammonia then gives purple-red murexide.',MUR_POS,{stages:{3:MUR_RES,4:MUR_RES}}),
  rna:pos('Purple-red color','RNA also contains purine bases.',MUR_POS,{stages:{3:MUR_RES,4:MUR_RES}}),
  guanine:pos('Purple-red color','Guanine is a purine; its oxidized ring forms murexide with ammonia.',MUR_POS,{stages:{3:MUR_RES,4:MUR_RES}}),
  ribose:neg('No purple color','A sugar has no purine ring to oxidize into murexide.',MUR_NEG),
  water:neg('No purple color','Negative control.',MUR_NEG)
 },dist:['Blue color','Canary yellow precipitate']}
];
NUC_TESTS.forEach(t=>{TESTS.push(t);TMAP[t.id]=t;});
Object.assign(RX,{
 dpa:[{h:'1 · Hot acid releases and converts the deoxy sugar',eq:'DNA (purine–2-deoxyribose) —(H⁺, heat)→ ω-hydroxylevulinaldehyde',n:'Only deoxyribose (no –OH at C2) can form this aldehyde.'},
      {h:'2 · Blue complex',eq:'ω-hydroxylevulinaldehyde + diphenylamine → blue complex',from:'#f3f3ee',to:'#3556b0'}],
 molyb:[{h:'1 · Nitric acid frees the phosphate',eq:'Nucleic acid —(conc. HNO₃, heat)→ PO₄³⁻ released'},
        {h:'2 · Yellow phosphomolybdate',eq:'PO₄³⁻ + 12 MoO₄²⁻ + 3 NH₄⁺ + 24 H⁺ → (NH₄)₃[PMo₁₂O₄₀]↓ + 12 H₂O',n:'Ammonium phosphomolybdate is the canary-yellow precipitate.',from:'#f5f3e4',to:'#f2cf1d'}],
 ag:[{h:'1 · Ammonia keeps silver dissolved',eq:'Ag⁺ + 2 NH₃ → [Ag(NH₃)₂]⁺',n:'This is why phosphate and pyrimidines do not precipitate.'},
     {h:'2 · Purines grab the silver',eq:'Purine (adenine, guanine) + Ag⁺ → silver–purine salt↓ (white, flocculent)',from:'#f1f5f8',to:'#ffffff'}],
 murexide:[{h:'1 · Oxidation of the purine ring',eq:'Purine —(conc. HNO₃, evaporate)→ yellow-red residue (alloxan, purpuric acid)'},
           {h:'2 · Ammonia gives murexide',eq:'Purpuric acid + NH₃ → ammonium purpurate (murexide, purple-red)',from:'#e9a54a',to:'#9b2d6f'}]
});
CATS.nucleic={n:'Nucleic Acids',c:'#d6336c',d:'Tests for the sugar, phosphate and bases of DNA and RNA'};
Object.assign(TEST_ICON,{dpa:'🔵',molyb:'🟨',ag:'⚪',murexide:'🟪'});
Object.assign(MYS_EXTRA,{
 dpa:{guanine:neg('No blue color','A free base has no deoxyribose sugar.',DPA_NEG),phosphate:neg('No blue color','Phosphate has no deoxyribose sugar.',DPA_NEG)},
 murexide:{phosphate:neg('No purple color','Phosphate has no purine ring.',MUR_NEG)}
});
MYSTERY.nucleic={name:'Mystery Nucleic Sample',cands:['dna','rna','guanine','phosphate'],tests:['dpa','molyb','ag','murexide'],portions:4,best:3,
 intro:'A vial from the molecular biology lab lost its label. It is DNA, RNA, a free purine base (guanine) or sodium phosphate. You have enough for 4 tests.'};
WORLDS.push({id:'nucleic',name:'Nucleic Acids',sub:'DNA & RNA',color:'#d6336c',light:'#fde2ec',icon:'🧬',levels:['test:dpa','test:molyb','test:ag','test:murexide','mys:nucleic']});
