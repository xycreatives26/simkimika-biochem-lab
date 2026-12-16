/* ===== BioChem Virtual Lab — test data =====
   Each test: steps (procedure), tubes (samples), res (expected result per tube).
   Visual fields: fill, ppt, ring, top{c,f}, foam, cloud, specks, odor, paper.
*/
const REAGENTS = {
  benedict:{n:"Benedict's reagent",c:'#2f6fd6'},
  molisch:{n:"Molisch's reagent",c:'#efece2',sub:'α-naphthol in ethanol'},
  h2so4:{n:'Conc. H₂SO₄',c:'#f7f7f3',hz:'Corrosive'},
  barfoed:{n:"Barfoed's reagent",c:'#5b9ad6',sub:'Cu acetate in acetic acid'},
  seliwanoff:{n:"Seliwanoff's reagent",c:'#f4f2ea',sub:'resorcinol in HCl',hz:'Corrosive'},
  bial:{n:"Bial's reagent",c:'#e6d27e',sub:'orcinol, HCl, FeCl₃',hz:'Corrosive'},
  iodine:{n:'Iodine solution',c:'#c98a2e',sub:'I₂ in KI'},
  water:{n:'Distilled water',c:'#e9f1f7'},
  ethanol:{n:'Ethanol',c:'#f1f5f8',hz:'Flammable'},
  chloroform:{n:'Chloroform',c:'#f1f5f8',hz:'Toxic'},
  sudan:{n:'Sudan III',c:'#cf3428',sub:'fat-soluble red dye'},
  khso4:{n:'KHSO₄ (solid)',c:'#ffffff'},
  naohalc:{n:'Alcoholic NaOH',c:'#f1f0e8',hz:'Corrosive'},
  ac2o:{n:'Acetic anhydride',c:'#f3f3ee',hz:'Corrosive'},
  bromine:{n:'Bromine water',c:'#e5862c',hz:'Toxic'},
  naoh:{n:'10% NaOH',c:'#f0f3f5',hz:'Corrosive'},
  naoh40:{n:'40% NaOH',c:'#eef2f4',hz:'Corrosive'},
  cuso4:{n:'1% CuSO₄',c:'#6aa6dc'},
  ninhydrin:{n:'Ninhydrin (0.1%)',c:'#f3edd2'},
  hno3:{n:'Conc. HNO₃',c:'#f6f2dc',hz:'Corrosive'},
  millon:{n:"Millon's reagent",c:'#f3f2ec',sub:'Hg in HNO₃',hz:'Toxic (Hg)'},
  hopkins:{n:'Hopkins-Cole reagent',c:'#f2f0e8',sub:'glyoxylic acid'},
  pbac:{n:'Lead acetate (10%)',c:'#f3f3f3',hz:'Toxic (Pb)'}
};

const SAMPLES = {
  glucose:{n:'Glucose',c:'#eef3f6'}, fructose:{n:'Fructose',c:'#eef3f6'},
  sucrose:{n:'Sucrose',c:'#eef3f6'}, lactose:{n:'Lactose',c:'#eef3f6'},
  maltose:{n:'Maltose',c:'#eef3f6'}, starch:{n:'Starch (1%)',c:'#eeeeea',cloud:true},
  ribose:{n:'Ribose',c:'#eef3f6'}, water:{n:'Distilled water',c:'#e9f1f7'},
  oil:{n:'Vegetable oil',c:'#e7c64f'}, butter:{n:'Melted butter',c:'#efd98a'},
  coconut:{n:'Coconut oil',c:'#f3ecd0'}, cholesterol:{n:'Cholesterol (in CHCl₃)',c:'#f2f4f2'},
  glycerol:{n:'Glycerol',c:'#f1f4f6'}, chloroform:{n:'Chloroform (blank)',c:'#f1f5f8'},
  albumin:{n:'Egg albumin',c:'#f2eedb',cloud:true}, casein:{n:'Casein',c:'#f6f4ee',cloud:true},
  gelatin:{n:'Gelatin',c:'#f1ead2'}, glycine:{n:'Glycine',c:'#eef3f6'}
};

const EQUIP = {
  heat:{n:'Water bath (boiling)',i:'♨️'},
  shake:{n:'Shake / mix',i:'🔄'},
  tilt:{n:'Tilt tube 45°',i:'↗️'},
  cool:{n:'Cool in rack',i:'❄️'},
  wait:{n:'Let stand / wait',i:'⏳'},
  burn:{n:'Burner (fume hood)',i:'🔥'},
  waft:{n:'Waft & smell',i:'👃'},
  light:{n:'Hold against light',i:'💡'}
};

/* step helpers */
const S=(amt,note)=>({a:'s',amt,note});
const R=(r,amt,note)=>({a:'r',r,amt,note});
const H=(min,note)=>({a:'heat',min,note});
const W=(min,note)=>({a:'wait',min,note});
const A=(a,note)=>({a,note});
/* result helpers */
const pos=(obs,why,v,extra)=>Object.assign({obs,inf:'Positive',why,v},extra||{});
const neg=(obs,why,v,extra)=>Object.assign({obs,inf:'Negative',why,v},extra||{});

/* shared visuals */
const BEN_POS={fill:'#b8742f',ppt:'#a3341c'}, BEN_NEG={fill:'#2f6fd6'};
const LAYER=(top,ring)=>({fill:'#f6f6f2',top:{c:top,f:.5},ring});
const BAR_BLUE={fill:'#5b9ad6'}, BAR_FAINT={fill:'#5b9ad6',ppt:'#c9705a',pptS:.45}, BAR_RED={fill:'#6a97c4',ppt:'#a3341c'};
const SEL_CL={fill:'#f4f2ea'}, SEL_LP={fill:'#f5dde1'}, SEL_P={fill:'#efbcc6'}, SEL_R1={fill:'#d64a63'}, SEL_R={fill:'#c41e3f'};

const TESTS = [
/* ================= CARBOHYDRATES ================= */
{id:'molisch',cat:'carb',name:"Molisch's Test",purpose:'General test for all carbohydrates.',
 principle:'Concentrated H₂SO₄ hydrolyzes glycosidic bonds and dehydrates the resulting monosaccharides to furfural (pentoses) or 5-hydroxymethylfurfural (hexoses). These condense with α-naphthol to give a purple-violet product at the junction of the acid and sample layers.',
 safety:'Conc. H₂SO₄ is highly corrosive. Add it slowly down the side of a tilted tube; never point the tube at anyone.',
 steps:[S('2 mL'),R('molisch','2 drops'),A('shake'),A('tilt'),R('h2so4','2 mL','slowly down the inner wall, do not mix')],
 tubes:['glucose','fructose','sucrose','lactose','starch','water'],
 res:{
  glucose:pos('Purple ring at the junction','Glucose (a hexose) is dehydrated to 5-hydroxymethylfurfural, which condenses with α-naphthol.',LAYER('#eeece2','#6b2b8a')),
  fructose:pos('Purple ring at the junction','Fructose (a ketohexose) is also dehydrated to HMF, giving the purple ring.',LAYER('#eeece2','#6b2b8a')),
  sucrose:pos('Purple ring at the junction','The acid hydrolyzes sucrose to glucose + fructose, which then react.',LAYER('#eeece2','#6b2b8a')),
  lactose:pos('Purple ring at the junction','The acid hydrolyzes lactose to glucose + galactose, which then react.',LAYER('#eeece2','#6b2b8a')),
  starch:pos('Purple ring at the junction','Starch is hydrolyzed by the acid to glucose units. All carbohydrates are Molisch-positive.',LAYER('#ebebe6','#6b2b8a')),
  water:neg('No purple ring','Negative control: with no carbohydrate, no furfural derivative forms.',LAYER('#e9f1f7'))
 },dist:['Green ring at the junction','Brick-red precipitate']},

{id:'benedict',cat:'carb',name:"Benedict's Test",purpose:'Detects reducing sugars.',
 principle:'Reducing sugars (with a free aldehyde or ketone group) reduce blue Cu²⁺ ions in alkaline citrate solution to Cu⁺, which forms red cuprous oxide (Cu₂O). With increasing sugar, the color moves green → yellow → orange → brick-red.',
 safety:'Use a test-tube holder and keep the mouth of the tube pointed away from people while heating.',
 steps:[R('benedict','2 mL'),S('8 drops'),A('shake'),H(3),A('cool')],
 tubes:['glucose','fructose','lactose','maltose','sucrose','starch','water'],
 res:{
  glucose:pos('Brick-red precipitate','Its free aldehyde group (reducing sugar) reduces Cu²⁺ to red Cu₂O.',BEN_POS),
  fructose:pos('Brick-red precipitate','Although a ketose, fructose isomerizes in alkali (via an enediol) and reduces Cu²⁺.',BEN_POS),
  lactose:pos('Brick-red precipitate','Lactose has a free anomeric carbon on its glucose unit, so it is a reducing disaccharide.',BEN_POS),
  maltose:pos('Brick-red precipitate','Maltose has a free anomeric (hemiacetal) carbon, so it is reducing.',BEN_POS),
  sucrose:neg('Blue solution, no precipitate','Both anomeric carbons are locked in the α1→β2 glycosidic bond, so sucrose is non-reducing.',BEN_NEG),
  starch:neg('Blue solution, no precipitate','Starch has very few free reducing ends for its size, so no significant reduction occurs.',BEN_NEG),
  water:neg('Blue solution, no precipitate','Negative control: the reagent stays blue.',BEN_NEG)
 },dist:['Violet color','Blue-black color']},

{id:'barfoed',cat:'carb',name:"Barfoed's Test",purpose:'Distinguishes monosaccharides from reducing disaccharides.',
 principle:"Barfoed's reagent is copper(II) acetate in dilute acetic acid. In this weakly acidic medium only the more strongly reducing monosaccharides reduce Cu²⁺ to red Cu₂O within 2–3 minutes. Reducing disaccharides react much more slowly; on prolonged heating they may be hydrolyzed and give a false positive.",
 safety:'Time the heating carefully. Use a test-tube holder.',
 timed:{std:2,max:10,note:"Careful: prolonged heating in Barfoed's acid can hydrolyze disaccharides and give a false positive. Record what you saw at 2 minutes."},
 steps:[R('barfoed','2 mL'),S('1 mL'),A('shake'),H(2,'observe at 2 min; you may keep heating to compare')],
 tubes:['glucose','fructose','lactose','maltose','sucrose','water'],
 res:{
  glucose:pos('Red precipitate within 2 min','Monosaccharide: reduces Cu²⁺ quickly even in acid.',null,{tl:[[0,BAR_BLUE],[1,BAR_FAINT],[2,BAR_RED]]}),
  fructose:pos('Red precipitate within 2 min','Monosaccharide: reduces Cu²⁺ quickly even in acid.',null,{tl:[[0,BAR_BLUE],[1,BAR_FAINT],[2,BAR_RED]]}),
  lactose:neg('Blue solution, no precipitate at 2 min',"A reducing disaccharide, but in Barfoed's acid it reacts only slowly. A precipitate after ~7 min comes from hydrolysis and is not a valid positive.",null,{tl:[[0,BAR_BLUE],[7,BAR_FAINT],[9,BAR_RED]]}),
  maltose:neg('Blue solution, no precipitate at 2 min','A reducing disaccharide that reacts only slowly in acid. A late precipitate is not a valid positive.',null,{tl:[[0,BAR_BLUE],[7,BAR_FAINT],[9,BAR_RED]]}),
  sucrose:neg('Blue solution, no precipitate at 2 min','Non-reducing. Any precipitate after very long heating comes from acid hydrolysis to glucose + fructose.',null,{tl:[[0,BAR_BLUE],[9,BAR_FAINT]]}),
  water:neg('Blue solution, no precipitate at 2 min','Negative control.',null,{tl:[[0,BAR_BLUE]]})
 },dist:['Cherry-red color','Purple ring at the junction']},

{id:'seliwanoff',cat:'carb',name:"Seliwanoff's Test",purpose:'Distinguishes ketoses from aldoses.',
 principle:"Seliwanoff's reagent is resorcinol in concentrated HCl. Ketoses are dehydrated rapidly to 5-hydroxymethylfurfural, which condenses with resorcinol to give a cherry-red complex. Aldoses dehydrate much more slowly and give only a faint pink after prolonged heating. Sucrose is hydrolyzed by the acid to glucose + fructose, so it also turns red.",
 safety:'The reagent contains concentrated HCl. Avoid inhaling fumes.',
 timed:{std:2,max:8,note:'With prolonged heating, aldoses such as glucose also turn faint pink. Base your result on the 2-minute observation.'},
 steps:[R('seliwanoff','2 mL'),S('0.5 mL'),A('shake'),H(2,'observe at 2 min')],
 tubes:['fructose','sucrose','glucose','lactose','water'],
 res:{
  fructose:pos('Cherry-red color','Ketohexose: rapidly dehydrated to HMF → red complex with resorcinol.',null,{tl:[[0,SEL_CL],[1,SEL_R1],[2,SEL_R]]}),
  sucrose:pos('Cherry-red color','HCl hydrolyzes sucrose to glucose + fructose; the fructose part turns red, a little more slowly than free fructose.',null,{tl:[[0,SEL_CL],[1,SEL_P],[2,SEL_R1],[3,SEL_R]]}),
  glucose:neg('Colorless / no red color','Aldose: dehydrates slowly, giving at most a faint pink after prolonged heating.',null,{tl:[[0,SEL_CL],[5,SEL_LP]]}),
  lactose:neg('Colorless / no red color','Made of two aldoses (glucose + galactose), so no rapid red color.',null,{tl:[[0,SEL_CL],[6,SEL_LP]]}),
  water:neg('Colorless / no red color','Negative control.',null,{tl:[[0,SEL_CL]]})
 },dist:['Blue-green color','Brick-red precipitate']},

{id:'bial',cat:'carb',name:"Bial's Test",purpose:'Detects pentoses.',
 principle:'Hot concentrated HCl dehydrates pentoses to furfural, which condenses with orcinol in the presence of Fe³⁺ to give a blue-green complex. Hexoses form 5-hydroxymethylfurfural, which gives a muddy brown to olive color instead.',
 safety:'The reagent contains concentrated HCl. Handle with care and heat in a water bath.',
 steps:[R('bial','2 mL'),S('0.5 mL'),A('shake'),H(2)],
 tubes:['ribose','glucose','fructose','water'],
 res:{
  ribose:pos('Blue-green color','Ribose is a pentose → furfural → blue-green complex with orcinol and Fe³⁺.',{fill:'#1f8a7a'}),
  glucose:neg('Muddy brown / olive color','Hexoses form HMF, which gives a muddy brown–olive color, not blue-green.',{fill:'#857038'}),
  fructose:neg('Muddy brown / olive color','Hexoses form HMF, which gives a muddy brown–olive color, not blue-green.',{fill:'#857038'}),
  water:neg('No change (stays yellow)','Negative control.',{fill:'#e6d27e'})
 },dist:['Cherry-red color']},

{id:'iodine',cat:'carb',name:'Iodine Test',purpose:'Detects starch (polysaccharides).',
 principle:'In starch, amylose coils into a helix. Iodine (as I₃⁻ / I₅⁻) fits inside the helix and forms a blue-black complex. Glycogen gives a reddish-brown color. Monosaccharides and disaccharides are too small to form the helix.',
 safety:'Iodine stains skin and clothing.',
 steps:[S('2 mL'),R('iodine','2 drops'),A('shake')],
 tubes:['starch','glucose','sucrose','water'],
 res:{
  starch:pos('Blue-black color','Amylose helices trap iodine to form the blue-black complex.',{fill:'#1b1e48'}),
  glucose:neg('Yellow-brown (iodine color)','A monosaccharide cannot form the helix needed to bind iodine.',{fill:'#dba24a'}),
  sucrose:neg('Yellow-brown (iodine color)','A disaccharide is too short to form a helix.',{fill:'#dba24a'}),
  water:neg('Yellow-brown (iodine color)','Negative control.',{fill:'#dba24a'})
 },dist:['Reddish-brown color','Violet color']},

/* ================= LIPIDS ================= */
{id:'solubility',cat:'lipid',name:'Solubility Test',purpose:'Shows how lipids dissolve in polar and non-polar solvents.',
 principle:'Lipids are largely non-polar ("like dissolves like"). They dissolve in non-polar organic solvents such as chloroform and ether, are only sparingly soluble in ethanol (more so when hot), and are insoluble in water, where they separate and float.',
 safety:'Chloroform is toxic: use it in a fume hood. Ethanol is flammable.',
 infer:['Soluble','Partially soluble','Insoluble'],
 steps:[R('water','2 mL','the solvent on the tube label'),S('3 drops'),A('shake'),W(1,'Let stand for 1 min')],
 tubes:[
  {s:'oil',id:'w',label:'Oil + water',steps:[R('water','2 mL'),S('3 drops'),A('shake'),W(1,'Let stand for 1 min')]},
  {s:'oil',id:'e',label:'Oil + ethanol',steps:[R('ethanol','2 mL'),S('3 drops'),A('shake'),W(1,'Let stand for 1 min')]},
  {s:'oil',id:'c',label:'Oil + chloroform',steps:[R('chloroform','2 mL'),S('3 drops'),A('shake'),W(1,'Let stand for 1 min')]}
 ],
 res:{
  w:{obs:'Two layers, oil floats on top',inf:'Insoluble',why:'Water is polar. Non-polar triglycerides cannot hydrogen-bond with it, so they separate and float (they are less dense).',v:{fill:'#e9f1f7',top:{c:'#e7c64f',f:.18}}},
  e:{obs:'Cloudy / turbid mixture',inf:'Partially soluble',why:'Ethanol is less polar than water, so oil is sparingly soluble in cold ethanol (it forms a turbid emulsion).',v:{fill:'#f1ead0',cloud:true}},
  c:{obs:'Clear, single layer',inf:'Soluble',why:'Chloroform is non-polar, so the oil dissolves completely ("like dissolves like").',v:{fill:'#f3ebc4'}}
 },dist:['Red-stained layer on top']},

{id:'spot',cat:'lipid',name:'Translucent Spot Test',purpose:'Simple test for the presence of fats and oils.',vessel:'paper',
 principle:'Lipids do not evaporate at room temperature. They fill the spaces between paper fibers and reduce light scattering, leaving a permanent translucent ("grease") spot. Water also wets the paper but evaporates completely.',
 safety:'Low hazard. Keep samples off your skin and clothes.',
 steps:[S('1 drop','onto the filter paper'),W(5,'Let the spot dry (about 5 min)'),A('light')],
 tubes:['oil','butter','water'],
 res:{
  oil:pos('Translucent spot remains','Oil does not evaporate; it leaves a permanent translucent spot.',{paper:'trans'}),
  butter:pos('Translucent spot remains','Butter fat does not evaporate; it leaves a permanent translucent spot.',{paper:'trans'}),
  water:neg('Spot disappears after drying','Water evaporates completely, leaving no mark (negative control).',{paper:'none'})
 },dist:['Red-stained spot']},

{id:'sudan',cat:'lipid',name:'Sudan III Test',purpose:'Stains lipids with a fat-soluble dye.',
 principle:'Sudan III is a lysochrome (fat-soluble) dye. It dissolves far better in lipid than in water, so it partitions into the oil, which then shows as a red layer floating on the water.',
 safety:'The dye stains skin and clothing.',
 steps:[R('water','2 mL'),S('5 drops'),R('sudan','2 drops'),A('shake'),W(1,'Let stand for 1 min')],
 tubes:['oil','butter','water'],
 res:{
  oil:pos('Red-stained layer on top','The fat-soluble dye moves into the oil, which floats on the water.',{fill:'#f7e7e4',top:{c:'#c8241c',f:.15}}),
  butter:pos('Red-stained layer on top','The dye dissolves in the butter fat, which floats on the water.',{fill:'#f7e7e4',top:{c:'#c8241c',f:.15}}),
  water:neg('No red layer; scattered red specks','With no lipid present, the insoluble dye stays as tiny suspended particles.',{fill:'#f5dcd8',specks:'#c8241c'})
 },dist:['Blue-black color']},

{id:'acrolein',cat:'lipid',name:'Acrolein Test',purpose:'Detects glycerol (free or in fats).',
 principle:'When heated strongly with a dehydrating agent (KHSO₄), glycerol loses two molecules of water and forms acrolein (CH₂=CH–CHO), which has a sharp, pungent, irritating odor. Triglycerides give the test because they contain glycerol. Cholesterol does not.',
 safety:'Acrolein is toxic and makes the eyes water. Work only in a fume hood, and waft the vapor gently. Never smell directly.',
 steps:[R('khso4','a pinch'),S('3 drops'),A('burn'),A('waft')],
 tubes:['oil','glycerol','cholesterol','water'],
 res:{
  oil:pos('Sharp, pungent odor','Triglycerides contain glycerol, which KHSO₄ dehydrates to acrolein.',{fill:'#4a2f17',odor:'Sharp, pungent odor'}),
  glycerol:pos('Sharp, pungent odor','Free glycerol is dehydrated directly to acrolein.',{fill:'#5a3a1d',odor:'Sharp, pungent odor'}),
  cholesterol:neg('No pungent odor','Cholesterol is a sterol with no glycerol backbone, so no acrolein forms.',{fill:'#8a6a45',odor:'No pungent odor'}),
  water:neg('No pungent odor','Negative control.',{fill:'#f3f3f0',odor:'No odor'})
 },dist:['Sweet, fruity odor']},

{id:'saponification',cat:'lipid',name:'Saponification Test',purpose:'Distinguishes saponifiable fats from non-saponifiable lipids.',
 principle:'Hot alkali hydrolyzes the ester bonds of triglycerides, releasing glycerol and the sodium salts of fatty acids (soap). Soap lathers when shaken with water. Cholesterol has no ester-linked fatty acids, so it is non-saponifiable.',
 safety:'Alcoholic NaOH is corrosive and flammable. Heat it only in a water bath, with no open flame.',
 steps:[S('1 mL'),R('naohalc','3 mL'),H(10),R('water','5 mL'),A('shake')],
 tubes:['oil','butter','cholesterol'],
 res:{
  oil:pos('Soapy lather/foam forms','Hydrolysis of the triglyceride ester bonds gives soap, which foams.',{fill:'#f1ecd8',cloud:true,foam:true}),
  butter:pos('Soapy lather/foam forms','Butter fat (triglycerides) is saponified to soap, which foams.',{fill:'#f1ecd8',cloud:true,foam:true}),
  cholesterol:neg('No lather forms','Cholesterol has no ester-linked fatty acids: it is a non-saponifiable lipid.',{fill:'#f2f2ec'})
 },dist:['Red-stained layer on top']},

{id:'lb',cat:'lipid',name:'Liebermann–Burchard Test',purpose:'Detects cholesterol and other sterols.',
 principle:'Acetic anhydride and concentrated H₂SO₄ dehydrate and oxidize cholesterol to conjugated polyene sulfonic acids. The color develops from pink/red through blue to a final bluish-green.',
 safety:'Acetic anhydride and conc. H₂SO₄ are corrosive; chloroform is toxic. Use a fume hood and dry glassware (water reacts with acetic anhydride).',
 steps:[S('2 mL','dissolved in chloroform'),R('ac2o','10 drops'),R('h2so4','2 drops'),A('shake'),W(5,'Let stand for 5 min in the dark')],
 tubes:['cholesterol','oil','chloroform'],
 res:{
  cholesterol:pos('Bluish-green color','The sterol ring system is converted to colored conjugated products: red → blue → bluish-green.',{fill:'#1f7a5e'},{stages:{3:{fill:'#c2566b'},4:{fill:'#5e5a9a'}}}),
  oil:neg('No green color (pale yellow-brown)','Triglycerides are not sterols, so the green color does not develop. Unrefined plant oils with phytosterols may give a weak color.',{fill:'#d9b65e'}),
  chloroform:neg('No color change','Blank: confirms that the reagents alone give no color.',{fill:'#f1f5f8'})
 },dist:['Purple ring at the junction']},

{id:'bromine',cat:'lipid',name:'Test for Unsaturation',purpose:'Detects C=C double bonds in fatty acids.',
 principle:'Bromine adds across the C=C double bonds of unsaturated fatty acids, so its orange-brown color disappears. Fats made mostly of saturated fatty acids leave the bromine color.',
 safety:'Bromine water is toxic and corrosive. Use it in a fume hood.',
 steps:[S('1 mL'),R('bromine','5 drops','add drop by drop'),A('shake')],
 tubes:['oil','coconut','water'],
 res:{
  oil:pos('Orange color disappears','Vegetable oil is rich in unsaturated fatty acids; bromine adds across the C=C bonds.',{fill:'#f3ecc8'}),
  coconut:neg('Orange color persists','Coconut oil is about 90% saturated fatty acids, so there are few C=C bonds to react.',{fill:'#e3933f'}),
  water:neg('Orange color persists','Negative control: nothing reacts with the bromine.',{fill:'#e5862c'})
 },dist:['Red-stained layer on top']},

/* ================= PROTEINS ================= */
{id:'biuret',cat:'protein',name:'Biuret Test',purpose:'Detects peptide bonds (proteins and peptides).',
 principle:'In alkaline solution, Cu²⁺ forms a violet coordination complex with the nitrogen atoms of peptide bonds. At least two peptide bonds are needed, so free amino acids and dipeptides do not react. Short peptides give a pinker color.',
 safety:'10% NaOH is corrosive. Wear gloves and goggles.',
 steps:[S('2 mL'),R('naoh','2 mL'),R('cuso4','3 drops','add drop by drop'),A('shake')],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Violet/purple color','Protein with many peptide bonds → Cu²⁺–peptide complex.',{fill:'#7a3e9d'}),
  casein:pos('Violet/purple color','Milk protein with many peptide bonds.',{fill:'#7a3e9d'}),
  gelatin:pos('Violet/purple color','Gelatin is a protein (from collagen), so it has many peptide bonds.',{fill:'#7a3e9d'}),
  glycine:neg('Blue color (no change)','A free amino acid has no peptide bond.',{fill:'#a9c9ea'}),
  water:neg('Blue color (no change)','Negative control: the blue is from CuSO₄ alone.',{fill:'#a9c9ea'})
 },dist:['Pink color','Brick-red precipitate']},

{id:'ninhydrin',cat:'protein',name:'Ninhydrin Test',purpose:'Detects free α-amino groups (amino acids and proteins).',
 principle:"Ninhydrin oxidatively deaminates free α-amino groups. The released ammonia condenses with reduced and oxidized ninhydrin to form a blue-purple pigment (Ruhemann's purple). Proline and hydroxyproline (imino acids) give a yellow color instead.",
 safety:'Ninhydrin stains skin purple. Wear gloves.',
 steps:[S('1 mL'),R('ninhydrin','0.5 mL'),H(2)],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Blue-purple color',"Free amino groups (N-terminus, lysine side chains) form Ruhemann's purple.",{fill:'#4b2c8c'}),
  casein:pos('Blue-purple color','Free amino groups react with ninhydrin.',{fill:'#4b2c8c'}),
  gelatin:pos('Blue-purple color','Gelatin is rich in proline (yellow alone), but its other free amino groups still give purple.',{fill:'#4b2c8c'}),
  glycine:pos('Blue-purple color','A free α-amino acid gives a strong positive.',{fill:'#4b2c8c'}),
  water:neg('No color change','Negative control.',{fill:'#f3edd2'})
 },dist:['Yellow color','Violet ring at the junction']},

{id:'xantho',cat:'protein',name:'Xanthoproteic Test',purpose:'Detects aromatic amino acids (tyrosine, tryptophan).',
 principle:'Concentrated HNO₃ nitrates the benzene rings of tyrosine and tryptophan, forming yellow nitro compounds. In alkali these turn orange. (This is why nitric acid stains skin yellow.)',
 safety:'Conc. HNO₃ is corrosive and stains skin yellow. Cool the tube before adding NaOH.',
 steps:[S('2 mL'),R('hno3','1 mL'),H(2),A('cool'),R('naoh40','5 drops','drop by drop until alkaline')],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Yellow on heating, orange with alkali','Tyrosine and tryptophan rings are nitrated (yellow), then turn orange in alkali.',{fill:'#e47a17'},{stages:{2:{fill:'#f2f0e6',cloud:true},3:{fill:'#efcf3a'},4:{fill:'#efcf3a'}}}),
  casein:pos('Yellow on heating, orange with alkali','Casein contains tyrosine and tryptophan.',{fill:'#e47a17'},{stages:{2:{fill:'#f4f2ea',cloud:true},3:{fill:'#efcf3a'},4:{fill:'#efcf3a'}}}),
  gelatin:neg('Faint yellow only','Gelatin has very little tyrosine and no tryptophan, so the color is weak at best.',{fill:'#f1e4ae'},{stages:{3:{fill:'#f2e7b8'},4:{fill:'#f2e7b8'}}}),
  glycine:neg('No color change','Glycine has no aromatic ring.',{fill:'#f5f3e6'}),
  water:neg('No color change','Negative control.',{fill:'#f5f3e6'})
 },dist:['Violet/purple color']},

{id:'millon',cat:'protein',name:"Millon's Test",purpose:'Detects tyrosine (phenol group).',
 principle:"Millon's reagent (mercury in nitric acid) reacts with the phenolic group of tyrosine. The protein first precipitates as a white mercury proteinate, which turns brick-red on heating.",
 safety:"Millon's reagent contains mercury and is highly toxic. Collect all waste in the heavy-metal waste container. Never pour it down the sink.",
 steps:[S('2 mL'),R('millon','5 drops'),H(2)],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Brick-red precipitate','Contains tyrosine; its phenol group forms the red mercury complex.',{fill:'#e8b9ad',ppt:'#b23a2c'},{stages:{2:{fill:'#f4f3ee',cloud:true,ppt:'#ffffff'}}}),
  casein:pos('Brick-red precipitate','Casein is rich in tyrosine.',{fill:'#e8b9ad',ppt:'#b23a2c'},{stages:{2:{fill:'#f4f3ee',cloud:true,ppt:'#ffffff'}}}),
  gelatin:neg('No red color','Gelatin is very low in tyrosine.',{fill:'#f3f2ec'}),
  glycine:neg('No red color','Glycine has no phenolic group.',{fill:'#f3f2ec'}),
  water:neg('No red color','Negative control.',{fill:'#f3f2ec'})
 },dist:['Violet ring at the junction','Blue-purple color']},

{id:'hopkins',cat:'protein',name:'Hopkins-Cole Test',purpose:'Detects tryptophan (indole ring).',
 principle:'In the presence of concentrated H₂SO₄, glyoxylic acid condenses with the indole ring of tryptophan to form a violet product at the junction of the two layers.',
 safety:'Conc. H₂SO₄ is highly corrosive. Layer it slowly down the side of a tilted tube.',
 steps:[S('2 mL'),R('hopkins','2 mL'),A('shake'),A('tilt'),R('h2so4','2 mL','slowly down the inner wall, do not mix')],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Violet ring at the junction','Egg albumin contains tryptophan; its indole ring reacts with glyoxylic acid.',LAYER('#efeddf','#6d2c8a')),
  casein:pos('Violet ring at the junction','Casein contains tryptophan.',LAYER('#f0eee6','#6d2c8a')),
  gelatin:neg('No violet ring','Gelatin lacks tryptophan, a classic negative.',LAYER('#efe8d2')),
  glycine:neg('No violet ring','Glycine has no indole ring.',LAYER('#eef3f6')),
  water:neg('No violet ring','Negative control.',LAYER('#e9f1f7'))
 },dist:['Brick-red precipitate','Yellow color']},

{id:'sulfur',cat:'protein',name:'Lead Acetate Test',purpose:'Detects sulfur-containing amino acids (cysteine/cystine).',
 principle:'Boiling with strong alkali releases the sulfur of cysteine and cystine as sulfide (S²⁻). Adding lead acetate gives a black/brown precipitate of lead sulfide (PbS). The sulfur of methionine is not released under these conditions.',
 safety:'40% NaOH is very corrosive; lead acetate is toxic. Collect waste in the heavy-metal container.',
 steps:[S('2 mL'),R('naoh40','2 mL'),H(3,'boil'),A('cool'),R('pbac','3 drops')],
 tubes:['albumin','casein','gelatin','glycine','water'],
 res:{
  albumin:pos('Black/brown precipitate','Egg albumin is rich in cysteine/cystine; S²⁻ + Pb²⁺ → black PbS.',{fill:'#6b5d52',ppt:'#231f1c'}),
  casein:neg('No black precipitate',"Casein contains methionine but very little cysteine. Methionine's sulfur is not released, so little or no PbS forms.",{fill:'#eeece6',cloud:true}),
  gelatin:neg('No black precipitate','Gelatin is very low in sulfur amino acids.',{fill:'#f1f0ec'}),
  glycine:neg('No black precipitate','Glycine contains no sulfur.',{fill:'#f1f0ec'}),
  water:neg('No black precipitate','Negative control.',{fill:'#f1f0ec'})
 },dist:['Violet/purple color']}
];

const CATS = {
  carb:{n:'Carbohydrates',c:'#2563eb',d:'Qualitative tests for sugars and starch'},
  lipid:{n:'Lipids',c:'#b7791f',d:'Qualitative tests for fats, oils and sterols'},
  protein:{n:'Proteins',c:'#9333ea',d:'Color reactions of proteins and amino acids'}
};
