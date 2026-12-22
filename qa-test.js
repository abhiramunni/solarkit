const fs=require('fs');const {JSDOM}=require('jsdom');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
let pass=0,fail=0;function ok(c,m){if(c)pass++;else{fail++;console.log('FAIL',m)}}
const errors=[];
const dom=new JSDOM(html,{runScripts:'dangerously',url:'https://abhiramunni.github.io/solarkit/',pretendToBeVisual:true,beforeParse(w){w.addEventListener('error',e=>errors.push(e.message))}});
const d=dom.window.document,$=id=>d.getElementById(id);
const fire=el=>el.dispatchEvent(new dom.window.Event('input',{bubbles:true}));
ok($('sKw').textContent==='3 kW','default 3kW '+$('sKw').textContent);
ok($('sSub').textContent.includes('78,000'),'subsidy 78k');
ok($('sSave').textContent.includes('2,450'),'save 2450 '+$('sSave').textContent);
ok($('sPay').textContent.includes('3.5'),'payback 3.5');
ok($('rNet').textContent.includes('1,02,000'),'net 102k');
ok($('rLife').textContent.includes('5,74,449'),'life '+$('rLife').textContent);
ok($('panelCount').textContent.includes('6 panels'),'6 panels');
ok($('roofLine').textContent.includes('270'),'270 sqft');
ok($('emi').textContent.includes('2,020'),'emi 2020 '+$('emi').textContent);
ok(d.querySelectorAll('#compare tr').length===4,'4 compare rows');
ok(d.querySelector('#compare tr.best').textContent.includes('3 kW'),'best row 3kW');
ok(d.querySelectorAll('.guide').length===6,'6 guides');
ok(d.querySelectorAll('[data-step]').length===6,'6 steps');
ok(d.querySelectorAll('.panel.on').length===6,'6 lit panels');
// units 120 -> 1kW subsidy 30k
$('units').value=120;fire($('units'));
ok($('sKw').textContent==='1 kW','120u ->1kW '+$('sKw').textContent);
ok($('sSub').textContent.includes('30,000'),'1kW subsidy 30k');
// special category 3kW -> 85800
$('units').value=350;fire($('units'));$('special').checked=true;fire($('special'));
ok($('sSub').textContent.includes('85,800'),'special 85800 '+$('sSub').textContent);
$('special').checked=false;fire($('special'));
// direction north reduces gen/save
d.querySelectorAll('#dirChips .chip')[2].click();
ok($('planLine').textContent.includes('281'),'north gen 281 '+$('planLine').textContent);
d.querySelectorAll('#dirChips .chip')[0].click();
ok($('sSave').textContent.includes('2,450'),'south restores');
// step tick persists
const cb=d.querySelector('[data-step="0"]');cb.checked=true;cb.dispatchEvent(new dom.window.Event('change',{bubbles:true}));
ok(JSON.parse(dom.window.localStorage.getItem('solarkit-v1')).steps.length===1,'step saved');
// log
$('logMonth').value='2026-12';$('logUnits').value=342;$('addLog').click();
ok($('logTotal').textContent.includes('342'),'log total');
ok($('logWorth').textContent.includes('2,394'),'log worth 342*7');
// intro skip
$('intro').click();ok($('intro').classList.contains('gone'),'intro gone');
// erase two tap
$('erase').click();ok($('erase').textContent.includes('again'),'erase arm');
$('erase').click();ok(JSON.parse(dom.window.localStorage.getItem('solarkit-v1')).logs.length===0,'erased');
ok(!/[\u{1F300}-\u{1FAFF}]/u.test(html),'no emoji');
ok(html.includes('solarkit-hero.webp')&&html.includes('solarkit-flatlay.webp'),'images');
ok(errors.length===0,'no errors '+errors.join(';'));
console.log(`QA ${pass}/${pass+fail} pass`);process.exit(fail?1:0);
