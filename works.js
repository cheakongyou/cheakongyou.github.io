// បន្ថែមវីដេអូថ្មី៖ ដាក់ video/<id>.mp4 និង img/<id>.jpg រួចថែមមួយបន្ទាត់ក្នុង client ត្រូវគ្នា
// url = វីដេអូដែលបើកលើ Facebook ព្រោះគ្មាន file នៅទីនេះ · bg = លេចក្នុងបែប B
const CATS=[
 {id:'kk',name:'Kannika Cosmetic',by:'Kannika Cosmetic · CL Media Network',did:'កាត់ត កែពណ៌ ក្រាហ្វិក សំឡេង Thumbnail',v:[
  {id:'c4',t:'Original~100% ពី~Kannika~Cosmetic',d:'0:28',bg:'#e9cfc4',fg:'#2b1a14'},
  {id:'c3',t:'ប្រញាប់ទៅកម្មវិធី អាចមករកគ្រឿងសម្អាងនៅ Kannika~Cosmetic~បាន',d:'0:45'},
  {id:'c1',t:'បញ្ហាក្លៀក ដែលមិនគួរមើលរំលង',d:'0:31'},
  {id:'c2',t:'ពាក់អាវវាលក្លៀក អត់មានទំនុកចិត្ត?',d:'0:34'}]},
 {id:'eing',name:'Eing Beauty Loungè',by:'Eing Beauty Loungè',did:'កាត់ត អក្សរ ក្រាហ្វិក សំឡេង Thumbnail',v:[
  {id:'e08',t:'ស្បែកស្រអែម ចង់បាញ់ឡាស៊ែរ តែខ្លាចរលាក?',d:'1:10',bg:'#6b2f3f',fg:'#fff'},
  {id:'e07',t:'ឃើញគេស្អាតជាង មានជាង? ខ្ញុំធ្វើ~3~យ៉ាង',d:'1:19'},
  {id:'e06',t:'ធាត់ម៉េះ? ស្គមម៉េះ? ឆ្លើយយ៉ាងម៉េច?',d:'1:23'},
  {id:'e05',t:'ញិចមុនរួច ស្នាមនៅយូរ? ថែ~5~ជំហាន',d:'1:45'},
  {id:'e04',t:'លាបផលិតផលរហូត តែនៅតែឡើងមុន?',d:'1:34'}]},
 {id:'cl',name:'CL Dental Supply',by:'CL Dental Supply',did:'កាត់ត អក្សរមានចលនា សំឡេង Thumbnail',v:[
  {id:'cl21',t:'ទិញឈុត~X-Ray ថែមកុំព្យូទ័រ',d:'0:48',bg:'#c2191f',fg:'#fff'},
  {id:'cl22',t:'ចង់វ៉ៃដូរកៅអីចាស់? យកឈុតថ្មី!',d:'0:55'},
  {id:'cl20',t:'បាញ់តែ ០.១~វិនាទី AI~ជួយឲ្យរូបច្បាស់',d:'1:06'},
  {id:'cl19',t:'កាត់ធ្មេញថ្គាមទាល់ មើលជាក់ស្ដែង!',d:'1:04'},
  {id:'cl18',t:'ចង់វ៉ៃដូរយក កៅអីធ្មេញថ្មី',d:'1:17'},
  {id:'cl17',t:'Oral~Camera កាមេរ៉ាថតក្នុងមាត់',d:'1:04'},
  {id:'cl66k',t:'ចង់ដូរកៅអីចាស់? វ៉ៃដូរបាន!',d:'66K~views',url:'https://www.facebook.com/reel/4099878206972181'}]},
 {id:'nh',name:'Dr. NyHong',by:'Dr. NyHong',did:'ស្គ្រីប កាត់ត animation អក្សរ សំឡេង Thumbnail',page:'https://www.facebook.com/Nyhong2201/reels/',v:[
  {id:'nh26',t:'បិទវើនៀ ឆាបធ្មេញ អស់ប៉ុណ្ណា?',d:'1:36',bg:'#123f73',fg:'#fff'}]},
 {id:'ptr',name:'FromZero × PTR',by:'FromZero × PTR · CL Media Network',did:'កាត់តសម្ភាសន៍ អក្សរ ក្រាហ្វិក កែពណ៌',page:'https://www.facebook.com/Puthearunhealthy/reels/',v:[
  {id:'ptr03',t:'ជ្រើសរើសដៃគូរកស៊ី ត្រូវមើលអ្វីខ្លះ?',d:'10K~views',url:'https://www.facebook.com/reel/1007252132331003'}]},
 {id:'uw',name:'uWonder',by:'uWonder',did:'ស្រាវជ្រាវ ស្គ្រីប ថត កាត់ត Thumbnail',page:'https://www.facebook.com/profile.php?id=61581501269263',page2:'https://www.tiktok.com/@uwonderkh',v:[
  {id:'ep22',t:'ហេតុអ្វីថៃថាប្រាសាទខ្មែរ ជារបស់ខ្លួន?',d:'1.4M~views',url:'https://www.facebook.com/reel/789498480765836'},
  {id:'ep16',t:'សត្វផឹកទឹក យ៉ាងម៉េច?',d:'1M~views',url:'https://www.facebook.com/reel/33727292820203154'},
  {id:'ep120',t:'DNA~នីអាន់ឌើថល នៅក្នុងខ្លួនយើង?',d:'4:38',bg:'#3b2417',fg:'#fff'},
  {id:'ep123',t:'ហេតុអ្វីឃើញគេហូបម្ជូរ យើងហៀរទឹកមាត់?',d:'1:40',bg:'#f2b632',fg:'#241600'},
  {id:'ep124',t:'ហេតុអ្វីយើងឃើញតែ រឿងដដែលៗ?',d:'3:16'},
  {id:'ep121',t:'មនុស្សកើតពីណា? តាមសាសនាគ្រិស្ត',d:'2:00'},
  {id:'ep122',t:'មនុស្សកើតពីណា? តាមជំនឿអ៊ីស្លាម',d:'2:01'}]},
 {id:'story',name:'រឿង Animation',by:'រឿង «ញ៉ាំបាយហើយឬនៅ?»',did:'សាច់រឿង គំនូរ~2D animation សំឡេង (សម្រង់~90~វិនាទីដំបូង)',v:[
  {id:'lottery',t:'ខ្ញុំអត់បានវាយនាងទេ តែត្រូវជាប់គុក!',d:'1:30',wide:1,bg:'#2c3a78',fg:'#fff'},
  {id:'lottery3',t:'សង្សារខ្ញុំស្រែកថា គេវាយខ្ញុំ!',d:'1:30',wide:1}]}];
for(const c of CATS){c.did=c.did.replaceAll('~','\u00a0');for(const w of c.v){w.t=w.t.replaceAll('~','\u00a0');w.d=w.d.replaceAll('~','\u00a0');w.who=c.by;w.did=c.did}}
const WORKS=['nh','kk','eing','cl','story','uw'].flatMap(k=>CATS.find(c=>c.id===k).v.filter(w=>w.bg));
// រក្សាឃ្លាខ្មែរឲ្យនៅជាប់គ្នា៖ ចុះបន្ទាត់តែត្រង់ដកឃ្លា
const PH=t=>t.split(' ').map(s=>`<span class="p">${s}</span>`).join(' ');
const PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5l15 8.5-15 8.5z" fill="currentColor"/></svg>';
const cover=w=>w.url?`<a class="cv" href="${w.url}" target="_blank" rel="noopener" aria-label="មើលលើ Facebook៖ ${w.t}"><img src="img/${w.id}.jpg" alt=""><span class="fb">មើលលើ Facebook ↗</span></a>`:`<button type="button" class="cv" data-id="${w.id}" aria-label="ចាក់៖ ${w.t}"><img src="img/${w.id}.jpg" alt=""><span class="pl">${PLAY}</span></button>`;
// វីដេអូឈរនៅក្នុង iPhone វីដេអូដេកនៅក្នុងអេក្រង់ធំទូលាយ
const screen=w=>w.wide?`<div class="tv scr">${cover(w)}</div>`:`<div class="ph" style="--c:url(img/blur/${w.id}.jpg)"><div class="scr">${cover(w)}</div></div>`;
document.addEventListener('click',e=>{
  const b=e.target.closest('button.cv');if(!b)return;
  const v=document.createElement('video'),box=b.parentElement;
  v.src=`video/${b.dataset.id}.mp4`;v.poster=`img/${b.dataset.id}.jpg`;v.controls=true;v.playsInline=true;
  v.addEventListener('error',()=>{const p=document.createElement('p');p.className='err';p.textContent='ចាក់វីដេអូនេះមិនបាន។ សូមសាកបើកទំព័រម្ដងទៀត។';box.append(p)});
  b.replaceWith(v);v.focus({preventScroll:true});v.play().catch(()=>{});
});
document.addEventListener('play',e=>{
  if(e.target.closest('.scr')&&!e.target.muted||e.target.controls)
    for(const v of document.querySelectorAll('.scr video[controls]'))if(v!==e.target)v.pause();
},true);
