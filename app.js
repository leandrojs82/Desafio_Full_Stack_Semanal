(()=>{
const root=document.getElementById('leandro-site')
let projects=[]
let account={user:null,csrf:null,oauthConfigured:false}, publication={pinned:9},adminData=null,journalEntries=[]
let lang=(location.hash.slice(1)||'/').startsWith('/en')?'en':'pt',route='home',selected=9,pinned=9,sessions=[{id:1,assunto:'Java',minutos:30},{id:2,assunto:'SQL',minutos:45}],api=false,statuses={},categories={},levels={}
const E=()=>lang==='en',t=(pt,en)=>E()?en:pt
const q=s=>root.querySelector(s),all=s=>Array.from(root.querySelectorAll(s)),pad=n=>String(n).padStart(2,'0')
const title=p=>E()?(p.en||p.title):p.title,desc=p=>E()?(p.descEn||p.desc):p.desc
const tracks=()=>[t('Full Stack','Full Stack'),t('Java e Back-end','Java & Back-end'),t('Dados','Data')]
const colors=['#60aaff','#ffb14f','#4bd4aa']
const gh='https://github.com/leandrojs82/Desafio_Full_Stack_Semanal'
const logo='<svg viewBox="0 0 36 34" fill="currentColor" aria-hidden="true"><path d="M0 9 18 0l18 9-18 9zM0 17l5-2.5 13 6.4 13-6.4 5 2.5-18 9zM0 25l5-2.5 13 6.4 13-6.4 5 2.5-18 9z"/></svg>'
function btn(text,cls='secondary',attrs=''){return '<button class="'+cls+' cursor-interaction" '+attrs+'>'+text+'</button>'}
function medalHTML(id,controls=true){return '<div class="medalHost"><button class="medal" aria-label="'+t('Arraste ou use as setas para girar','Drag or use arrow keys to rotate')+'"><canvas width="640" height="640" data-id="'+id+'"></canvas></button>'+(controls?'<div class="medalControls"><span>'+t('Arraste para girar','Drag to rotate')+'</span><button data-flip aria-label="'+t('Virar medalha','Flip medal')+'">↻</button><button data-play aria-label="'+t('Alternar giro automático','Toggle automatic rotation')+'">Ⅱ</button></div>':'')+'</div>'}
function nav(){return '<div class="shell"><header>'+btn(logo+'Leandro Silva','brand','data-home')+'<nav>'+btn(t('Jornada','Journey'),'menuLink','data-scroll="journey"')+btn(t('Projetos','Projects'),'menuLink','data-scroll="projects"')+btn(t('Contato','Contact'),'menuLink','data-scroll="contact"')+btn(E()?'PT':'EN','lang','data-lang')+'</nav></header></div>'}
function footer(){return '<footer><b>Leandro Silva / Full Stack Semanal</b><span><a href="https://github.com/leandrojs82" target="_blank" rel="noopener">GitHub ↗</a> &nbsp; <a href="https://www.linkedin.com/in/leandro-silva82/" target="_blank" rel="noopener">LinkedIn ↗</a></span>'+btn(t('Administração','Administration'),'','data-admin')+'</footer>'}
function contacts(){return '<div class="contacts"><a href="https://github.com/leandrojs82" target="_blank" rel="noopener">GitHub ↗</a><a href="https://www.linkedin.com/in/leandro-silva82/" target="_blank" rel="noopener">LinkedIn ↗</a><a href="mailto:leandrojs1982@gmail.com">leandrojs1982@gmail.com ↗</a></div>'}
function demo(){return '<div class="preview"><div class="topline"><b>'+t('Sessões de estudo','Study sessions')+'</b><span>'+t('Simulação','Simulation')+'</span></div><div class="switches">'+btn(t('Painel','Dashboard'),'','data-demo="panel" aria-pressed="'+!api+'"')+btn('API','','data-demo="api" aria-pressed="'+api+'"')+'</div><div data-panel></div><p class="notice">'+t('Interface criada para o portfólio. Dados fictícios nesta prévia. A API original é Java com PostgreSQL.','Interface created for the portfolio. This preview uses sample data. The original API uses Java and PostgreSQL.')+'</p></div>'}
function home(){
 const p=projects.find(x=>x.id===pinned)||projects[0]
 if(!p)return nav()+'<section><h1>'+t('Portfólio em atualização','Portfolio being updated')+'</h1></section>'+footer()
 return nav()+
 '<main><section class="hero"><div class="split"><div class="copy"><p class="identity">Leandro Silva · '+t('Java e Dados','Java & Data')+'</p><h1>Desafio<br>Full Stack<br>Semanal</h1><p>'+t('Transformo aprendizado em projetos reais. Da interface aos dados, compartilho minha evolução a cada desafio.','I turn learning into real projects. From interfaces to data, I share my progress with every challenge.')+'</p>'+btn(t('Explorar projeto em destaque','Explore featured project')+' ↗','cta','data-case="'+p.id+'"')+'</div>'+medalHTML(p.id)+'</div><div class="heroFoot"><span><b>'+pad(p.id)+'</b> / '+title(p)+'</span><span>'+t('Fixado por Leandro','Pinned by Leandro')+'</span></div></section>'+
 '<section id="study"><div class="split"><div class="copy"><span class="eyebrow">'+t('Desafio 09 / Java e Back-end','Challenge 09 / Java & Back-end')+'</span><h2>'+t('Estudar.<br>Registrar.<br>Evoluir.','Study.<br>Track.<br>Grow.')+'</h2><p>'+t('Uma API para registrar o assunto e os minutos de cada sessão. O resumo transforma os registros em uma visão do tempo estudado.','An API to track the subject and minutes of every study session. Its summary turns records into a view of study time.')+'</p>'+btn(t('Conhecer o projeto','Explore the project')+' ↗','cta','data-case="9"')+'<div class="trail"><span>Java 21</span><span>Spring Boot</span><span>PostgreSQL</span></div></div>'+demo()+'</div></section>'+
 '<section class="journey center" id="journey"><span class="eyebrow">'+t('Meu processo','My process')+'</span><h2>'+t('Do primeiro clique<br>ao projeto publicado.','From the first click<br>to a published project.')+'</h2><div class="steps"></div><div class="journeyText" aria-live="polite"></div>'+btn(t('Ver passe do desafio','See challenge pass')+' ↗','cta','data-scroll="pass"')+'</section>'+
 '<section class="passSection" id="pass"><div class="split"><div class="copy"><span class="eyebrow">'+t('Coleção / Titânio negro e âmbar','Collection / Black titanium & amber')+'</span><h2>'+t('Cada entrega,<br>uma conquista.','Every delivery,<br>an achievement.')+'</h2><p>'+t('O passe registra a identidade do desafio. No verso, os objetivos que guiaram o desenvolvimento do Registro de Sessões de Estudo.','Each pass captures a challenge’s identity. On the back are the goals behind the Study Session Tracker.')+'</p>'+btn(t('Explorar todos os projetos','Explore all projects')+' ↗','cta','data-scroll="projects"')+'</div><div class="passArt"><button class="ticket cursor-interaction" aria-label="'+t('Virar passe','Flip pass')+'"><span class="ticketHead"><b>Full Stack Semanal</b><span>Nº 09</span></span><span class="ticketFace"><canvas width="640" height="640"></canvas><b>'+t('Registro de Sessões de Estudo','Study Session Tracker')+'</b></span><span class="ticketBack" hidden><b>'+t('Objetivos da missão','Mission goals')+'</b><span>01 / '+t('Cadastrar sessões','Register sessions')+'</span><span>02 / '+t('Validar e persistir dados','Validate and persist data')+'</span><span>03 / '+t('Somar os minutos estudados','Summarize study minutes')+'</span></span><span class="stub"><span class="barcode"></span><span>LS / 009</span></span></button>'+btn(t('Virar passe','Flip pass')+' ↻','tip','data-ticket')+'</div></div></section>'+
 '<section id="projects"><span class="eyebrow">'+t('Portfólio / '+projects.length+' desafios documentados','Portfolio / '+projects.length+' documented challenges')+'</span><h2>'+t('Construindo, semana<br>após semana.','Building,<br>week after week.')+'</h2><p style="margin-top:22px">'+t('Três trilhas, um repositório. Selecione uma tecnologia para descobrir onde a coloquei em prática.','Three tracks, one repository. Choose a technology to see where I used it.')+'</p><div class="techs"></div><div class="filters"><label>'+t('Área','Track')+'<select data-filter="area"><option value="">'+t('Todas as áreas','All tracks')+'</option>'+tracks().map((n,i)=>'<option value="'+i+'">'+n+'</option>').join('')+'</select></label><label>'+t('Dificuldade','Difficulty')+'<select data-filter="level"><option value="">'+t('Todos os níveis','All levels')+'</option><option value="unknown">'+t('A classificar','Unclassified')+'</option><option value="initial">'+t('Inicial','Beginner')+'</option><option value="intermediate">'+t('Intermediário','Intermediate')+'</option><option value="advanced">'+t('Avançado','Advanced')+'</option></select></label><label>'+t('Desafio','Challenge')+'<select data-filter="id"><option value="">'+t('Todos','All')+'</option>'+projects.map(p=>'<option value="'+p.id+'">'+pad(p.id)+'</option>').join('')+'</select></label></div><div class="total" aria-live="polite"></div><div class="gallery"></div></section>'+
 '<section class="contact" id="contact"><div class="split"><div class="copy"><span class="eyebrow">Leandro Silva</span><h2>'+t('Vamos criar<br>algo juntos?','Let’s build<br>something together.')+'</h2><p class="bio">'+t('Sou Leandro Silva, desenvolvedor Full Stack com foco em Java e Dados. Transformo aprendizado em projetos reais, explorando novas tecnologias e compartilhando minha evolução a cada desafio semanal.','I’m Leandro Silva, a Full Stack developer focused on Java and Data. I turn learning into real projects, explore new technologies and share my progress through weekly challenges.')+'</p><p class="bio">'+t('Trabalho com sistemas empresariais, configurações, melhoria de processos e programação. Estou em transição para desenvolvimento, conectando essa experiência aos projetos que construo.','I work with enterprise systems, configuration, process improvement and programming. I’m transitioning into development, connecting that experience to the projects I build.')+'</p><a class="cta" href="mailto:leandrojs1982@gmail.com">'+t('Entrar em contato','Get in touch')+' ↗</a>'+contacts()+'</div><button class="envBtn cursor-interaction" aria-pressed="false" aria-label="'+t('Abrir envelope','Open envelope')+'"><span class="envelope"><span class="flap"></span><span class="paper"><b>Leandro Silva</b><span>leandrojs1982@gmail.com</span></span><span class="fold"></span><canvas width="640" height="640"></canvas></span><span class="tip">'+t('Abrir envelope','Open envelope')+' ↗</span></button></div></section></main>'+footer()
}

const N=900,L=N*N,R=N/2,pi=Math.PI,T=2*pi,{sin,cos,sqrt,abs,min,max,atan2,round,floor}=Math
let track=1,projectId=9
function surface(kind,back){
 const mask=document.createElement('canvas');mask.width=mask.height=N
 const c=mask.getContext('2d',{willReadFrequently:true});c.translate(R,R);c.scale(.9,.9);c.fillStyle=c.strokeStyle='white'
 const path=(p,w=0)=>{c.beginPath();p.forEach(([x,y])=>c.lineTo(x,y));if(w){c.lineWidth=w;c.stroke()}else{c.closePath();c.fill()}}
 const arc=(s,r,step,side,size)=>[...s].forEach((ch,n)=>{c.save();c.rotate((n-(s.length-1)/2)*step*side);c.textAlign='center';c.textBaseline='middle';c.font='bold '+size+'px Arial';c.fillText(ch,0,-side*r);c.restore()})
 const ring=(r,w)=>{c.beginPath();c.arc(0,0,r,0,T);c.lineWidth=w;c.stroke()}
 arc('DESAFIO FULL STACK',395,.133,1,46)
 arc('SEMANAL',395,.178,-1,47)
 for(let sign of [-1,1]){
 c.save();c.scale(sign,1)
 path([[389,-28],[400,-5],[421,0],[400,6],[389,29],[380,6],[357,0],[380,-5]])
 for(let j=0;j<7;j++){
 c.save();c.rotate(.21+j*.103);c.translate(395,0)
 c.fillRect(-19,-4,38,8)
 c.restore()}
 c.restore()}
 for(let j=0;j<144;j++){c.rotate(T/144);c.fillRect(-3,443,6,j%6===0?23:15)}
 c.lineJoin='round'
 if(back){
 c.textAlign='center';c.font='bold 280px Arial';c.fillText(String(projectId).padStart(2,'0'),0,78);arc('DESAFIO',211,.20,1,36);arc('LEANDRO SILVA',210,.193,-1,30)
 }else{
 c.save();c.translate(0,-41)
 if(projectId===1){
 for(let [x,y] of [[-140,-140],[45,-140],[-140,45]]){c.fillRect(x,y,100,100);c.clearRect(x+25,y+25,50,50)}
 c.fillRect(45,45,40,40);c.fillRect(110,100,35,65);c.fillRect(35,125,45,35)
 }else if(projectId===3){
 ring(105,25);path([[-67,82],[-67,143],[67,143],[67,82]],24);path([[-43,177],[43,177]],24)
 }else if(projectId===5){
 c.font='bold 238px Arial';c.textAlign='center';c.fillText('?',0,94)
 }else if(projectId===6){
 path([[-136,-114],[-136,149],[136,149],[136,-114]],24)
 path([[-73,-112],[-73,-150],[73,-150],[73,-112]],23)
 path([[-78,13],[-24,67],[86,-44]],32)
 }else if(projectId===7){
 path([[-142,-151],[54,-151],[136,-69],[136,156],[-142,156]],22)
 path([[-88,42],[-34,94],[70,-18]],29)
 }else if(projectId===4){
 path([[-166,-104],[-84,-122],[0,-83],[84,-122],[166,-104],[166,123],[80,106],[0,143],[-80,106],[-166,123]],22)
 path([[0,-83],[0,143]],22)
 }else if(projectId===2){
 c.beginPath();c.arc(0,0,154,0,T*.74);c.lineWidth=31;c.stroke()
 path([[0,0],[0,-145]],28);path([[0,0],[145,0]],28);path([[0,0],[89,112]],28)
 }else{
 c.save()
 if(track===0){
 path([[-117,-109],[117,-109]],35);path([[0,-107],[0,123]],36);path([[-59,123],[59,123]],34)
 path([[-124,52],[-124,138],[-89,138]],24);path([[124,52],[124,138],[89,138]],24)
 }else if(track===1){
 c.save();c.translate(0,24);ring(140,31)
 path([[-47,-157],[-47,-193],[47,-193],[47,-157]],27)
 path([[102,-72],[147,-117]],26)
 c.lineCap='round';path([[0,-55],[0,25],[62,64]],29)
 c.restore()
 }else{
 for(let i=0;i<3;i++){c.beginPath();c.roundRect(-136+i*99,116-(105+i*73),71,105+i*73,11);c.fill()}
 path([[-167,152],[167,152]],19)
 }
 c.restore()
 }
 c.restore()
 c.textAlign='center';c.font='bold 66px Arial';c.fillText(String(projectId).padStart(2,'0'),0,221)
 }
 const alpha=c.getImageData(0,0,N,N).data,aux=document.createElement('canvas');aux.width=aux.height=N
 const g=aux.getContext('2d',{willReadFrequently:true})
 function blur(n){g.clearRect(0,0,N,N);g.filter='blur('+n+'px)';g.drawImage(mask,0,0);return g.getImageData(0,0,N,N).data}
 const small=blur(2.3),large=blur(8),height=new Float32Array(L),mat=new Uint8Array(L),grain=new Uint8Array(L),normal=new Uint16Array(L)
 const ridge=(a,w,h)=>max(0,min(1,(w-abs(a))/h))
 let seed=3284
 for(let y=0,j=0;y<N;y++)for(let x=0;x<N;x++,j++){
 const u=(x-R)/.9,v=(y-R)/.9,r=sqrt(u*u+v*v),t=atan2(v,u),b=j*4+3
 if(r>501)continue
 const hex=r*cos((t+T+pi/6)%(pi/3)-pi/6)
 const f=hex-282
 let h=8*ridge(r-483,17,8)+3*ridge(r-469,2,2)+3*ridge(r-434,5,4)+4*ridge(r-348,6,5)+7*ridge(f,10,7)
 if(kind===0)h+=.115*sin(r*1.78)
 if(kind===0&&f>10&&r<342)h+=.14*sin(130*t)
 if(kind===1&&f>10&&r<343)h+=1.6*sin(72*t)
 if(kind===1&&f<0)h+=.055*sin(r*1.32)
 if(kind===2&&f>9&&r<343)h+=1.9*Math.asin(sin(48*t))
 const mark=alpha[b]/255
 h+=(small[b]*.72+large[b]*.28)/255*(r<315?18:8)
 height[j]=h
 const center=f< -7,band=r>351&&r<430
 let m=center?1:band?2:0
 if(kind===1)m=center?1:2
 if(kind===1&&(abs(f)<6||abs(r-348)<4||abs(r-482)<5||abs(r-434)<3))m=3
 if(kind===2)m=center?1:band?0:abs(f)<6||r>464?0:1
 if(mark>.35)m=kind===2&&band?2:0
 mat[j]=m
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 let grainy=[43,13,19][kind]*(seed/4294967296-.5)
 let glint=kind===0?10*sin(v*1.3):0
 if(kind===2&&center){
 const row=floor((v+490)/62),col=floor((u+500)/70+row*.5)
 glint=28*sin(11*row+col*8)
 }
 grain[j]=max(0,min(255,(1-(1-mark)*large[b]/330)*(188+grainy+glint)))
 }
 for(let j=N;j<L-N;j++){
 const x=j%N-R,y=floor(j/N)-R,k=.00034
 let a=(height[j-1]-height[j+1])*.46+x*k,b=(height[j-N]-height[j+N])*.46+y*k
 if(kind===2&&mat[j]===1){
 const row=floor((y+441)/56),u=(x+450)/63+row*.5,col=floor(u),tri=(u-col)>((y+441)/56-row)?1:0
 a+=.24*sin(col*12+row*8+tri*4);b+=.26*cos(row*2+col*7+tri*3)
 }
 const m=119/sqrt(1+a*a+b*b)
 normal[j]=(128+round(b*m))*256+128+round(a*m)
 }
 return {mat,normal,grain}
}

const medalCache=new Map()
let disposers=[]
function makeMedal(canvas,tr=1,id=9,interactive=false,auto=false){
 let angle=-.3,tilt=-.1,drag=null,visible=false,stopped=false,last=0,playing=auto&&!matchMedia('(prefers-reduced-motion: reduce)').matches
 const k=1,ctx=canvas.getContext('2d'),opt={shine:100},pal=[.82,.90,1],gems=[[.055,.31,.96],[1,.419,.026],[.018,.71,.43]]
 const key=tr+'-'+id
 const faces=medalCache.get(key)||[]
 medalCache.set(key,faces)
 const lut=new Uint32Array(262144)
 function render(moving=false){
 track=tr;projectId=id
 const base=gems[track]
 const S=moving?420:640,C=S/2,r=S*.425,ca=cos(angle),sa=sin(angle),ct=cos(tilt),st=sin(tilt),nz=ca*ct,back=nz<0?1:0,sg=back?-1:1
 const nx=sa,ny=-ca*st,proj=sqrt(nx*nx+ny*ny)||.000001,n=abs(nz),ux=nx/proj,uy=ny/proj,th=.106
 if(!faces[back])faces[back]=surface(k,back)
 let {mat,normal,grain}=faces[back]
 const shine=opt.shine/100
 function pack(a,b,c){return (min(255,a)|min(255,b)<<8|min(255,c)<<16|0xff000000)>>>0}
 for(let j=0;j<65536;j++){
 let a=((j&255)-128)/119*sg,b=((j>>8)-128)/119,d=sg*sqrt(max(0,1-a*a-b*b))
 let x=a*ca+d*sa,y=b*ct+(a*sa-d*ca)*st,z=b*st+(d*ca-a*sa)*ct
 const l=x*.64+y*.77,across=x*.77-y*.64
 const soft=max(0,.58-.5*l+.13*across),p=1/(1+85*(l+.37)**2),q=1/(1+350*(across-.33)**2),strip=1/(1+230*(l-.47)**2)
 const spec=shine*(.84*p+.93*q+.96*strip)
 const bright=((k===0?.31:.17)+.69*soft+spec*(k===0?.54:1.14))*(.44+.56*abs(z))
 const white=max(0,bright-1)*170,br=bright*242
 lut[j]=pack(br*pal[0]+white,br*pal[1]+white,br*pal[2]+white)
 let gloss=spec*[14,38,50][k],e=(.14+soft*.68+spec*.21)*[201,156,240][k]
 lut[j+65536]=pack(base[0]*e+gloss,base[1]*e+gloss,base[2]*e+gloss)
 const dark=bright*(k===1?57:36)+spec**2*13
 lut[j+131072]=pack(dark*.79,dark*.91,dark*1.14)
 lut[j+196608]=pack(base[0]*br*1.4+white,base[1]*br*1.4+white,base[2]*br*1.4+white)
 }
 if(canvas.width!==S)canvas.width=canvas.height=S
 const img=ctx.createImageData(S,S),pixels=new Uint32Array(img.data.buffer)
 for(let Y=0;Y<S;Y++){
 let y=(Y-C)/r
 for(let X=0;X<S;X++){
 const x=(X-C)/r,u=x*ux+y*uy,v=y*ux-x*uy
 if(abs(v)>1)continue
 let b=sqrt(1-v*v),w=u-sg*th*proj
 if(abs(w)<=n*b&&n>.00001){
 const z=(sg*th-nx*x-ny*y)/nz
 const ax=sg*(ca*x+sa*(st*y-ct*z)),ay=ct*y+st*z
 const j=floor((ay+1)*R)*N+floor((ax+1)*R)
 let color=lut[normal[j]+mat[j]*65536],s=grain[j]/188
 pixels[Y*S+X]=pack((color&255)*s,((color>>8)&255)*s,((color>>16)&255)*s)
 }else if(abs(u+sg*n*b)<th*proj){
 const h=(u+sg*n*b)/proj,edge=abs(h)/th
 const groove=cos(199*Math.asin(v)),light=.47+.45*cos(v*5+1)+.49/(1+80*(v-.55)**2)
 let val=(k===1?88:245)*(.32+light)*(edge>.78?1.05:(.62+.31*groove))*(abs(edge-.75)<.06?.38:1)
 pixels[Y*S+X]=pack(val*pal[0],val*pal[1],val*pal[2])
 }
 }}
 ctx.putImageData(img,0,0);0
 }

 render()
 if(!interactive)return
 const btn=canvas.parentElement
 btn.onpointerdown=e=>{drag=[e.clientX,e.clientY,angle,tilt];btn.setPointerCapture(e.pointerId)}
 btn.onpointermove=e=>{if(!drag)return;angle=drag[2]+(e.clientX-drag[0])*5/btn.clientWidth;tilt=max(-.8,min(.8,drag[3]-(e.clientY-drag[1])*.008));render(true)}
 btn.onlostpointercapture=()=>{drag=null;render()}
 btn.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();angle+=e.key==='ArrowLeft'?-.2:.2;render()}}
 const host=btn.parentElement,flip=host.querySelector('[data-flip]'),play=host.querySelector('[data-play]')
 function flipIt(){angle+=pi;render()}
 if(flip)flip.onclick=flipIt
 if(play){play.onclick=()=>{playing=!playing;play.textContent=playing?'Ⅱ':'▷'};play.textContent=playing?'Ⅱ':'▷'}
 btn.onclick=e=>{if(e.detail===0)flipIt()}
 const obs=new IntersectionObserver(([a])=>visible=a.isIntersecting)
 obs.observe(canvas)
 function tick(t){
 if(stopped)return
 requestAnimationFrame(tick)
 if(playing&&visible&&!drag&&t-last>60){angle+=(last?min(t-last,85):0)*.001*(.22+1.45*sin(angle)**2);last=t;render(true)}
 else if(!visible||!playing||drag)last=t
 }
 requestAnimationFrame(tick)
 disposers.push(()=>{stopped=true;obs.disconnect()})
}

function statusName(s){return s==='done'?t('Concluído','Complete'):s==='dev'?t('Em desenvolvimento','In development'):t('Em revisão','In review')}
function renderDemo(){
 const panel=q('[data-panel]')
 if(!panel)return
 const count=sessions.length,total=sessions.reduce((n,s)=>n+s.minutos,0)
 panel.innerHTML='<div class="metrics" aria-live="polite"><div><small>'+t('Sessões','Sessions')+'</small><strong>'+count+'</strong></div><div><small>'+t('Minutos estudados','Study minutes')+'</small><strong>'+total+'</strong></div></div>'+
 (api?'<label style="margin-top:17px">'+t('Consultar operação','Inspect operation')+'<select data-endpoint><option value="list">GET /sessoes</option><option value="summary">GET /sessoes/resumo</option><option value="post">POST /sessoes</option></select></label><pre data-json></pre>':'<div>'+sessions.map(s=>'<div class="session"><span>'+escapeHTML(s.assunto)+'</span><b>'+s.minutos+' min</b></div>').join('')+'</div>')+
 '<form><label>'+t('Assunto','Subject')+'<input name="subject" maxlength="100" value="Spring Boot" required></label><label class="minute">'+t('Minutos','Minutes')+'<input name="minutes" type="number" min="1" max="480" step="1" value="45" required></label><button class="cta" type="submit">'+t('Registrar sessão','Register session')+' +</button></form><div class="message" role="status"></div>'
 function json(){
 const v=q('[data-endpoint]')?.value
 if(v)q('[data-json]').textContent=v==='summary'?JSON.stringify({quantidadeSessoes:count,totalMinutos:total},null,2):v==='post'?'201 Created\n'+JSON.stringify(sessions.at(-1),null,2):'200 OK\n'+JSON.stringify(sessions,null,2)
 }
 if(api){q('[data-endpoint]').onchange=json;json()}
 panel.querySelector('form').onsubmit=e=>{
 e.preventDefault()
 const f=e.currentTarget,subject=f.elements.subject.value.replace(/^[\x00-\x20]+|[\x00-\x20]+$/g,''),minutes=Number(f.elements.minutes.value)
 if(!subject||subject.length>80||!Number.isInteger(minutes)||minutes<1||minutes>480){panel.querySelector('.message').textContent=t('Assunto de 1 a 80 caracteres e duração inteira de 1 a 480 minutos.','Use a 1–80 character subject and an integer duration of 1–480 minutes.');return}
 sessions.push({id:sessions.length+1,assunto:subject,minutos:minutes});renderDemo()
 }
 all('[data-demo]').forEach(b=>{b.setAttribute('aria-pressed',(b.dataset.demo==='api')===api);b.onclick=()=>{api=b.dataset.demo==='api';renderDemo()}})
}
function escapeHTML(s){return s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
let tech='',filter={area:'',level:'',id:''}
function gallery(){
 const grid=q('.gallery')
 if(!grid)return
 const list=projects.filter(p=>(filter.area===''||(categories[p.id]??p.track)===+filter.area)&&(!filter.id||p.id===+filter.id)&&(!filter.level||(p.level||'unknown')===filter.level)&&(!tech||p.tech.includes(tech))).sort((a,b)=>b.id-a.id)
 q('.total').textContent=list.length+' '+t('projetos / mais recentes primeiro','projects / newest first')
 grid.innerHTML=list.map(p=>'<button class="project cursor-interaction" data-case="'+p.id+'" style="--stone:'+colors[categories[p.id]??p.track]+'"><div class="projectArt"><span>'+tracks()[categories[p.id]??p.track]+' / '+pad(p.id)+'</span><canvas width="640" height="640"></canvas></div><h3>'+title(p)+'</h3><small>'+p.tech+'</small><em>'+statusName(p.status)+'</em></button>').join('')
 for(const b of grid.querySelectorAll('[data-case]')){
 const p=projects.find(x=>x.id===+b.dataset.case)
 b.dataset.status=p.status
 makeMedal(b.querySelector('canvas'),p.track,p.id)
 b.onclick=()=>go('case',p.id)
 }
 if(!list.length)grid.innerHTML='<p>'+t('Nenhum projeto corresponde aos filtros.','No projects match these filters.')+'</p>'
 all('[data-tech]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tech===tech))
}
function scrollToSection(id){if(route!=='home'){go('home');requestAnimationFrame(()=>q('#'+id)?.scrollIntoView({block:'start'}))}else q('#'+id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'})}
function drawPublic(){
 disposers.forEach(f=>f());disposers=[]
 root.lang=E()?'en':'pt-BR'
 root.innerHTML=route==='home'?home():casePage()
 all('[data-home]').forEach(b=>b.onclick=()=>go('home'))
 all('[data-admin]').forEach(b=>b.onclick=()=>{location.href='https://leandro-fullstack-semanal.diligentsunflower1.chatgpt.site/admin'})
 all('[data-scroll]').forEach(b=>b.onclick=()=>scrollToSection(b.dataset.scroll))
 all('[data-case]').forEach(b=>b.onclick=()=>go('case',+b.dataset.case))
 all('[data-lang]').forEach(b=>b.onclick=()=>{lang=E()?'pt':'en';navigate(route,selected,true)})
 q('[data-back]')?.addEventListener('click',()=>{go('home');q('#projects').scrollIntoView({block:'start'})})
 for(const c of all('.medalHost canvas')){
 const p=projects.find(p=>p.id===+c.dataset.id)
 makeMedal(c,p.track,p.id,true,true)
 }
 renderDemo()
 if(route==='home'){
 makeMedal(q('.ticket canvas'),1,9);makeMedal(q('.envelope canvas'),1,9)
 let back=false
 function flip(){back=!back;q('.ticketFace').hidden=back;q('.ticketBack').hidden=!back;q('[data-ticket]').textContent=t(back?'Ver frente':'Virar passe',back?'See front':'Flip pass')+' ↻'}
 q('.ticket').onclick=q('[data-ticket]').onclick=flip
 q('.envBtn').onclick=e=>{
 const b=e.currentTarget,open=b.getAttribute('aria-pressed')==='false'
 b.setAttribute('aria-pressed',open);b.setAttribute('aria-label',t(open?'Fechar envelope':'Abrir envelope',open?'Close envelope':'Open envelope'));b.querySelector('.tip').textContent=t(open?'Fechar envelope':'Abrir envelope',open?'Close envelope':'Open envelope')+' ↗'
 }
 const steps=[
 [t('Definir a missão','Define the mission'),t('Parto de um problema pequeno. No Desafio 09, a pergunta foi como registrar e resumir o tempo de estudo.','I start with a small problem. For Challenge 09, I explored how to track and summarize study time.')],
 [t('Construir e testar','Build and test'),t('Implemento por etapas, valido entradas e confiro os resultados. Na API de estudos, os testes HTTP foram feitos no PowerShell.','I implement step by step, validate input and check results. The study API was tested through HTTP requests in PowerShell.')],
 [t('Documentar e evoluir','Document and improve'),t('Registro os aprendizados e os próximos passos. A frequência é semanal, com tempo para concluir cada desafio conforme a rotina.','I document lessons and next steps. Challenges arrive weekly, while completion follows the time available.')]
 ]
 q('.steps').innerHTML=steps.map(([label],i)=>'<button aria-pressed="'+(i===0)+'"><i>0'+(i+1)+'</i>'+label+'</button>').join('')
 function step(i){q('.journeyText').innerHTML='<p>'+steps[i][1]+'</p>';all('.steps button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))}
 all('.steps button').forEach((b,i)=>b.onclick=()=>step(i));step(0)
 q('.techs').innerHTML=['', 'Java','Spring Boot','PostgreSQL','Python','JavaScript','SQL','pandas'].map(v=>'<button class="pill cursor-interaction" data-tech="'+v+'">'+(v||t('Todas as tecnologias','All technologies'))+'</button>').join('')
 all('[data-tech]').forEach(b=>b.onclick=()=>{tech=b.dataset.tech;gallery()})
 all('[data-filter]').forEach(b=>{b.value=filter[b.dataset.filter];b.onchange=()=>{filter[b.dataset.filter]=b.value;gallery()}})
 gallery()
 }
 if(route==='case'){
 const p=projects.find(x=>x.id===selected)
 const entries=[desc(p),p.facts[E()?1:0].join('. '),t('Consulte os resultados e verificações no README. O status final de publicação será revisado no painel.','See results and verification in the README. Final publication status will be reviewed in the dashboard.')]
 const show=i=>{q('[data-milestone-text]').textContent=entries[i];all('[data-milestone]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.milestone===i))}
 all('[data-milestone]').forEach(b=>b.onclick=()=>show(+b.dataset.milestone));show(1)
 }

}

function safe(value){
 if(typeof value==='string')return escapeHTML(value);
 if(Array.isArray(value))return value.map(safe);
 if(value&&typeof value==='object')return Object.fromEntries(Object.entries(value).map(([k,v])=>[k,safe(v)]));
 return value;
}
async function request(path,options={}){
 const headers={...(options.body?{'content-type':'application/json'}:{}),...(options.method&&options.method!=='GET'?{'x-csrf-token':account.csrf||''}:{}),...options.headers};
 const response=await fetch('https://leandro-fullstack-semanal.diligentsunflower1.chatgpt.site'+path,{credentials:'omit',...options,headers});
 const data=await response.json();
 if(!response.ok){
  if(response.status===401)account={...account,user:null,csrf:null};
  throw new Error(data.error||t('Não foi possível concluir a operação.','Unable to complete the operation.'));
 }
 return data;
}
function notify(text,error=false){
 let box=q('[data-feedback]');
 if(!box){box=document.createElement('div');box.dataset.feedback='';box.className='feedback';box.setAttribute('role',error?'alert':'status');root.prepend(box);}
 box.textContent=text;
}
async function perform(button,fn){
 if(button.disabled)return;
 button.disabled=true;button.setAttribute('aria-busy','true');
 try{await fn();}catch(e){notify(e.message,true);}finally{button.disabled=false;button.removeAttribute('aria-busy');}
}
function currentRoute(){
 const current=location.hash.slice(1)||'/'; lang=current.startsWith('/en')?'en':'pt';
 const match=current.match(/\/(?:projects|projetos)\/(\d+)/);
 route=match?'case':'home';
 if(match)selected=+match[1];
}
function routePath(next,id){
 const base=E()?'/en':'';
 return next==='admin'?base+'/admin':next==='case'?(E()?'/en/projects/':'/projetos/')+id:base||'/';
}
async function loadPublic(){
 publication=await request('/api/projects');
 projects=safe(publication.projects);
 pinned=publication.featuredId;
 categories={};levels={};statuses={};
 for(const p of projects){categories[p.id]=p.track;levels[p.id]=p.level;statuses[p.id]=p.status;}
}
async function navigate(next,id,replace=false){
 route=next;if(id)selected=id;
 const path=routePath(next,selected);
 if(location.hash.slice(1)!==path)history[replace?'replaceState':'pushState']({},'','#'+path);
 await draw();
 window.scrollTo({top:0,behavior:'instant'});
}
function go(next,id){return navigate(next,id);}
async function draw(){
 if(route==='admin'){await renderAdmin();return;}
 if(route==='case'&&!projects.some(p=>p.id===selected)){
  root.innerHTML=nav()+'<section><h1>'+t('Projeto não publicado','Project not published')+'</h1>'+btn(t('Voltar','Back'),'cta','data-home')+'</section>';
  q('[data-home]').onclick=()=>go('home');return;
 }
 if(route==='case'){
  try{journalEntries=(await request('/api/projects/'+selected)).journal;}catch(e){journalEntries=[];notify(e.message,true);}
 }
 drawPublic();
 document.documentElement.lang=E()?'en':'pt-BR';
 const p=projects.find(p=>p.id===selected);
 document.title=route==='case'?title(p).replaceAll('&amp;','&')+' | Leandro Silva':'Leandro Silva | Full Stack · Java & '+t('Dados','Data');
 if(route==='case'){
  const panel=q('[data-milestone-text]');
  if(panel)panel.nextElementSibling.textContent=t('Etapas do projeto. Datas confirmadas são apresentadas quando cadastradas por Leandro.','Project milestones. Confirmed dates appear when entered by Leandro.');
 }
}
window.addEventListener('popstate',()=>{currentRoute();draw();});
function casePage(){
 const p=projects.find(x=>x.id===selected);
 const list=(values)=>'<ul>'+values.map(v=>'<li>'+v+'</li>').join('')+'</ul>';
 const dates=[p.startedAt&&t('Início: ','Started: ')+p.startedAt,p.completedAt&&t('Conclusão: ','Completed: ')+p.completedAt].filter(Boolean).join(' / ');
 const journal=journalEntries.length?journalEntries.map(j=>'<div class="entry"><h3>'+escapeHTML(E()?j.en:j.title)+'</h3><small>'+escapeHTML(j.date||'')+'</small><p>'+escapeHTML(E()?j.textEn:j.text)+'</p><a target="_blank" rel="noopener" href="'+escapeHTML(j.url)+'">'+t('Ver alteração no GitHub','View GitHub change')+' ↗</a></div>').join(''):'<p>'+t('Novas entradas serão publicadas após revisão de Leandro.','New entries will be published after Leandro’s review.')+'</p>';
 return nav()+'<main class="detail">'+btn('← '+t('Voltar à galeria','Back to projects'),'secondary','data-back')+'<div class="split detailHead"><div class="copy"><span class="eyebrow">'+t('Desafio','Challenge')+' '+pad(p.id)+' / '+tracks()[p.track]+' / '+statusName(p.status)+'</span><h1>'+title(p)+'</h1><p style="margin:24px 0">'+desc(p)+'</p><a class="cta" href="'+p.url+'" target="_blank" rel="noopener">'+t('Código e documentação','Code & documentation')+' ↗</a><div class="trail">'+p.tech.split(/, | e /).map(v=>'<span>'+v+'</span>').join('')+'</div></div>'+medalHTML(p.id)+'</div>'+
 '<div class="entry"><span class="eyebrow">'+t('Evolução do projeto','Project evolution')+'</span><h3>'+t('Da proposta ao aprendizado','From brief to learning')+'</h3><div class="steps">'+[t('Proposta','Brief'),t('Implementação','Implementation'),t('Revisão','Review')].map((v,i)=>'<button aria-pressed="'+(i===1)+'" data-milestone="'+i+'"><i>0'+(i+1)+'</i>'+v+'</button>').join('')+'</div><p data-milestone-text style="margin:26px 0"></p><small>'+dates+'</small></div>'+
 '<div class="detailGrid"><div class="entry"><h3>'+t('Já implementado','Implemented')+'</h3>'+list(p.facts[E()?1:0])+'</div><div class="entry"><h3>'+t('Planejado','Planned')+'</h3>'+list(p.planned[E()?1:0])+'<small>'+t('Melhorias futuras são identificadas separadamente.','Future improvements are identified separately.')+'</small></div></div>'+
 (p.id===9?'<div class="split entry"><div class="copy"><h3>'+t('Experimente os dois lados','Explore both sides')+'</h3><p style="margin:20px 0">'+t('O painel demonstra a apresentação dos dados da API. A simulação roda no navegador, sem alterar o projeto Java.','The dashboard demonstrates how API data can be presented. The simulation runs in your browser without changing the Java project.')+'</p></div>'+demo()+'</div>':'')+
 '<div class="entry"><h3>'+t('Aprendizados','Lessons learned')+'</h3><p>'+p.lessons[E()?1:0]+'</p></div><div class="entry"><h3>'+t('Diário de desenvolvimento','Development journal')+'</h3>'+journal+'</div>'+contacts()+'</main>'+footer();
}
async function renderAdmin(){
 disposers.forEach(f=>f());disposers=[];
 root.lang=E()?'en':'pt-BR';
 account=await request('/api/me');
 root.innerHTML=nav()+'<main class="admin">'+btn('← '+t('Voltar ao portfólio','Back to portfolio'),'secondary','data-home')+'<h1>'+t('Seu próximo capítulo.','Your next chapter.')+'</h1><p>'+t('Revise os projetos e publique a evolução da sua jornada.','Review your projects and publish the next steps of your journey.')+'</p><div data-admin-body></div></main>'+footer();
 all('[data-home]').forEach(b=>b.onclick=()=>go('home'));
 all('[data-admin]').forEach(b=>b.onclick=()=>{});
 q('[data-lang]').onclick=()=>{lang=E()?'pt':'en';navigate('admin',null,true);};
 all('[data-scroll]').forEach(b=>b.onclick=()=>scrollToSection(b.dataset.scroll));
 const area=q('[data-admin-body]');
 if(!account.user){
  const error=new URLSearchParams(location.search).get('error');
  const errors={oauth_setup:t('Configure o aplicativo OAuth no servidor para ativar o login.','Configure the OAuth app on the server to enable sign-in.'),not_owner:t('Somente a conta leandrojs82 pode administrar este site.','Only leandrojs82 can administer this website.'),oauth_denied:t('A autorização foi cancelada ou expirou. Tente novamente.','Authorization was cancelled or expired. Try again.'),oauth_failed:t('Não foi possível validar o login. Tente novamente.','Unable to verify the sign-in. Try again.')};
  area.innerHTML='<div class="adminBox"><h3>leandrojs82</h3><p style="margin:17px 0">'+t('Acesso exclusivo à sua conta do GitHub.','Access restricted to your GitHub account.')+'</p>'+
   (account.oauthConfigured?'<a class="cta" href="/auth/github">'+t('Entrar com GitHub','Sign in with GitHub')+' ↗</a>':'<p class="message">'+t('O administrador precisa configurar GITHUB_CLIENT_ID e GITHUB_CLIENT_SECRET no servidor. As instruções estão no README do projeto.','The administrator needs to configure GITHUB_CLIENT_ID and GITHUB_CLIENT_SECRET on the server. See the project README for instructions.')+'</p>')+
   (error?'<p class="message" role="alert">'+(errors[error]||errors.oauth_failed)+'</p>':'')+'</div>';
  return;
 }
 adminData=await request('/api/admin/projects');
 if(!adminData.projects.some(r=>r.id===selected))selected=adminData.projects[0]?.id;
 if(!selected){area.innerHTML=btn(t('Sincronizar GitHub','Sync GitHub'),'cta','data-sync');q('[data-sync]').onclick=e=>perform(e.currentTarget,async()=>{await request('/api/admin/sync',{method:'POST'});await renderAdmin();});return;}
 const row=adminData.projects.find(r=>r.id===selected),p=row.draft||row.published;
 const esc=escapeHTML, option=(v,name,selectedValue)=>'<option value="'+esc(String(v))+'" '+(String(v)===String(selectedValue)?'selected':'')+'>'+esc(name)+'</option>';
 const field=(name,label,value,type='input')=>'<label>'+label+(type==='textarea'?'<textarea name="'+name+'" rows="4">'+esc(value||'')+'</textarea>':'<input name="'+name+'" value="'+esc(value||'')+'" '+(type==='date'?'type="date"':'')+'>')+'</label>';
 const byLine=(v)=>(v||[]).join('\n');
 area.innerHTML='<div class="adminBox"><div class="topline"><b>leandrojs82</b>'+btn(t('Sair','Sign out'),'secondary','data-logout')+'</div><div class="adminActions">'+btn(t('Sincronizar GitHub','Sync GitHub'),'cta','data-sync')+btn(t('Preparar diário','Prepare journal'),'secondary','data-journal')+'</div>'+
 '<p class="notice">'+(adminData.sync?.at?t('Última sincronização: ','Last sync: ')+esc(new Date(adminData.sync.at).toLocaleString(E()?'en-US':'pt-BR')):t('Sincronização ainda não realizada.','No synchronization yet.'))+(adminData.sync?.error?' / '+esc(adminData.sync.error):'')+'</p>'+
 '<label>'+t('Selecionar projeto','Select project')+'<select data-edit>'+adminData.projects.map(r=>option(r.id,pad(r.id)+' / '+(E()?((r.draft||r.published).en||(r.draft||r.published).title):(r.draft||r.published).title)+(r.draft?' • '+t('rascunho','draft'):''),selected)).join('')+'</select></label>'+
 '<div class="adminActions"><span>'+t(row.published?'Publicado':'Não publicado',row.published?'Published':'Unpublished')+'</span><span>'+t(row.draft?'Alterações para revisar':'Sem alterações pendentes',row.draft?'Changes to review':'No pending changes')+'</span></div>'+
 (row.source?.suggested?'<details class="entry"><summary>'+t('Sugestões do repositório','Repository suggestions')+'</summary><p class="notice">'+esc(row.source.suggested.title)+' / '+esc(row.source.suggested.desc||'')+'</p>'+btn(t('Usar descrição sugerida em português','Use suggested Portuguese description'),'secondary','data-use-source')+'</details>':'')+
 '<form data-editor><div class="adminRow">'+field('title','Título em português',p.title)+field('en','English title',p.en)+field('desc','Descrição em português',p.desc,'textarea')+field('descEn','English description',p.descEn,'textarea')+
 field('tech',t('Tecnologias','Technologies'),p.tech)+'<label>'+t('Trilha','Track')+'<select name="track">'+tracks().map((n,i)=>option(i,n,p.track)).join('')+'</select></label>'+
 '<label>'+t('Status','Status')+'<select name="status">'+['dev','review','done'].map(v=>option(v,statusName(v),p.status)).join('')+'</select></label><label>'+t('Dificuldade','Difficulty')+'<select name="level">'+[['unknown',t('A classificar','Unclassified')],['initial',t('Inicial','Beginner')],['intermediate',t('Intermediário','Intermediate')],['advanced',t('Avançado','Advanced')]].map(([v,n])=>option(v,n,p.level)).join('')+'</select></label>'+
 field('factsPt','Implementado · uma funcionalidade por linha',byLine(p.facts?.[0]),'textarea')+field('factsEn','Implemented · one feature per line',byLine(p.facts?.[1]),'textarea')+
 field('plannedPt','Planejado · uma melhoria por linha',byLine(p.planned?.[0]),'textarea')+field('plannedEn','Planned · one improvement per line',byLine(p.planned?.[1]),'textarea')+
 field('lessonsPt','Aprendizados em português',p.lessons?.[0],'textarea')+field('lessonsEn','Lessons in English',p.lessons?.[1],'textarea')+
 field('startedAt',t('Data de início confirmada','Confirmed start date'),p.startedAt,'date')+field('completedAt',t('Conclusão confirmada','Confirmed completion date'),p.completedAt,'date')+
 '</div><div class="adminActions"><button type="submit" class="cta">'+t('Salvar rascunho','Save draft')+'</button>'+
 (row.draft?btn(t('Aprovar e publicar rascunho','Approve and publish draft'),'secondary','type="button" data-publish'):'')+
 (row.published?btn(t('Retirar da publicação','Unpublish'),'secondary','type="button" data-unpublish'):'')+'</div></form>'+
 '<div class="entry"><label>'+t('Projeto em destaque','Featured project')+'<select data-feature>'+option('auto',t('Automático · último concluído','Automatic · latest completed'),adminData.pinned)+adminData.projects.filter(r=>r.published).map(r=>option(r.id,pad(r.id)+' / '+r.published.title,adminData.pinned)).join('')+'</select></label>'+btn(t('Salvar destaque','Save feature'),'secondary','data-feature-save')+'</div>'+
 '<div class="entry"><h3>'+t('Diário para revisão','Journal for review')+'</h3><div data-journals></div></div></div>';
 q('[data-edit]').onchange=e=>{selected=+e.target.value;renderAdmin().catch(e=>notify(e.message,true));};
 q('[data-logout]').onclick=e=>perform(e.currentTarget,async()=>{await request('/auth/logout',{method:'POST'});await renderAdmin();});
 q('[data-sync]').onclick=e=>perform(e.currentTarget,async()=>{const result=await request('/api/admin/sync',{method:'POST'});await renderAdmin();notify(result.changed+' '+t('rascunhos preparados para revisão.','drafts prepared for review.'));});
 q('[data-journal]').onclick=e=>perform(e.currentTarget,async()=>{await request('/api/admin/projects/'+selected+'/journal',{method:'POST'});await renderJournals();notify(t('Sugestões preparadas com alterações reais do GitHub.','Suggestions prepared from actual GitHub changes.'));});
 q('[data-use-source]')?.addEventListener('click',()=>{q('[name=desc]').value=row.source.suggested.desc;});
 q('[data-editor]').onsubmit=e=>{
  e.preventDefault();
  const form=e.currentTarget,fields=new FormData(form),v=k=>String(fields.get(k)||''),lines=k=>v(k).split('\n').map(s=>s.trim()).filter(Boolean);
  const input={...p,title:v('title'),en:v('en'),desc:v('desc'),descEn:v('descEn'),tech:v('tech'),track:+v('track'),status:v('status'),level:v('level'),facts:[lines('factsPt'),lines('factsEn')],planned:[lines('plannedPt'),lines('plannedEn')],lessons:[v('lessonsPt'),v('lessonsEn')],startedAt:v('startedAt'),completedAt:v('completedAt')};
  perform(form.querySelector('[type=submit]'),async()=>{await request('/api/admin/projects/'+selected,{method:'PATCH',body:JSON.stringify({project:input,revision:row.revision})});await renderAdmin();notify(t('Rascunho salvo. Revise e publique quando estiver pronto.','Draft saved. Review and publish when ready.'));});
 };
 q('[data-publish]')?.addEventListener('click',e=>perform(e.currentTarget,async()=>{await request('/api/admin/projects/'+selected+'/publish',{method:'POST',body:JSON.stringify({revision:row.revision})});await loadPublic();await renderAdmin();notify(t('Projeto publicado.','Project published.'));}));
 q('[data-unpublish]')?.addEventListener('click',e=>perform(e.currentTarget,async()=>{if(!confirm(t('Retirar este projeto da galeria pública?','Unpublish this project from the public gallery?')))return;await request('/api/admin/projects/'+selected+'/unpublish',{method:'POST',body:JSON.stringify({revision:row.revision})});await loadPublic();await renderAdmin();}));
 q('[data-feature-save]').onclick=e=>perform(e.currentTarget,async()=>{const val=q('[data-feature]').value;await request('/api/admin/settings',{method:'PATCH',body:JSON.stringify({pinned:val==='auto'?val:+val})});await loadPublic();notify(t('Destaque atualizado.','Featured project updated.'));});
 await renderJournals();
}
async function renderJournals(){
 const {entries}=await request('/api/admin/projects/'+selected+'/journal');
 const area=q('[data-journals]');if(!area)return;
 area.innerHTML=entries.length?entries.map(j=>'<form class="journalForm entry" data-jid="'+j.id+'"><small>'+escapeHTML(j.date||'')+' / '+t(j.published?'Publicado':'Rascunho',j.published?'Published':'Draft')+'</small><label>Título em português<input name="title" value="'+escapeHTML(j.title)+'" required></label><label>English title<input name="en" value="'+escapeHTML(j.en)+'" required></label><label>Texto em português<textarea name="text" rows="3" required>'+escapeHTML(j.text)+'</textarea></label><label>English text<textarea name="textEn" rows="3" required>'+escapeHTML(j.textEn)+'</textarea></label><button class="secondary" type="submit">'+t('Aprovar e publicar entrada','Approve and publish entry')+'</button></form>').join(''):'<p class="notice">'+t('Use “Preparar diário” para buscar as alterações do projeto no GitHub.','Use “Prepare journal” to fetch project changes from GitHub.')+'</p>';
 area.querySelectorAll('form').forEach(form=>form.onsubmit=e=>{
  e.preventDefault();const data=Object.fromEntries(new FormData(form));
  perform(form.querySelector('button'),async()=>{await request('/api/admin/projects/'+selected+'/journal/'+form.dataset.jid,{method:'PATCH',body:JSON.stringify(data)});await renderJournals();notify(t('Entrada publicada.','Entry published.'));});
 });
}
async function boot(){
 try{
  currentRoute();
  await loadPublic();
  await draw();
 }catch(e){
  root.innerHTML='<div class="loading"><h1>'+t('Vamos tentar de novo?','Let’s try again?')+'</h1><p>'+escapeHTML(e.message)+'</p>'+btn(t('Recarregar','Reload'),'cta','data-retry')+'</div>';
  q('[data-retry]').onclick=()=>location.reload();
 }
}
boot();
})();
