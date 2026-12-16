/* ===== About & Acknowledgements page ===== */
const APP_VERSION='1.0';
const ABOUT_SECTIONS=[
 {id:'about',t:'About SimKimika',h:`
  <p><b>SimKimika: BioChem Virtual Lab</b> is an offline laboratory simulator for the classic qualitative tests of biomolecules: carbohydrates, lipids, proteins and nucleic acids.</p>
  <p>Students prepare for the lab by earning a lab pass in Lab Basics (safety, glassware, measuring and heating). Then they run each test at a virtual bench: choosing samples and reagents, following the procedure, recording observations and inferences, and checking their results. Mistakes have consequences, just as in a real lab: wrong moves ruin tubes, and dangerous ones earn safety strikes. Every completed test unlocks an animated lesson that explains the chemistry behind the color change, and each world ends with a mystery sample to identify.</p>
  <p>The name joins <i>simulation</i> and <i>kimika</i>, the Filipino word for chemistry.</p>
  <ul class="facts"><li><b>${TESTS.length}</b> qualitative tests</li><li><b>${Object.keys(LESSONS).length}</b> animated lessons</li><li><b>${Object.keys(MYSTERY).length}</b> mystery cases</li><li>Works <b>fully offline</b></li></ul>`},
 {id:'who',t:'Who this app is for',h:`
  <div class="whogrid">
   <div><b>🎓 Senior high school students</b><span>STEM learners meeting biomolecule tests for the first time, especially in schools with limited laboratory equipment.</span></div>
   <div><b>🩺 College students</b><span>Biochemistry laboratory courses in nursing, medical technology, pharmacy, biology, chemistry and allied health programs.</span></div>
   <div><b>📝 Students reviewing</b><span>Anyone revising qualitative tests for exams or board reviews, at home and without internet.</span></div>
   <div><b>👩‍🏫 Teachers</b><span>A pre-lab rehearsal before the real experiment, a post-lab review, or a safe alternative when chemicals, time or facilities are limited.</span></div>
  </div>
  <p class="muted">SimKimika supports hands-on laboratory work. It does not replace it.</p>`},
 {id:'credits',t:'Acknowledgements',h:`
  <div class="credit"><span>Author</span><b>Joselito Christian Paulus Villanueva</b></div>
  <div class="credit"><span>Developer</span><b>JCP Villanueva</b></div>
  <div class="credit"><span>Contact</span><b><a href="mailto:xycreatives@gmail.com">xycreatives@gmail.com</a></b></div>
  <p>Heartfelt thanks to the teachers, laboratory staff and students whose questions and feedback shape this app, and to every Filipino learner who keeps studying science even when the laboratory is far away.</p>
  <p class="muted">Built with open-source tools: the <b>Space Grotesk</b> typeface by Florian Karsten (SIL Open Font License 1.1) and <b>Capacitor</b> by Ionic (MIT License) for the Android app.</p>`},
 {id:'refs',t:'References',h:`
  <p>The procedures, expected results and reactions in this app follow standard biochemistry laboratory practice. For further reading:</p>
  <ol class="refs">
   <li>Nelson, D. L., &amp; Cox, M. M. (2021). <i>Lehninger Principles of Biochemistry</i> (8th ed.). W. H. Freeman.</li>
   <li>Berg, J. M., Tymoczko, J. L., Gatto, G. J., &amp; Stryer, L. (2019). <i>Biochemistry</i> (9th ed.). W. H. Freeman.</li>
   <li>Plummer, D. T. (1987). <i>An Introduction to Practical Biochemistry</i> (3rd ed.). McGraw-Hill.</li>
   <li>Jayaraman, J. (1981). <i>Laboratory Manual in Biochemistry</i>. Wiley Eastern.</li>
   <li>Sawhney, S. K., &amp; Singh, R. (Eds.). (2000). <i>Introductory Practical Biochemistry</i>. Narosa Publishing House.</li>
   <li>Dische, Z. (1930). Über einige neue charakteristische Farbreaktionen der Thymonukleinsäure und eine Mikromethode zur Bestimmung derselben in tierischen Organen mit Hilfe dieser Reaktionen. <i>Mikrochemie, 8</i>, 4–32.</li>
   <li>Burton, K. (1956). A study of the conditions and mechanism of the diphenylamine reaction for the colorimetric estimation of deoxyribonucleic acid. <i>Biochemical Journal, 62</i>(2), 315–323.</li>
   <li>Friedman, M. (2004). Applications of the ninhydrin reaction for analysis of amino acids, peptides, and proteins to agricultural and biomedical sciences. <i>Journal of Agricultural and Food Chemistry, 52</i>(3), 385–406.</li>
  </ol>`},
 {id:'privacy',t:'Privacy policy',h:`
  <p class="muted">Effective December 16, 2026</p>
  <p><b>SimKimika does not collect, send or sell any personal information.</b></p>
  <ul>
   <li><b>No accounts, ads, analytics or tracking.</b> The app runs on your device. Its own files are downloaded from its website (GitHub Pages) the first time it opens and when an update is available; after that it works offline. No personal information is ever sent.</li>
   <li><b>What stays on your device:</b> the name you type for lab reports, your stars and progress, and your settings. They are saved in the app's local storage on this device only and are never uploaded.</li>
   <li><b>Teacher password:</b> it is checked on the device. The password itself is not stored in the app.</li>
   <li><b>Printed reports</b> are created on your device and go only where you choose to print or save them.</li>
   <li><b>Deleting your data:</b> use <i>Reset all progress</i> in Teacher settings, clear the browser's site data, or uninstall the app.</li>
   <li><b>Children:</b> because nothing is collected or shared, the app is suitable for learners of school age. A name is optional; a first name or nickname is enough.</li>
  </ul>
  <p>This policy will be updated here if the app ever changes how it handles information. Questions can be sent to the developer, JCP Villanueva, at <a href="mailto:xycreatives@gmail.com">xycreatives@gmail.com</a>.</p>`},
 {id:'disclaimer',t:'Disclaimer',h:`
  <ul>
   <li><b>For education only.</b> SimKimika is a simulation for learning. It is not a substitute for supervised laboratory work, and it is not for diagnosis or any clinical use.</li>
   <li><b>Results are idealized.</b> The colors and outcomes shown are typical results for standard samples. Real results can vary with concentration, reagent quality, temperature, timing and technique.</li>
   <li><b>Safety information is general.</b> Always follow your instructor, your institution's laboratory safety rules and each chemical's Safety Data Sheet (SDS). Many reagents in these tests are corrosive or toxic. Never try a procedure without supervision.</li>
   <li><b>Accuracy.</b> The content was prepared with care, but errors are possible. Please verify with your instructor or the references, and report any mistakes to <a href="mailto:xycreatives@gmail.com">xycreatives@gmail.com</a>.</li>
   <li>The author and developer accept no liability for any loss, injury or damage arising from the use of this app.</li>
  </ul>`}
];
function renderAbout(sec){
  LS=null;app.onchange=null;app.oninput=null;
  app.innerHTML=`<div class="top"><button class="tbtn" data-nav="">⌂ Home</button><div class="ttl">About &amp; Acknowledgements<small>SimKimika: BioChem Virtual Lab · v${APP_VERSION}</small></div></div>
  <div class="aboutw">
   <nav class="atabs">${ABOUT_SECTIONS.map(s=>`<button data-sec="${s.id}">${esc(s.t)}</button>`).join('')}</nav>
   <div class="ahero"><div class="alogo">🧪</div><div><h1>SimKimika</h1><span>BioChem Virtual Lab · Version ${APP_VERSION}</span></div></div>
   ${ABOUT_SECTIONS.map(s=>`<section class="panel asec" id="sec-${s.id}"><h2>${esc(s.t)}</h2>${s.h}</section>`).join('')}
   <div class="mabuhay"><span class="sun">☀</span><b>Mabuhay ang Kabataang Pilipino!</b><span class="stars3">★ ★ ★</span></div>
   <p class="afoot">SimKimika: BioChem Virtual Lab · v${APP_VERSION} · Author: Joselito Christian Paulus Villanueva · Developer: JCP Villanueva · Contact: <a href="mailto:xycreatives@gmail.com">xycreatives@gmail.com</a></p>
  </div>`;
  setTopH();
  app.onclick=e=>{const b=e.target.closest('[data-sec]');if(b){const el=$('#sec-'+b.dataset.sec);if(el)el.scrollIntoView({behavior:'smooth',block:'start'});}};
  if(sec){const el=$('#sec-'+sec);if(el)setTimeout(()=>el.scrollIntoView({block:'start'}),30);}
}
