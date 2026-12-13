const GROUP_LINK="https://chat.whatsapp.com/LUHyfoqgzJU0IBdau080EV?s=cl&p=a&iam=2";
const $=s=>document.querySelector(s);
$("#menu").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$("#nav").querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
const revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");revealObserver.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll(".reveal").forEach(x=>revealObserver.observe(x));

// Decorative star map
const canvas=$("#skyCanvas"),ctx=canvas.getContext("2d");
function drawSky(){const w=canvas.width,h=canvas.height;ctx.clearRect(0,0,w,h);ctx.fillStyle="#0b1530";ctx.fillRect(0,0,w,h);let pts=[];for(let i=0;i<105;i++){let x=Math.random()*w,y=Math.random()*h,r=Math.random()*1.8+.5;pts.push([x,y,r]);ctx.fillStyle=`rgba(220,232,255,${.35+Math.random()*.65})`;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}const groups=[[4,14,27,39,52],[9,21,34,46,62],[12,25,38,49,67]];ctx.strokeStyle="#7f9bdb88";ctx.lineWidth=1.5;groups.forEach(g=>{ctx.beginPath();g.forEach((n,i)=>{let p=pts[n];if(i===0)ctx.moveTo(p[0],p[1]);else ctx.lineTo(p[0],p[1])});ctx.stroke()});ctx.fillStyle="#a9baff";ctx.font="15px Arial";ctx.fillText("✦",70,70);ctx.fillText("✧",570,100);ctx.fillText("✦",490,320)}
drawSky();$("#refreshSky").addEventListener("click",drawSky);

// ISS public endpoint; graceful fallback if the service/network is unavailable.
async function loadISS(){const status=$("#issStatus");status.textContent="Mengambil data posisi ISS…";try{const r=await fetch("https://api.wheretheiss.at/v1/satellites/25544",{cache:"no-store"});if(!r.ok)throw new Error("Layanan tidak merespons");const d=await r.json();$("#lat").textContent=Number(d.latitude).toFixed(2)+"°";$("#lon").textContent=Number(d.longitude).toFixed(2)+"°";$("#alt").textContent=Math.round(d.altitude)+" km";status.textContent="Data berhasil diperbarui · "+new Date().toLocaleTimeString("id-ID");}catch(e){status.textContent="Data ISS tidak tersedia saat ini. Coba perbarui lagi atau cek koneksi internet."}}
$("#refreshISS").addEventListener("click",loadISS);loadISS();

// Astronomy quiz: 20 questions, one attempt per question in this session.
const questions=[
["Planet terbesar di tata surya adalah…",["Bumi","Jupiter","Mars","Venus"],1],
["Bintang terdekat dari Bumi adalah…",["Sirius","Polaris","Matahari","Proxima Centauri"],2],
["Planet yang dikenal sebagai Planet Merah adalah…",["Mars","Merkurius","Neptunus","Saturnus"],0],
["Galaksi tempat tata surya berada bernama…",["Andromeda","Bima Sakti","Triangulum","Sombrero"],1],
["Satelit alami Bumi adalah…",["Titan","Europa","Bulan","Phobos"],2],
["Planet bercincin paling terkenal adalah…",["Uranus","Saturnus","Venus","Merkurius"],1],
["Apa pusat tata surya kita?",["Bumi","Bulan","Jupiter","Matahari"],3],
["Alat untuk mengamati objek langit jauh adalah…",["Mikroskop","Teleskop","Termometer","Barometer"],1],
["Planet terdekat dari Matahari adalah…",["Merkurius","Venus","Bumi","Mars"],0],
["Jejak cahaya meteor di atmosfer sering disebut…",["Pelangi","Aurora","Bintang jatuh","Gerhana"],2],
["Apa nama planet terbesar kedua di tata surya?",["Neptunus","Saturnus","Uranus","Bumi"],1],
["Cahaya dari Matahari sampai ke Bumi kira-kira membutuhkan…",["8 menit","8 detik","1 jam","1 hari"],0],
["Benda langit yang mengorbit Matahari dan memiliki ekor saat dekat Matahari disebut…",["Asteroid","Komet","Satelit","Pulsar"],1],
["Gerhana Matahari terjadi ketika…",["Bumi di antara Matahari dan Bulan","Bulan di antara Matahari dan Bumi","Matahari di antara Bumi dan Bulan","Mars menutupi Matahari"],1],
["Planet yang berotasi paling cepat di tata surya adalah…",["Jupiter","Venus","Mars","Neptunus"],0],
["Apa nama teleskop antariksa terkenal yang diluncurkan pada 1990?",["James Webb","Kepler","Hubble","Spitzer"],2],
["Lapisan gas yang menyelimuti Bumi disebut…",["Litosfer","Hidrosfer","Atmosfer","Magnetosfer"],2],
["Bintang neutron yang memancarkan denyut teratur disebut…",["Quasar","Pulsar","Komet","Nebula"],1],
["Satuan tahun cahaya mengukur…",["Waktu","Jarak","Kecepatan","Suhu"],1],
["Planet terjauh dari Matahari di antara delapan planet adalah…",["Uranus","Saturnus","Neptunus","Jupiter"],2]
];
let qIndex=0,score=0,answered=false;
function renderQuestion(){answered=false;const q=questions[qIndex];$("#quizProgress").textContent=`PERTANYAAN ${qIndex+1} / ${questions.length}`;$("#quizScore").textContent=`SKOR ${score}`;$("#progressBar").style.width=`${(qIndex/questions.length)*100}%`;$("#question").textContent=q[0];$("#quizFeedback").textContent="Pilih satu jawaban.";$("#nextQuestion").disabled=true;$("#nextQuestion").textContent=qIndex===19?"Lihat hasil →":"Selanjutnya →";$("#answers").innerHTML="";q[1].forEach((a,i)=>{const b=document.createElement("button");b.className="answer";b.textContent=String.fromCharCode(65+i)+". "+a;b.addEventListener("click",()=>chooseAnswer(i));$("#answers").appendChild(b)})}
function chooseAnswer(i){if(answered)return;answered=true;const correct=questions[qIndex][2];[...$("#answers").children].forEach((b,n)=>{b.disabled=true;if(n===correct)b.classList.add("correct");else if(n===i)b.classList.add("wrong")});if(i===correct){score++;$("#quizFeedback").textContent="Benar! Hebat, penjelajah."; }else $("#quizFeedback").textContent="Belum tepat. Jawaban benar: "+questions[qIndex][1][correct];$("#quizScore").textContent=`SKOR ${score}`;$("#nextQuestion").disabled=false}
$("#nextQuestion").addEventListener("click",()=>{if(!answered)return;if(qIndex<19){qIndex++;renderQuestion()}else{$("#question").textContent=`Kuis selesai! Skor kamu ${score} dari 20.`;$("#answers").innerHTML="";$("#quizProgress").textContent="SELESAI";$("#progressBar").style.width="100%";$("#quizFeedback").textContent=score>=16?"Luar biasa! Pengetahuan astronomimu kuat.":"Terus belajar dan coba lagi!";$("#nextQuestion").textContent="Ulangi kuis ↻";$("#nextQuestion").disabled=false;$("#nextQuestion").onclick=()=>{qIndex=0;score=0;$("#nextQuestion").onclick=null;renderQuestion()}}});
renderQuestion();

// Spaceflight News API, no NASA APOD.
async function loadNews(){const box=$("#newsList");try{const r=await fetch("https://api.spaceflightnewsapi.net/v4/articles/?limit=4&ordering=-published_at");if(!r.ok)throw new Error();const d=await r.json();box.innerHTML="";d.results.forEach(item=>{const el=document.createElement("div");el.className="news-item";const a=document.createElement("a");a.href=item.url;a.target="_blank";a.rel="noopener";a.textContent=item.title;const small=document.createElement("small");small.textContent=new Date(item.published_at).toLocaleDateString("id-ID")+" · "+(item.news_site||"Spaceflight News");el.append(a,small);box.append(el)});if(!d.results.length)throw new Error()}catch(e){box.innerHTML='<div class="news-item"><b>Berita belum dapat dimuat</b><small>Periksa koneksi internet atau coba lagi nanti. Fitur berita menggunakan layanan Spaceflight News API.</small></div>'}}
loadNews();

// Local member directory. It is device/browser-specific, not shared across visitors.
const STORAGE_KEY="asc_v2_members";
function getMembers(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)||"[]")}catch{return []}}
function saveMembers(list){localStorage.setItem(STORAGE_KEY,JSON.stringify(list))}
function renderMembers(){const list=getMembers();$("#memberCount").textContent=list.length;const box=$("#memberList");box.innerHTML="";if(!list.length){box.innerHTML='<p class="empty">Belum ada anggota tersimpan di perangkat ini. Isi formulir untuk membuat entri pertama.</p>';return}list.slice().reverse().forEach(m=>{const row=document.createElement("div");row.className="member-row";const info=document.createElement("div");const name=document.createElement("b");name.textContent=m.name;const meta=document.createElement("small");meta.textContent=`${m.className} · Bergabung ${m.date}`;info.append(name,meta);const del=document.createElement("button");del.textContent="Hapus";del.addEventListener("click",()=>{if(confirm("Hapus data anggota ini dari browser?")){saveMembers(getMembers().filter(x=>x.id!==m.id));renderMembers()}});row.append(info,del);box.append(row)})}
renderMembers();
$("#exportMembers").addEventListener("click",()=>{const list=getMembers();if(!list.length){alert("Belum ada data anggota untuk diekspor.");return}const rows=[["Nama","Umur","Kelas/Pekerjaan","Email","Hobi","Alasan","Tanggal"],...list.map(m=>[m.name,m.age,m.className,m.email,m.hobby,m.reason,m.date])];const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"}));a.download="ASC-member-directory.csv";a.click();URL.revokeObjectURL(a.href)});

// Membership card generation and group handoff.
let activeMember=null;const modal=$("#cardModal");
$("#joinForm").addEventListener("submit",e=>{e.preventDefault();const d=Object.fromEntries(new FormData(e.currentTarget).entries());const id="ASC-"+new Date().getFullYear()+"-"+String(Date.now()).slice(-6);activeMember={...d,id,date:new Date().toLocaleDateString("id-ID")};const members=getMembers();members.push({...activeMember,className:d.class});saveMembers(members);renderMembers();$("#cardName").textContent=d.name.trim().toUpperCase();$("#cardAge").textContent=d.age;$("#cardYear").textContent=new Date().getFullYear();$("#cardId").textContent=id;modal.classList.add("show");modal.setAttribute("aria-hidden","false")});
function closeModal(){modal.classList.remove("show");modal.setAttribute("aria-hidden","true")}
$("#closeModal").addEventListener("click",closeModal);modal.addEventListener("click",e=>{if(e.target===modal)closeModal()});
$("#downloadCard").addEventListener("click",()=>{if(!activeMember)return;const c=document.createElement("canvas");c.width=1200;c.height=750;const x=c.getContext("2d");const g=x.createLinearGradient(0,0,1200,750);g.addColorStop(0,"#080e25");g.addColorStop(.55,"#252d68");g.addColorStop(1,"#111735");x.fillStyle=g;x.fillRect(0,0,1200,750);for(let i=0;i<180;i++){x.fillStyle=i%4===0?"#9beaff":"#fff";x.globalAlpha=.3+(i%4)*.15;x.beginPath();x.arc((i*197)%1200,(i*317)%750,i%9===0?3:1.5,0,Math.PI*2);x.fill()}x.globalAlpha=1;x.strokeStyle="#7185e8";x.lineWidth=3;x.strokeRect(28,28,1144,694);x.fillStyle="#aab5ff";x.font="bold 48px Arial";x.fillText("✦ ASC",75,115);x.fillStyle="#d3dcff";x.font="24px Arial";x.fillText("ASTRONOMY SPACE COMMUNITY",78,158);x.save();x.translate(965,380);[115,175,235].forEach(r=>{x.beginPath();x.ellipse(0,0,r,r*.72,-.35,0,Math.PI*2);x.strokeStyle="#aab8ff88";x.stroke()});const sun=x.createRadialGradient(-15,-15,5,0,0,70);sun.addColorStop(0,"#fff5bd");sun.addColorStop(.5,"#ffbd65");sun.addColorStop(1,"#e96b45");x.fillStyle=sun;x.beginPath();x.arc(0,0,65,0,Math.PI*2);x.fill();x.restore();x.fillStyle="#8f9eff";x.font="bold 26px Arial";x.fillText("COMMUNITY MEMBER",78,330);x.fillStyle="#fff";let n=activeMember.name.toUpperCase();x.font="bold 58px Arial";while(x.measureText(n).width>760){x.font="bold 46px Arial"}x.fillText(n,78,415);x.fillStyle="#b6c2eb";x.font="23px Arial";x.fillText("MEMBER SINCE  "+new Date().getFullYear(),78,500);x.fillText("AGE  "+activeMember.age,78,545);x.fillStyle="#91a1e7";x.font="20px Arial";x.fillText(activeMember.id,78,650);x.fillStyle="#8290bd";x.font="17px Arial";x.fillText("KEEP LOOKING UP. THE UNIVERSE IS WAITING.",78,685);const a=document.createElement("a");a.download=`ASC-Member-${n.replace(/[^A-Z0-9]+/g,"-")}.png`;a.href=c.toDataURL("image/png");a.click()});
$("#groupLink").href=GROUP_LINK;
