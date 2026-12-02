/* 자동 생성: _build_견적앱.py — 견적 앱의 단가표·빠른 수리비 계산을 그대로 가져옴 (기본 단가) */
(() => {
const ST={book:{},adj:{all:0,grp:{}}};
const num=v=>{const x=parseFloat(String(v??'').replace(/,/g,''));return isFinite(x)?x:null},r2=x=>Math.round(x*100)/100,won=n=>Math.round(n).toLocaleString('ko-KR');
const ITEMS=[
['prot',null,'가설·보양','공사 보양 (엘리베이터·복도·바닥)','m2','gross',[4804,4804,6000],['보양재·보양지'],'A/D'],
['demo','철거','철거','전체 철거 (바닥·벽지·욕실·주방·문·샷시)','m2','gross',[40000,40000,45000],['철거·소운반'],'D'],
['fdemo','바닥','철거','바닥재 철거','m2','woodNoDemo',[12000,12000,12000],['기존 바닥재'],'D'],
['kdemo','주방','철거','주방 가구 철거','식','kitNoDemo',[300000,300000,300000],[''],'D'],
['waste',null,'철거','폐기물 반출·처리','m2','wasteA',[9600,14600,16000],['1톤 트럭'],'D'],
['bath','욕실','설비','욕실 리모델링','개소','bath',[2600000,3500000,5000000],['덧방: 기존 타일 위 300×600, 도막 방수, 도기·수전·천장재 교체','철거 후 방수 2회·600각 포세린·도기·수전·천장재·조명','철거 후 대형 포세린·매립 수전·젠다이·샤워 파티션'],'C'],
['kit','주방','설비','주방 가구 (상·하부장, 상판)','m','kLen',[580000,730000,1000000],['PET 도어, 인조대리석 상판','PET·LPM 도어, 엔지니어드 스톤','도장·무늬목 도어, 세라믹 상판'],'C'],
['ktile','주방','설비','주방 벽 타일','m2','kTile',[52346,57346,80000],['300×600 도기질','600각 포세린','대형 포세린'],'A/C'],
['isl','주방','설비','아일랜드·식탁 카운터','m','island',[450000,600000,900000],['하부장 + 상판'],'D'],
['wood','바닥','바닥','마루','m2','wood',[30855,30855,45000],['강마루','강마루','광폭 강마루·원목마루'],'C'],
['entry','바닥','바닥','현관 바닥 타일','m2','entry',[50548,50548,65000],['포세린'],'A/C'],
['wall','도배','벽·천장','벽 도배','m2','wallDry',[8011,10011,14000],['합지','실크','고급 실크·디자인 벽지'],'A/D'],
['ceil','도배','벽·천장','천장 도배','m2','dry',[9767,11767,14000],['합지','실크','실크'],'A/D'],
['mold','몰딩','벽·천장','걸레받이·천장 몰딩 교체','m','perimDry',[13924,13924,18000],['PVC 걸레받이·몰딩','','무몰딩·마이너스 몰딩'],'A/C'],
['sash','창호','창호','샷시 교체 (PVC, 로이 복층)','m2','winA',[300000,400000,550000],['국내 PVC 단창·이중창','1군 PVC 이중창, 로이 복층 24mm(아르곤)','1군 고단열 시스템창'],'C'],
['bdoor','창호','창호','발코니·실외기실 도어','개소','dBal',[350000,350000,500000],['알루미늄·PVC 도어'],'D'],
['fdoor','실내문·현관문','창호','현관문 교체','개소','dFront',[750000,750000,1200000],['방화문 (관리규약 확인)'],'C'],
['idoor','실내문·현관문','창호','실내문 교체 (문틀 포함)','개소','dIn',[250000,300000,450000],['ABS 도어 세트','ABS 도어 세트','도장·히든 도어'],'C'],
['mdoor','중문','창호','현관 중문','개소','dMid',[570000,750000,1200000],['원슬라이딩 투명 강화유리','외미닫이 슬림 프레임','3연동·스윙 디자인 중문'],'C'],
['shoe','가구','가구','현관 신발장 (천장까지)','m','shoe',[400000,450000,600000],['PET 도어','PET 도어, 간접등','도장 도어'],'D'],
['closet','가구','가구','붙박이장','m','closet',[500000,550000,750000],['PET 도어, 행거·서랍'],'D'],
['dress','가구','가구','드레스룸 시스템 선반','곳','dress',[800000,1200000,1800000],['알루미늄 시스템 선반·행거'],'D'],
['light','전기·조명','전기·조명','조명 교체 (LED 평판·다운라이트)','개','lights',[50000,55000,80000],['LED 평판·다운라이트','다운라이트·평판','디자인 다운라이트·라인조명'],'C'],
['outlet','전기·조명','전기·조명','콘센트·스위치 교체','개','outlets',[15000,15000,20000],['국산 표준형','','디자인 스위치'],'C'],
['wire','전기·조명','전기·조명','전기 배선 보강 (주방·거실 회로)','식','wireQ',[1000000,1000000,1500000],[''],'D'],
['fan','전기·조명','전기·조명','실링팬 설치','대','fans',[400000,400000,700000],['제품 + 천장 보강·배선'],'D'],
['btile','발코니','바닥','발코니·다용도실 바닥 타일','m2','bal',[45548,45548,60000],['자기질 타일'],'A/D'],
['bcoat','발코니','벽·천장','발코니 탄성코트','m2','balCoat',[15000,15000,18000],['벽·천장'],'D'],
['coffer','천장 디자인','벽·천장','거실 우물천장·간접조명','m2','coffer',[32443,32443,45000],['경량틀·석고보드 + LED 간접'],'A/C'],
['clean',null,'마감','입주 청소','m2','gross',[3781,3781,5000],[''],'C'],
['floorvinyl','바닥','바닥','장판 (모노륨)','m2','vinyl',[18000,22000,28000],['1.8T 장판','2.2T 장판','2.7T 장판'],'D'],
['doorfilm','실내문·현관문','창호','실내문·문틀 필름 시트','개소','dFilm',[120000,150000,200000],['인테리어 필름'],'D'],
['silicon','욕실','설비','욕실 줄눈·실리콘·수전 보수','개소','bathFix',[250000,300000,400000],[''],'D'],
['pipeW','노후 설비','설비','급수·급탕 배관 교체 (세대 내)','m2','pipeWQ',[30000,35000,45000],['PB·스텐 배관'],'D'],
['pipeH','노후 설비','설비','난방 배관 교체 (바닥 철거·방통 포함)','m2','pipeHQ',[55000,65000,80000],['XL 배관 + 방통 미장'],'D'],
['boiler','노후 설비','설비','보일러 교체','대','boilerQ',[900000,1200000,1600000],['콘덴싱 보일러'],'C'],
['panel','노후 설비','전기·조명','분전반 교체','식','panelQ',[500000,600000,800000],[''],'D'],
['rewire','노후 설비','전기·조명','전기 배선 전체 교체','m2','rewireQ',[20000,25000,32000],[''],'D'],
['roofW','주택 외부','지붕','지붕 방수 (우레탄)','m2','roof',[30000,35000,45000],[''],'D'],
['roofR','주택 외부','지붕','지붕 교체 (강판·슁글)','m2','roof',[80000,95000,130000],[''],'D'],
['extPaint','주택 외부','외부','외벽 도장·크랙 보수','m2','extWall',[22000,25000,35000],['수성 외부 도장'],'D'],
['insul','주택 외부','외부','외벽 내단열 보강','m2','extWall',[40000,45000,60000],['단열재 + 석고보드'],'D'],
['paint','저가 수리','벽·천장','벽·천장 페인트 (도배 대신)','m2','wallPaint',[9000,11000,14000],['수성 페인트 2회'],'D'],
['kitFilm','저가 수리','설비','주방 가구 문짝 필름 시트','m','kLen',[100000,130000,170000],['인테리어 필름, 손잡이 교체'],'D'],
['kitDoor','저가 수리','설비','주방 문짝만 교체 (몸통·상판 유지)','m','kLen',[180000,230000,300000],['PET 문짝'],'D'],
['faucet','저가 수리','설비','수전 교체 (주방·욕실)','개','faucetQ',[120000,150000,250000],['국산 원홀 수전'],'C'],
['bathParts','저가 수리','설비','욕실 도기·수전·액세서리 교체 (타일 유지)','개소','bath',[700000,900000,1300000],['양변기·세면대·수전·거울장'],'D'],
['bathCeil','저가 수리','설비','욕실 천장재 교체','개소','bath',[250000,300000,400000],['PVC 리빙보드'],'D'],
['tilePaint','저가 수리','설비','욕실 타일 페인트','개소','bath',[350000,400000,500000],['타일 전용 페인트'],'D'],
['moldFilm','저가 수리','벽·천장','문틀·몰딩·걸레받이 필름·페인트','m','perimDry',[6000,8000,11000],[''],'D'],
['handle','저가 수리','창호','문 손잡이 교체','개','handleQ',[25000,30000,50000],[''],'C'],
['glass','저가 수리','창호','샷시 유리만 교체 (복층유리)','m2','winA',[90000,110000,140000],['복층 16~22mm'],'D'],
['sashFix','저가 수리','창호','샷시 실리콘·모헤어·방충망 보수','m2','winA',[15000,18000,25000],[''],'D'],
['ledOnly','저가 수리','전기·조명','LED 등기구만 교체','개','lights',[35000,40000,60000],['LED 방등·거실등'],'C'],
['boilerConv','노후 설비','설비','기름보일러 → 가스보일러 전환 (도시가스 인입 별도)','대','boilerQ',[2000000,2400000,3000000],['콘덴싱 + 배관 연결'],'D'],
['leak','주택 외부','지붕','누수 탐지·부분 보수','식','leakQ',[300000,400000,600000],[''],'D'],
['insulCeil','주택 외부','지붕','지붕 아래 천장 단열 보강','m2','roof',[25000,30000,40000],['단열재 추가'],'D'],
['extPart','주택 외부','외부','외벽 크랙 보수 + 부분 도장','m2','extPart',[12000,15000,20000],[''],'D'],
['elecIn','주택 외부','전기·조명','전기 인입·계량기 증설','식','elecInQ',[600000,800000,1200000],['한전 신청 별도'],'D'],
['waterIn','주택 외부','설비','상수·하수 인입 배관 보수','식','waterInQ',[800000,1000000,1500000],[''],'D'],
['fence','주택 외부','외부','담장·대문 보수·도장','식','fenceQ',[600000,800000,1200000],[''],'D'],
['slate','주택 외부','지붕','슬레이트 지붕 철거·석면 처리 + 강판 지붕','m2','roof',[110000,130000,160000],['석면 해체 신고·전문업체 (지자체 지원 확인)'],'D'],
];
const DEF={};ITEMS.forEach(it=>DEF[it[0]]=it);
function bookPrice(id,g){return DEF[id][6][g]}
function totals(p,L){const d=L.filter(l=>l.on).reduce((a,l)=>a+l.amt,0),mg=d*(num(p.mg)??12)/100,ct=(d+mg)*(num(p.ct)??5)/100,vat=(d+mg+ct)*.1;return{d,mg,ct,vat,tot:d+mg+ct+vat}}
const QG=[['도배·천장',['wall','ceil','paint']],['바닥',['floorvinyl','fdemo','wood','entry']],['욕실',['silicon','bathParts','bathCeil','tilePaint','bath']],['주방',['kitFilm','faucet','kitDoor','kdemo','kit','ktile']],
 ['샷시',['sashFix','glass','sash']],['문·몰딩',['doorfilm','moldFilm','handle','idoor','fdoor','mdoor','mold']],['조명·전기',['ledOnly','light','outlet','panel','rewire','wire','elecIn']],['급수 배관',['pipeW','waterIn']],['난방 배관',['pipeH']],
 ['보일러',['boiler','boilerConv']],['발코니',['btile','bcoat']],['누수·방수',['leak']],['지붕',['roofW','roofR','insulCeil']],['외벽·단열',['extPart','extPaint','insul']],['담장·마당',['fence']]];
const HOUSE_G=['누수·방수','지붕','외벽·단열','담장·마당'];
const SELF=new Set(['paint','kitFilm','moldFilm','ledOnly','faucet','silicon','handle','tilePaint','sashFix']),SELF_CUT=0.6;   /* 셀프 시 인건비·이윤 약 60% 절감 */
const QDEF={kind:'단독·다가구',area:100,year:1995,rooms:4,baths:2,hh:1,floor:'중간층',ext:'모름',heat:'개별 가스',gfa:'',floors:2,struct:'조적(벽돌)',roofT:'슬래브',extF:'페인트',cond:{},notes:[]};
const isHouse=k=>k==='단독·다가구';
function qQty(Qi){const A=num(Qi.area)||0,H=isHouse(Qi.kind),F=Math.max(1,num(Qi.floors)||1),GFA=num(Qi.gfa)||A,foot=GFA/F,dry=A*0.83,bal=Qi.ext==='예'||H?0:A*0.11,rooms=num(Qi.rooms)||0,baths=num(Qi.baths)||0,hh=Math.max(1,H?num(Qi.hh)||1:1),per=A/hh;
 const kl=(per<60?4.5:per<100?6.5:7.5)*hh,ew=H?Math.sqrt(Math.max(foot,1))*4*F*2.8*0.85:0;
 return{gross:A+bal,dry,wood:Math.max(0,dry-2*hh),vinyl:Math.max(0,dry-2*hh),woodNoDemo:Math.max(0,dry-2*hh),entry:2*hh,wallDry:dry*2.4,wallPaint:dry*3.4,perimDry:dry*1.13,bath:baths,bathFix:baths,kLen:kl,kTile:kl*.65,kitNoDemo:hh,
  winA:A*(H?0.18:0.24),dIn:rooms+baths,dFilm:rooms+baths+hh,dFront:hh,dMid:H?0:1,shoe:2.4*hh,lights:Math.ceil(dry/3.6)+2*hh,outlets:rooms*5+15*hh,wireQ:hh,bal,balCoat:bal*3.5,wasteA:A+bal,
  pipeWQ:A+bal,pipeHQ:dry,boilerQ:Qi.heat==='지역·중앙'?0:hh,panelQ:hh,rewireQ:A+bal,extWall:ew,extPart:ew*0.35,roof:H?foot*1.15:0,faucetQ:baths+hh,handleQ:rooms+baths,
  leakQ:1,elecInQ:H?1:0,waterInQ:H?1:0,fenceQ:H?1:0,island:0,closet:0,dress:0,fans:0,coffer:0}}
function qScen(Qi){const age=Math.max(0,new Date().getFullYear()-(num(Qi.year)||2000)),H=isHouse(Qi.kind),C=Qi.cond||{},S={min:[],cheap:[],std:[],full:[]},weak=H&&Qi.struct!=='철근콘크리트'?5:0,oil=Qi.heat==='기름',boil=Qi.heat!=='지역·중앙';
 const add=(sc,id,g)=>{if(!S[sc].some(x=>x[0]===id))S[sc].push([id,g])};
 /* 최소: 손볼 곳만 */
 ['silicon','faucet','ledOnly','sashFix','clean'].forEach(id=>add('min',id,0));if(H&&age>=20-weak)add('min','leak',0);
 /* 가성비: 철거 없이 덮어쓰기·부분 교체 */
 ['prot','wall','ceil','kitFilm','faucet','bathParts','bathCeil','silicon','doorfilm','moldFilm','ledOnly','outlet','clean','waste'].forEach(id=>add('cheap',id,0));add('cheap','floorvinyl',1);
 add('cheap',age>=20?'glass':'sashFix',0);if(age>=30)add('cheap','sash',0);if(boil&&age>=12)add('cheap',oil?'boilerConv':'boiler',0);
 if(H){if(age>=15-weak){add('cheap','roofW',0);add('cheap','extPart',0)}if(age>=20-weak)add('cheap','leak',0)}
 /* 표준: 가성비 마감으로 새로 (욕실·주방 교체) */
 ['prot','fdemo','wood','wall','ceil','kdemo','kit','ktile','light','outlet','doorfilm','moldFilm','clean','waste'].forEach(id=>add('std',id,0));add('std','bath',age>=25?1:0);
 if(age>=20)add('std','sash',0);if(age>=30)add('std','pipeW',0);if(boil&&age>=12)add('std',oil?'boilerConv':'boiler',0);if(age>=25)add('std','panel',0);
 if(H){if(age>=15-weak){add('std','roofW',0);add('std','extPaint',0)}if(age>=20-weak)add('std','leak',0);if(age>=25-weak)add('std','insulCeil',0);if(age>=30)add('std','elecIn',0)}
 /* 전체: 표준 등급 전체 리모델링 + 노후 설비 */
 ['demo','prot','wood','entry','wall','ceil','mold','bath','kit','ktile','idoor','fdoor','shoe','light','outlet','wire','sash','clean','waste'].forEach(id=>add('full',id,1));if(!H)add('full','mdoor',1);
 if(!(Qi.ext==='예'||H)){add('full','btile',1);add('full','bcoat',1)}if(age>=20)add('full','pipeW',1);if(age>=25)add('full','pipeH',1);if(boil)add('full',oil?'boilerConv':'boiler',1);if(age>=30){add('full','panel',1);add('full','rewire',1)}
 if(H){add('full',age>=30-weak&&Qi.roofT!=='슬래브'?'roofR':'roofW',1);add('full','extPaint',1);add('full','leak',1);add('full','insulCeil',1);if(age>=25-weak)add('full','insul',1);if(age>=30){add('full','elecIn',1);add('full','waterIn',1)}add('full','fence',1)}
 /* 상태 선택: 양호 → 빼기, 교체 → 가성비·표준·전체에 넣기 */
 const FORCE={바닥:{cheap:['floorvinyl'],std:['fdemo','wood'],full:['wood']},욕실:{cheap:['bathParts','bathCeil'],std:['bath'],full:['bath']},주방:{cheap:['kitFilm','faucet'],std:['kdemo','kit','ktile'],full:['kit','ktile']},
  샷시:{cheap:['glass'],std:['sash'],full:['sash']},'문·몰딩':{cheap:['doorfilm','moldFilm'],std:['doorfilm'],full:['idoor']},'조명·전기':{cheap:['ledOnly'],std:['panel'],full:['panel','rewire']},'급수 배관':{cheap:['pipeW'],std:['pipeW'],full:['pipeW']},
  '난방 배관':{cheap:['pipeH'],std:['pipeH'],full:['pipeH']},보일러:{cheap:[oil?'boilerConv':'boiler'],std:[oil?'boilerConv':'boiler'],full:[oil?'boilerConv':'boiler']},발코니:{cheap:['bcoat'],std:['bcoat'],full:['btile','bcoat']},
  '누수·방수':{cheap:['leak'],std:['leak'],full:['leak']},지붕:{cheap:['roofW'],std:['roofW'],full:[Qi.roofT==='슬래브'?'roofW':'roofR']},'외벽·단열':{cheap:['extPart'],std:['extPaint'],full:['extPaint','insul']},'도배·천장':{cheap:['wall','ceil'],std:['wall','ceil'],full:['wall','ceil']},'담장·마당':{cheap:['fence'],std:['fence'],full:['fence']}};
 QG.forEach(([g,ids])=>{const st=C[g];if(st==='양호')Object.keys(S).forEach(k=>S[k]=S[k].filter(([id])=>!ids.includes(id)));
  if(st==='교체')['cheap','std','full'].forEach(k=>(FORCE[g]?.[k]||[]).forEach(id=>add(k,id,k==='full'?1:0)))});
 if(!H)Object.keys(S).forEach(k=>S[k]=S[k].filter(([id])=>!['roofW','roofR','extPaint','extPart','insul','insulCeil','leak','fence','elecIn','waterIn'].includes(id)));
 if(H&&Qi.roofT==='슬레이트'){S.cheap=S.cheap.filter(([id])=>id!=='roofW');['std','full'].forEach(k=>{S[k]=S[k].filter(([id])=>id!=='roofW'&&id!=='roofR');add(k,'slate',k==='full'?1:0)})}
 Object.keys(S).forEach(k=>{const has=id=>S[k].some(x=>x[0]===id),drop=(a,b)=>{if(has(a))S[k]=S[k].filter(([id])=>id!==b)};drop('rewire','wire');drop('roofR','roofW');drop('sash','glass');drop('sash','sashFix');drop('glass','sashFix');drop('bath','bathParts');drop('bath','bathCeil');drop('kit','kitFilm');drop('wood','floorvinyl');drop('boilerConv','boiler');drop('extPaint','extPart')});
 return{S,age}}
function qCalc(p){const Qi={...QDEF,...(p.quick||{})},q=qQty(Qi),{S,age}=qScen(Qi),out={};
 for(const k of Object.keys(S)){const L=[];S[k].forEach(([id,g])=>{const it=DEF[id];if(!it)return;const qq=r2(q[it[5]]||0);if(!qq)return;const pr=bookPrice(id,g),bk=ST.book[id];L.push({id,grp:it[2],name:it[3],unit:it[4],spec:(bk?.s?.[g])||it[7][g]||it[7][0]||'',q:qq,price:pr,amt:Math.round(qq*pr),self:SELF.has(id)})});
  const T=totals({mg:p.mg,ct:p.ct},L.map(l=>({...l,on:true}))),selfD=L.filter(l=>l.self).reduce((a,l)=>a+l.amt*SELF_CUT,0);out[k]={L,T,selfTot:T.tot-selfD*(T.tot/Math.max(1,T.d))}}return{out,age,Qi}}
const QSC={min:['최소','손볼 곳만 (실리콘·수전·LED·샷시 틈)'],cheap:['가성비','철거 없이 덮어쓰기·부분 교체'],std:['표준','욕실·주방 교체 + 노후 부분'],full:['전체','전체 리모델링 + 노후 설비']},QBAND={min:[.85,1.3],cheap:[.85,1.25],std:[.85,1.2],full:[.85,1.2]};
window.RMQ={qCalc,QSC,QBAND,QDEF};
})();
