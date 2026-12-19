/* INSULIN Museum — offline-first WebGL foundation. No external JS dependencies. */
const canvas=document.getElementById('universe'),gl=canvas.getContext('webgl',{antialias:true,alpha:false});
if(!gl){document.body.innerHTML='<div style="padding:40px;color:white;font-family:Arial">WebGL is unavailable in this browser. Please enable hardware acceleration or use a current browser.</div>';throw Error('WebGL unavailable')}
const vs=`attribute vec3 p;attribute vec3 c;uniform mat4 mvp;varying vec3 v;void main(){gl_Position=mvp*vec4(p,1.);gl_PointSize=3.;v=c;}`;
const fs=`precision mediump float;varying vec3 v;void main(){gl_FragColor=vec4(v,1.);}`;
function shader(type,src){let s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(s);return s}
const prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vs));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fs));gl.linkProgram(prog);gl.useProgram(prog);
const loc={p:gl.getAttribLocation(prog,'p'),c:gl.getAttribLocation(prog,'c'),mvp:gl.getUniformLocation(prog,'mvp')};
let verts=[],cols=[],groups=[];
const palette={cyan:[.30,.86,.91],gold:[.88,.67,.38],violet:[.60,.48,.91],blue:[.22,.47,.67],white:[.58,.72,.79],pink:[.85,.39,.59]};
function tri(a,b,c,col){for(const v of [...a,...b,...c])verts.push(v);for(let i=0;i<3;i++)cols.push(...col)}
function quad(a,b,c,d,col){tri(a,b,c,col);tri(a,c,d,col)}
function sphere(cx,cy,cz,r,col,seg=10,rings=7){for(let y=0;y<rings;y++){let v0=Math.PI*y/rings,v1=Math.PI*(y+1)/rings;for(let x=0;x<seg;x++){let u0=2*Math.PI*x/seg,u1=2*Math.PI*(x+1)/seg;const pt=(v,u)=>[cx+r*Math.sin(v)*Math.cos(u),cy+r*Math.cos(v),cz+r*Math.sin(v)*Math.sin(u)];quad(pt(v0,u0),pt(v1,u0),pt(v1,u1),pt(v0,u1),col)}}}
function cylinder(a,b,r,col,n=8){let A=a,B=b,dx=B[0]-A[0],dy=B[1]-A[1],dz=B[2]-A[2],L=Math.hypot(dx,dy,dz)||1;let ux=dx/L,uy=dy/L,uz=dz/L;let q=Math.hypot(ux,uz)||1;let vx=uz/q,vy=0,vz=-ux/q,wx=uy*vz-uz*vy,wy=uz*vx-ux*vz,wz=ux*vy-uy*vx;for(let i=0;i<n;i++){let t=i*2*Math.PI/n,s=(i+1)*2*Math.PI/n;let p=(o,k)=>[A[0]+r*(vx*Math.cos(o)+wx*Math.sin(o)),A[1]+r*(vy*Math.cos(o)+wy*Math.sin(o)),A[2]+r*(vz*Math.cos(o)+wz*Math.sin(o))];quad(p(t),p(s),[...p(s)].map((v,j)=>v+[dx,dy,dz][j]),[...p(t)].map((v,j)=>v+[dx,dy,dz][j]),col)}}
function box(x,y,z,sx,sy,sz,col){let x0=x-sx/2,x1=x+sx/2,y0=y-sy/2,y1=y+sy/2,z0=z-sz/2,z1=z+sz/2;let P=[[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0],[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1]];[[0,1,2,3],[4,7,6,5],[0,4,5,1],[3,2,6,7],[1,5,6,2],[0,3,7,4]].forEach(f=>quad(P[f[0]],P[f[1]],P[f[2]],P[f[3]],col))}
function line(a,b,col,r=.018){cylinder(a,b,r,col,6)}
// Floating architectural rings, six radial portals and central molecule sculpture.
function build(){verts=[];cols=[];
 for(let ring=0;ring<4;ring++){let rad=2.4+ring*.48,y=-1.25+ring*.04;for(let i=0;i<96;i++){let t=i*Math.PI*2/96,u=(i+1)*Math.PI*2/96;line([rad*Math.cos(t),y,rad*Math.sin(t)],[rad*Math.cos(u),y,rad*Math.sin(u)],ring%2?palette.blue:palette.cyan,.012)}}
 // Atrium columns
 for(let i=0;i<12;i++){let a=i*Math.PI/6,x=Math.cos(a)*4,z=Math.sin(a)*4;cylinder([x,-1.35,z],[x,2.2,z],.065,i%2?palette.blue:palette.cyan,8);sphere(x,2.2,z,.12,palette.gold,8,6)}
 // six glowing gates
 for(let i=0;i<6;i++){let a=i*Math.PI/3-Math.PI/2,x=Math.cos(a)*5.8,z=Math.sin(a)*5.8;let col=[palette.cyan,palette.gold,palette.violet,palette.blue,palette.pink,palette.cyan][i];for(let k=0;k<2;k++){let r=1.0+k*.17;for(let j=0;j<64;j++){let t=j*Math.PI*2/64,u=(j+1)*Math.PI*2/64;line([x+r*Math.cos(t),.1+r*Math.sin(t),z],[x+r*Math.cos(u),.1+r*Math.sin(u),z],col,.025)}}box(x,-1.05,z,.9,.12,.35,col)}
 // Conceptual insulin sculpture: two distinct polypeptide paths linked at three cysteine bridges. Not atomic coordinates.
 const A=[],B=[];for(let i=0;i<21;i++){let t=i/20*Math.PI*2;A.push([Math.cos(t)*.8,Math.sin(t*2)*.62,Math.sin(t)*.62])}for(let i=0;i<30;i++){let t=i/29*Math.PI*2;B.push([Math.cos(t)*1.15,Math.sin(t*1.5)*.8,Math.sin(t)*.82])}
 for(let i=0;i<A.length;i++){sphere(...A[i],.065,palette.gold,7,5);if(i)line(A[i-1],A[i],palette.gold,.027)}for(let i=0;i<B.length;i++){sphere(...B[i],.06,palette.cyan,7,5);if(i)line(B[i-1],B[i],palette.cyan,.025)}
 [[A[5],B[6]],[A[6],B[18]],[A[19],B[19]]].forEach(([a,b])=>line(a,b,palette.violet,.04));
 sphere(0,0,0,.11,palette.white,10,7);
 // floor star field
 for(let i=0;i<150;i++){let a=i*2.399,r=6+(i%17)*.55,y=-2.2+(i%9)*.45;sphere(Math.cos(a)*r,y,Math.sin(a)*r,.018,i%4?palette.blue:palette.cyan,5,3)}
}

build();const vb=gl.createBuffer(),cb=gl.createBuffer();
function uploadGeometry(){
 gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(verts),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(loc.p);gl.vertexAttribPointer(loc.p,3,gl.FLOAT,false,0,0);
 gl.bindBuffer(gl.ARRAY_BUFFER,cb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(cols),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(loc.c);gl.vertexAttribPointer(loc.c,3,gl.FLOAT,false,0,0);
}
const pdb3I40Trace = {"A":[[-26.249,6.028,-11.313],[-24.07,3.023,-10.55],[-26.993,0.599,-10.563],[-28.001,1.627,-14.086],[-24.393,1.41,-15.266],[-23.214,-1.776,-13.549],[-26.307,-3.744,-12.52],[-28.901,-3.121,-15.236],[-26.064,-3.019,-17.765],[-22.562,-4.492,-17.924],[-20.088,-2.876,-15.534],[-16.554,-1.767,-16.349],[-13.378,-1.013,-14.426],[-13.559,2.521,-15.774],[-16.962,3.129,-14.222],[-16.236,1.38,-10.93],[-13.219,3.608,-10.365],[-15.48,6.657,-10.735],[-16.803,5.618,-7.327],[-13.51,5.251,-5.459],[-12.63,7.993,-2.976]],"B":[[-14.387,-9.892,-12.452],[-15.568,-6.367,-13.273],[-16.844,-6.904,-16.806],[-20.313,-8.287,-16.082],[-23.666,-7.471,-14.503],[-22.974,-6.66,-10.862],[-25.899,-6.104,-8.513],[-26.233,-5.745,-4.759],[-23.484,-7.444,-2.778],[-21.764,-8.403,-6.039],[-21.398,-4.713,-6.938],[-20.242,-3.69,-3.49],[-17.695,-6.515,-3.515],[-16.298,-5.308,-6.856],[-16.066,-1.724,-5.592],[-14.214,-2.982,-2.528],[-11.725,-4.998,-4.583],[-11.15,-2.27,-7.151],[-10.874,0.709,-4.803],[-8.606,-0.825,-2.167],[-7.474,1.534,0.591],[-9.04,4.498,-1.213],[-12.442,3.151,-0.243],[-15.558,4.055,-2.188],[-19.108,5.343,-2.088],[-22.087,3.184,-2.976],[-25.185,5.147,-3.909],[-27.893,2.887,-5.411],[-30.532,5.642,-5.483],[-28.366,8.568,-6.616]],"SG":{"A6":[-20.756,-0.602,-12.893],"A7":[-28.355,-4.584,-10.791],"A11":[-19.406,-2.114,-12.908],"A20":[-12.209,3.187,-6.829],"B7":[-27.554,-6.459,-10.788],"B19":[-13.231,1.932,-5.593]},"disulfides":[["A6","A11"],["A7","B7"],["A20","B19"]]};
function hallInstallation(i,feature='both'){
 const C=palette;
 if(i===0){
   // Beta-cell membrane, nucleus, secretory granules and a glucose-sensing channel.
   sphere(0,.25,0,1.35,[.12,.42,.56],20,14);
   sphere(0,.25,0,1.18,[.035,.12,.20],20,14);
   sphere(-.25,.28,.12,.48,C.violet,16,12);
   for(let k=0;k<18;k++){let a=k*2.399,r=.78+(k%3)*.12;sphere(Math.cos(a)*r,.25+Math.sin(k*1.7)*.58,Math.sin(a)*r,.095,k%3===0?C.gold:C.cyan,8,6)}
   cylinder([1.0,.25,0],[1.62,.25,0],.13,C.gold,10);
   for(let k=0;k<5;k++)sphere(1.78+k*.19,.25+Math.sin(k)*.12,0,.07,C.gold,8,5);
 }else if(i===1){
   // Precursor-processing pathway: connected stages and a cleaved connecting peptide.
   const stages=[[-2.1,.1,0],[-.25,.1,0],[1.65,.1,0]];
   stages.forEach((p,j)=>{sphere(...p,.48,[C.blue,C.violet,C.gold][j],14,10);for(let k=0;k<9;k++){let a=k*.698; sphere(p[0]+Math.cos(a)*.66,p[1]+Math.sin(a)*.66,p[2],.055,j===2?C.cyan:C.gold,7,5)}});
   line(stages[0],stages[1],C.cyan,.055);line(stages[1],stages[2],C.cyan,.055);
   for(let k=0;k<7;k++)sphere(-.25+(k-3)*.13,.92+Math.sin(k)*.08,.1,.055,C.pink,7,5);
 }else if(i===2){
   // Experimental C-alpha backbone trace from RCSB PDB 3I40; SG atoms locate the three deposited disulfide bridges.
   const point=p=>[(p[0]+20)*.22,p[1]*.22,(p[2]+9)*.22];
   const A=pdb3I40Trace.A.map(point),B=pdb3I40Trace.B.map(point);
   if(feature!=='B')for(let k=0;k<A.length;k++){sphere(...A[k],.075,C.gold,8,6);if(k)line(A[k-1],A[k],C.gold,.035)}
   if(feature!=='A')for(let k=0;k<B.length;k++){sphere(...B[k],.075,C.cyan,8,6);if(k)line(B[k-1],B[k],C.cyan,.035)}
   if(feature==='both'||feature==='S'){
     const sg={};Object.entries(pdb3I40Trace.SG).forEach(([name,p])=>{sg[name]=point(p);sphere(...sg[name],.105,C.violet,9,7)});
     pdb3I40Trace.disulfides.forEach(pair=>line(sg[pair[0]],sg[pair[1]],C.violet,.065));
   }
 }else if(i===3){
   // Receptor tyrosine kinase crossing a membrane with downstream signalling nodes.
   box(0,-.35,0,5.8,.18,2.8,[.10,.25,.35]);
   cylinder([0,-.25,0],[0,.55,0],.20,C.gold,12);
   line([0,.55,0],[-.65,1.28,0],C.cyan,.10);line([0,.55,0],[.65,1.28,0],C.cyan,.10);
   line([0,-.25,0],[-.58,-1.0,0],C.violet,.10);line([0,-.25,0],[.58,-1.0,0],C.violet,.10);
   [[-1.7,-1.35,0],[-.55,-1.65,0],[.65,-1.65,0],[1.8,-1.3,0]].forEach((p,k)=>{sphere(...p,.22,[C.blue,C.violet,C.cyan,C.gold][k],10,8);if(k)line([[-1.7,-1.35,0],[-.55,-1.65,0],[.65,-1.65,0]][k-1],p,C.cyan,.035)});
   for(let k=0;k<5;k++)sphere(-1.4+k*.7,1.55+Math.sin(k)*.16,0,.09,C.gold,8,6);
 }else if(i===4){
   // Three tissue metaphors: hepatic lobule, muscle fibres, adipocyte.
   sphere(-2.0,.15,0,.92,C.gold,16,12);
   for(let k=0;k<6;k++){let a=k*Math.PI/3;line([-2,.15,0],[-2+Math.cos(a)*.83,.15+Math.sin(a)*.83,0],C.cyan,.035)}
   for(let k=0;k<5;k++)box(-.05,-.42+k*.22,0,1.5,.10,.42,k%2?C.blue:C.cyan);
   sphere(2.0,.15,0,.85,C.violet,16,12);sphere(2.0,.15,0,.57,[.18,.10,.32],14,10);
   for(let k=0;k<8;k++){let a=k*Math.PI/4;sphere(2+Math.cos(a)*.68,.15+Math.sin(a)*.68,0,.08,C.gold,8,6)}
 }else{
   // Two contrasting disease mechanisms represented as cellular networks.
   for(let side=0;side<2;side++){
     let cx=side?1.7:-1.7,col=side?C.pink:C.cyan;
     sphere(cx,.15,0,.72,[.10,.22,.34],16,12);
     for(let k=0;k<9;k++){let a=k*2.399;sphere(cx+Math.cos(a)*.96,.15+Math.sin(a)*.96,0,.10,col,8,6);line([cx,.15,0],[cx+Math.cos(a)*.96,.15+Math.sin(a)*.96,0],col,.025)}
   }
   for(let k=0;k<6;k++)sphere((k-2.5)*.48,-1.5,0,.075,C.gold,8,5);
 }
}
function buildHallScene(i,feature='both'){build();hallInstallation(i,feature);uploadGeometry();yaw=.35;pitch=.12;dist=i===2?9.5:12;}
uploadGeometry();gl.enable(gl.DEPTH_TEST);gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
function matMul(a,b){let o=new Float32Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o}
function perspective(fovy,aspect,n,f){let t=1/Math.tan(fovy/2),nf=1/(n-f);return new Float32Array([t/aspect,0,0,0,0,t,0,0,0,0,(f+n)*nf,-1,0,0,2*f*n*nf,0])}
function view(yaw,pitch,dist){let x=dist*Math.sin(yaw)*Math.cos(pitch),y=dist*Math.sin(pitch),z=dist*Math.cos(yaw)*Math.cos(pitch);let fx=-x,fy=-y,fz=-z,L=Math.hypot(fx,fy,fz);fx/=L;fy/=L;fz/=L;let sx=-fz,sy=0,sz=fx;L=Math.hypot(sx,sz);sx/=L;sz/=L;let ux=sy*fz-sz*fy,uy=sz*fx-sx*fz,uz=sx*fy-sy*fx;return new Float32Array([sx,ux,-fx,0,sy,uy,-fy,0,sz,uz,-fz,0,0,0,-dist,1])}
let yaw=.45,pitch=.16,dist=12,drag=false,px=0,py=0,entered=false,active=-1,autoRotate=true,last=0;
canvas.addEventListener('pointerdown',e=>{drag=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId);autoRotate=false});canvas.addEventListener('pointerup',()=>drag=false);canvas.addEventListener('pointermove',e=>{if(!drag)return;yaw+=(e.clientX-px)*.006;pitch=Math.max(-.5,Math.min(.75,pitch+(e.clientY-py)*.005));px=e.clientX;py=e.clientY});canvas.addEventListener('wheel',e=>{dist=Math.max(7,Math.min(19,dist+e.deltaY*.008))},{passive:true});
function render(t){let w=canvas.clientWidth,h=canvas.clientHeight,dpr=Math.min(devicePixelRatio||1,1.6);if(canvas.width!==Math.floor(w*dpr)||canvas.height!==Math.floor(h*dpr)){canvas.width=Math.floor(w*dpr);canvas.height=Math.floor(h*dpr);gl.viewport(0,0,canvas.width,canvas.height)}if(autoRotate&&entered)yaw+=.00022*(t-last);last=t;gl.clearColor(...bgNow(),1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);let m=matMul(perspective(48*Math.PI/180,w/h,.1,100),view(yaw,pitch,dist));gl.uniformMatrix4fv(loc.mvp,false,shiftM(m,w));gl.drawArrays(gl.TRIANGLES,0,verts.length/3);requestAnimationFrame(render)}requestAnimationFrame(render);
const worlds=[
 {name:'THE ORIGIN',sub:'THE PANCREATIC BETA CELL',title:'Where the signal begins.',lead:'Inside the pancreas, specialised beta cells translate rising blood glucose into a hormonal message.',discover:`<h3>A cell that senses fuel.</h3><p>Pancreatic beta cells are endocrine cells clustered in the islets of Langerhans. They couple glucose metabolism to regulated insulin-granule secretion.</p><div class="info-card"><span class="tag">THE SECRETORY SEQUENCE</span><div class="step-list"><div class="step"><b>01</b><span>Glucose enters the beta cell and is metabolised.</span></div><div class="step"><b>02</b><span>ATP/ADP ratio rises; ATP-sensitive K⁺ channels close.</span></div><div class="step"><b>03</b><span>Membrane depolarisation opens voltage-gated Ca²⁺ channels.</span></div><div class="step"><b>04</b><span>Ca²⁺ triggers insulin-granule exocytosis.</span></div></div></div>`,experience:`<h3>Explore the secretion switch</h3><p>Advance through the causal sequence. Each step represents a distinct physiological event.</p><div class="step-list" id="sequenceSteps"><button class="quiz-option" data-step="0">01 · Glucose metabolism</button><button class="quiz-option" data-step="1">02 · KATP channel closure</button><button class="quiz-option" data-step="2">03 · Calcium entry</button><button class="quiz-option" data-step="3">04 · Granule exocytosis</button></div><div id="sequenceResult" class="quiz-result">Choose a step to reveal its role.</div>`,quiz:{q:'What directly triggers insulin-granule exocytosis?',a:['A rise in intracellular Ca²⁺','A fall in ATP','GLUT4 entering the nucleus'],correct:0,why:'Calcium influx raises cytosolic Ca²⁺, which triggers regulated granule fusion with the plasma membrane.'}},
 {name:'THE CREATION',sub:'FROM GENE TO HORMONE',title:'A precise molecular transformation.',lead:'Insulin is not born in its final form. It is synthesised as a precursor and processed through a sequence of molecular edits.',discover:`<h3>The biosynthetic pathway</h3><p>The INS gene encodes preproinsulin. Removal of its signal peptide produces proinsulin, which folds and forms disulfide bonds. Proteolytic processing removes C-peptide to yield mature insulin.</p><div class="info-card"><span class="tag">FOUR STAGES</span><div class="step-list"><div class="step"><b>01</b><span>INS gene → preproinsulin</span></div><div class="step"><b>02</b><span>Signal peptide removal → proinsulin</span></div><div class="step"><b>03</b><span>Folding and disulfide-bond formation</span></div><div class="step"><b>04</b><span>Processing → insulin + C-peptide</span></div></div></div>`,experience:`<h3>Follow the precursor</h3><p>Select a stage to see what changes in the molecule.</p><div class="step-list"><button class="quiz-option" data-create="0">Preproinsulin</button><button class="quiz-option" data-create="1">Proinsulin</button><button class="quiz-option" data-create="2">Mature insulin + C-peptide</button></div><div id="createResult" class="quiz-result">The sequence begins with a translated precursor.</div>`,quiz:{q:'Which segment is removed during proinsulin processing?',a:['C-peptide','A-chain','B-chain'],correct:0,why:'Proteolytic processing removes C-peptide while the A and B chains remain connected by disulfide bonds.'}},
 {name:'THE MOLECULAR LAB',sub:'STRUCTURE / FORM / FUNCTION',title:'A compact architecture with a precise design.',lead:'Mature human insulin contains two polypeptide chains held together by disulfide bonds. Its structure is inseparable from its function.',discover:`<h3>51 amino acids. Two chains. Three bridges.</h3><p>The mature hormone contains an A-chain of 21 amino acids and a B-chain of 30. Three disulfide bonds stabilise the fold: two connect the chains and one lies within the A-chain.</p><div class="info-card"><span class="tag">STRUCTURAL INVENTORY</span><p><b style="color:#e8bd78">A-chain</b> · 21 residues<br><b style="color:#69e7ee">B-chain</b> · 30 residues<br><b style="color:#a78bfa">Disulfide bonds</b> · 3 total</p></div><p class="muted">The Molecular Lab now uses the experimental Cα backbone coordinates from RCSB PDB 3I40, plus the six cysteine Sγ positions defining its three disulfide bridges. It is a backbone trace, not a full all-atom model.</p>`,experience:`<h3>Dissect the architecture</h3><p>Switch the highlighted structural feature.</p><div class="step-list"><button class="quiz-option" data-mol="both">Show both chains</button><button class="quiz-option" data-mol="A">Isolate A-chain · 21 residues</button><button class="quiz-option" data-mol="B">Isolate B-chain · 30 residues</button><button class="quiz-option" data-mol="S">Highlight three disulfide bridges</button></div><div id="molResult" class="quiz-result">This is an experimental Cα backbone trace from PDB 3I40 with explicit disulfide-link coordinates. Side-chain atoms and full all-atom rendering are not included.</div>`,quiz:{q:'How many disulfide bonds stabilise mature human insulin?',a:['Two','Three','Four'],correct:1,why:'There are three: two interchain bonds and one intrachain bond within the A-chain.'}},
 {name:'THE COMMUNICATION',sub:'RECEPTOR / SIGNAL / RESPONSE',title:'A message received. A cell responds.',lead:'Insulin binds its receptor, initiating intracellular signalling networks that coordinate nutrient handling.',discover:`<h3>The receptor is a molecular switch.</h3><p>The insulin receptor is a receptor tyrosine kinase. Ligand binding promotes receptor activation and tyrosine phosphorylation, recruiting adaptor proteins and downstream pathways including PI3K–AKT.</p><div class="info-card"><span class="tag">SIGNALING ROUTE</span><div class="step-list"><div class="step"><b>01</b><span>Insulin binds the insulin receptor.</span></div><div class="step"><b>02</b><span>Receptor autophosphorylation and IRS recruitment.</span></div><div class="step"><b>03</b><span>PI3K generates PIP₃; AKT is activated.</span></div><div class="step"><b>04</b><span>Downstream effects include GLUT4 vesicle translocation.</span></div></div></div>`,experience:`<h3>Trace the signal</h3><p>Explore the pathway in causal order.</p><div class="step-list"><button class="quiz-option" data-signal="0">Insulin → receptor</button><button class="quiz-option" data-signal="1">IRS → PI3K</button><button class="quiz-option" data-signal="2">AKT activation</button><button class="quiz-option" data-signal="3">GLUT4 translocation</button></div><div id="signalResult" class="quiz-result">The signal begins at the cell surface.</div>`,quiz:{q:'What class of receptor is the insulin receptor?',a:['G-protein-coupled receptor','Receptor tyrosine kinase','Ligand-gated ion channel'],correct:1,why:'The insulin receptor is a receptor tyrosine kinase that initiates phosphorylation-dependent signalling.'}},
 {name:'THE METABOLIC WORLD',sub:'LIVER / MUSCLE / ADIPOSE',title:'One hormone. Different tissue responses.',lead:'Insulin coordinates the fed-state response across organs, but each tissue interprets the signal in its own way.',discover:`<h3>Metabolism is a team effort.</h3><p><b>Liver:</b> insulin suppresses hepatic glucose production and promotes glycogen synthesis. <b>Skeletal muscle:</b> insulin stimulates GLUT4 translocation and glucose uptake. <b>Adipose tissue:</b> insulin promotes glucose uptake and supports lipid storage.</p><div class="info-card"><span class="tag">TISSUE SPECIFICITY</span><p><b>Liver</b> · glycogen synthesis; reduced gluconeogenesis and glycogenolysis.<br><b>Muscle</b> · GLUT4-mediated glucose uptake; glycogen synthesis.<br><b>Adipose</b> · GLUT4-mediated glucose uptake; lipid storage.</p></div><p class="muted">Important distinction: hepatic glucose transport is not mediated by GLUT4.</p>`,experience:`<h3>Choose a tissue</h3><div class="step-list"><button class="quiz-option" data-tissue="Liver">Liver</button><button class="quiz-option" data-tissue="Skeletal muscle">Skeletal muscle</button><button class="quiz-option" data-tissue="Adipose tissue">Adipose tissue</button></div><div id="tissueResult" class="quiz-result">Select a tissue to explore its insulin response.</div>`,quiz:{q:'Which tissues use insulin-responsive GLUT4 for glucose uptake?',a:['Liver only','Skeletal muscle and adipose tissue','All tissues equally'],correct:1,why:'GLUT4 is especially important in skeletal muscle and adipose tissue. Liver glucose transport is not GLUT4-mediated.'}},
 {name:'BEYOND INSULIN',sub:'DYSREGULATION / RESEARCH / FUTURE',title:'When the message is altered.',lead:'Understanding insulin also means understanding what happens when insulin production, action or regulation is disrupted.',discover:`<h3>Different mechanisms. Different conditions.</h3><p><b>Type 1 diabetes</b> involves autoimmune destruction of pancreatic beta cells and absolute or near-absolute insulin deficiency. <b>Type 2 diabetes</b> involves insulin resistance with progressive beta-cell dysfunction and relative insulin deficiency.</p><div class="info-card"><span class="tag">RESEARCH FRONTIERS</span><p>Beta-cell biology · receptor signalling · incretin biology · glucose sensing · precision medicine · islet replacement strategies.</p></div><p class="muted">This museum is educational and does not provide diagnosis or treatment advice.</p>`,experience:`<h3>Compare the mechanisms</h3><div class="step-list"><button class="quiz-option" data-condition="1">Type 1 diabetes</button><button class="quiz-option" data-condition="2">Type 2 diabetes</button></div><div id="conditionResult" class="quiz-result">Choose a mechanism to compare.</div>`,quiz:{q:'Which description best characterises type 2 diabetes?',a:['Autoimmune beta-cell destruction is the defining mechanism','Insulin resistance with progressive beta-cell dysfunction','A condition caused only by eating sugar'],correct:1,why:'Type 2 diabetes is characterised by insulin resistance and progressive beta-cell dysfunction; it is multifactorial.'}}
];
const $=s=>document.querySelector(s);let explored=new Set(),tab='discover',journal=JSON.parse(localStorage.getItem('insulinJournal')||'[]');const panel=$('#sidePanel');
function toast(s){let t=$('#toast');t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2200)}
function updateJournal(){localStorage.setItem('insulinJournal',JSON.stringify(journal));$('#journalCount').textContent=journal.length;$('#journalItems').innerHTML=journal.length?journal.map(x=>`<div class="journal-entry"><small>${x.world}</small>${x.text}</div>`).join(''):'<p class="muted">Your journal is empty. Save a concept from any world.</p>'}
function setTab(t){tab=t;document.querySelectorAll('.tab').forEach(b=>b.classList.toggle('active',b.dataset.tab===t));renderPanel()}
function openWorld(i){active=i;buildHallScene(i);let w=worlds[i];explored.add(i);$('#panelIndex').textContent=`WORLD 0${i+1} / 06`;$('#panelKicker').textContent=w.sub;$('#panelTitle').textContent=w.title;$('#panelLead').textContent=w.lead;$('#locationName').textContent=w.name;$('#exploredCount').textContent=String(explored.size).padStart(2,'0')+' / 06';document.querySelectorAll('.world-btn').forEach((b,j)=>b.classList.toggle('active',j===i));panel.classList.add('open');$('#hint').classList.remove('visible');setTab('discover')}

function simulationHTML(){
 const heads=['BETA-CELL SECRETION MODEL','PRECURSOR PROCESSING MODEL','MOLECULAR STRUCTURE EXPLORER','RECEPTOR SIGNAL MODEL','TISSUE RESPONSE MODEL','MECHANISM COMPARISON'];
 const intros=[
  'Adjust the illustrative glucose input and observe the conceptual sequence. This is not a physiological calculator.',
  'Move through the biosynthetic stages from precursor to mature hormone.',
  'Switch the displayed schematic chains and disulfide links. This is not an atomic-resolution viewer.',
  'Change the illustrative signal input and observe downstream pathway activity.',
  'Compare insulin-responsive roles in liver, skeletal muscle and adipose tissue.',
  'Compare broad mechanisms; this is an educational overview, not a diagnostic tool.'
 ];
 let body='';
 if(active===0)body='<label class="sim-label">Illustrative glucose input <output id="glucoseOut">8.0</output> mmol/L</label><input id="glucoseSlider" class="sim-range" type="range" min="2" max="20" step=".5" value="8"><div class="sim-meter"><span id="glucoseMeter" style="width:36%"></span></div><div class="sim-grid"><div><small>ATP signal</small><b id="atpOut">MODERATE</b></div><div><small>Ca²⁺ entry</small><b id="calciumOut">MODERATE</b></div><div><small>Granule release</small><b id="releaseOut">MODERATE</b></div></div><p class="sim-note" id="betaExplanation">Glucose metabolism raises ATP, helping close KATP channels; depolarisation opens voltage-gated Ca²⁺ channels.</p>';
 if(active===1)body='<div class="sim-stepper"><button class="quiz-option" data-stage="0">01 · Preproinsulin</button><button class="quiz-option" data-stage="1">02 · Proinsulin</button><button class="quiz-option" data-stage="2">03 · Mature insulin + C-peptide</button></div><div id="stageOutput" class="sim-note">Preproinsulin is translated with an N-terminal signal peptide.</div>';
 if(active===2)body='<div class="sim-stepper"><button class="quiz-option" data-mol="both">Both chains</button><button class="quiz-option" data-mol="A">A-chain only</button><button class="quiz-option" data-mol="B">B-chain only</button><button class="quiz-option" data-mol="S">Disulfide links</button></div><div class="sim-grid"><div><small>A-chain</small><b>21 residues</b></div><div><small>B-chain</small><b>30 residues</b></div><div><small>Disulfide bonds</small><b>3 total</b></div></div><p class="sim-note">The scene uses deposited Cα and cysteine Sγ coordinates from PDB 3I40. It omits most atoms and side chains; it is not a full atomistic rendering.</p>';
 if(active===3)body='<label class="sim-label">Illustrative receptor signal <output id="signalOut">65%</output></label><input id="signalSlider" class="sim-range" type="range" min="0" max="100" value="65"><div class="sim-meter"><span id="signalMeter" style="width:65%"></span></div><div class="sim-grid"><div><small>Receptor activity</small><b id="receptorOut">ACTIVE</b></div><div><small>PI3K–AKT</small><b id="aktOut">ACTIVE</b></div><div><small>GLUT4 movement</small><b id="glutOut">INCREASED</b></div></div><p class="sim-note">GLUT4 translocation is shown for skeletal muscle and adipose tissue. The liver response is distinct and is not mediated by GLUT4.</p>';
 if(active===4)body='<label class="sim-label">Choose tissue</label><div class="sim-stepper"><button class="quiz-option" data-tissue="Liver">Liver</button><button class="quiz-option" data-tissue="Skeletal muscle">Skeletal muscle</button><button class="quiz-option" data-tissue="Adipose tissue">Adipose tissue</button></div><div id="tissueResult" class="sim-note">Select a tissue to inspect insulin’s role.</div>';
 if(active===5)body='<div class="sim-stepper"><button class="quiz-option" data-condition="1">Type 1 diabetes</button><button class="quiz-option" data-condition="2">Type 2 diabetes</button></div><div id="conditionResult" class="sim-note">Choose a mechanism to compare.</div>';
 return `<h3>${heads[active]}</h3><p>${intros[active]}</p><div class="info-card">${body}</div><p class="sim-footnote">All sliders and visual outputs are simplified teaching models. They do not reproduce a patient’s physiology or predict clinical outcomes.</p>`;
}

function renderPanel(){let w=worlds[active];if(!w)return;let html=tab==='simulate'?simulationHTML():w[tab];if(tab==='understand'){html=`<h3>Knowledge checkpoint</h3><p>${w.quiz.q}</p>${w.quiz.a.map((a,i)=>`<button class="quiz-option" data-answer="${i}">${String.fromCharCode(65+i)} · ${a}</button>`).join('')}<div id="quizResult"></div>`}$('#panelContent').innerHTML=html;}
worlds.forEach((w,i)=>{let b=document.createElement('button');b.className='world-btn';b.innerHTML=`<span class="world-num">0${i+1}</span><span><span class="world-name">${w.name}</span><span class="world-sub">${w.sub}</span></span>`;b.addEventListener('click',()=>openWorld(i));$('#worldList').appendChild(b)});
$('#enterBtn').onclick=()=>{entered=true;$('#hero').classList.add('hidden');$('#hud').classList.add('visible');$('#worldList').classList.add('visible');$('#hint').classList.add('visible');autoRotate=true;toast('WELCOME TO THE CENTRAL ATRIUM')};$('#closePanel').onclick=()=>{panel.classList.remove('open');active=-1;build();uploadGeometry();dist=12};document.querySelectorAll('.tab').forEach(b=>b.onclick=()=>setTab(b.dataset.tab));$('#nextHall').onclick=()=>openWorld((active+1)%6);
$('#panelContent').addEventListener('click',e=>{let b=e.target.closest('button');if(!b)return;let w=worlds[active];if(b.dataset.answer!==undefined){let ok=+b.dataset.answer===w.quiz.correct;$('#quizResult').innerHTML=`<div class="quiz-result">${ok?'CORRECT.':'NOT QUITE.'} ${w.quiz.why}</div>`;if(ok)toast('KNOWLEDGE CHECK COMPLETED')}if(b.dataset.step!==undefined){let a=['Glucose metabolism increases ATP production.','ATP-sensitive K⁺ channels close, reducing K⁺ efflux.','Depolarisation opens voltage-gated Ca²⁺ channels.','Ca²⁺ triggers insulin-granule exocytosis.'];$('#sequenceResult').textContent=a[+b.dataset.step]}if(b.dataset.create!==undefined){let a=['Preproinsulin contains a signal peptide, B-chain, connecting peptide and A-chain.','Signal peptide removal and folding produce proinsulin, with disulfide bonds formed.','Proteolytic processing removes C-peptide, leaving mature insulin.'];$('#createResult').textContent=a[+b.dataset.create]}if(b.dataset.mol){buildHallScene(2,b.dataset.mol);let messages={both:'Both schematic chains are visible: A-chain 21 residues and B-chain 30 residues.',A:'A-chain isolated: 21 residues.',B:'B-chain isolated: 30 residues.',S:'Three disulfide bridges highlighted: two interchain and one intrachain.',ALL:'All heavy atoms from the deposited PDB 3I40 coordinates (waters omitted).'};let target=$('#molResult');if(target)target.textContent=messages[b.dataset.mol]}if(b.dataset.signal!==undefined){$('#signalResult').textContent=['Insulin binds the extracellular domain of its receptor.','Activated receptor phosphorylates adaptor proteins such as IRS; PI3K is recruited.','PI3K–AKT signalling coordinates downstream metabolic effects.','In muscle and adipose cells, GLUT4 vesicles move to the plasma membrane.'][+b.dataset.signal]}if(b.dataset.tissue){$('#tissueResult').textContent={'Liver':'Insulin suppresses hepatic glucose production and promotes glycogen synthesis. Hepatic glucose transport is not GLUT4-mediated.','Skeletal muscle':'Insulin stimulates GLUT4 translocation, glucose uptake and glycogen synthesis.','Adipose tissue':'Insulin stimulates GLUT4-mediated glucose uptake and supports triglyceride storage.'}[b.dataset.tissue]}if(b.dataset.condition){let el=$('#conditionResult');if(el)el.textContent=b.dataset.condition==='1'?'Type 1: autoimmune destruction of pancreatic beta cells leads to severe insulin deficiency.':'Type 2: insulin resistance occurs alongside progressive beta-cell dysfunction; the condition is multifactorial.'}if(b.dataset.stage!==undefined){let stage=['Preproinsulin contains the signal peptide, B-chain, connecting peptide and A-chain.','Signal-peptide removal and folding produce proinsulin; disulfide bonds stabilise the folded precursor.','Proteolytic processing removes C-peptide, producing mature insulin and released C-peptide.'];let el=$('#stageOutput');if(el)el.textContent=stage[+b.dataset.stage]}});
$('#journalAdd').onclick=()=>{if(active<0)return;let w=worlds[active];let text=w.title+' — '+w.lead;journal.push({world:w.name,text});updateJournal();toast('ADDED TO YOUR DISCOVERY JOURNAL')};$('#journalBtn').onclick=()=>{$('#journal').classList.add('open');updateJournal()};$('#closeJournal').onclick=()=>$('#journal').classList.remove('open');$('#clearJournal').onclick=()=>{journal=[];updateJournal()};$('#presentBtn').onclick=()=>{document.body.classList.toggle('presenter');toast(document.body.classList.contains('presenter')?'PRESENTER MODE ON':'PRESENTER MODE OFF')};

let audioCtx=null,ambienceNodes=[],ambienceOn=false;
function startAmbience(){
 if(!audioCtx)audioCtx=new(window.AudioContext||window.webkitAudioContext)();
 if(audioCtx.state==='suspended')audioCtx.resume();
 if(ambienceOn)return;
 const master=audioCtx.createGain();master.gain.value=.035;master.connect(audioCtx.destination);
 [55,82.41,110].forEach((hz,i)=>{let o=audioCtx.createOscillator(),g=audioCtx.createGain(),f=audioCtx.createBiquadFilter();o.type=i===1?'triangle':'sine';o.frequency.value=hz;f.type='lowpass';f.frequency.value=420;g.gain.value=[.5,.22,.12][i];o.connect(f);f.connect(g);g.connect(master);o.start();ambienceNodes.push(o,g,f)});
 ambienceOn=true;$('#soundBtn').textContent='AMBIENCE ON';
}
function stopAmbience(){if(audioCtx&&ambienceOn){ambienceNodes.forEach(n=>{try{if(n.stop)n.stop()}catch(e){}});ambienceNodes=[];ambienceOn=false;$('#soundBtn').textContent='AMBIENCE OFF'}}
$('#soundBtn').onclick=()=>ambienceOn?stopAmbience():startAmbience();
let speaking=false;
function narrationText(){
 const w=worlds[active];if(!w)return 'Welcome to the insulin scientific museum. Explore the six worlds of insulin biology.';
 return `${w.name}. ${w.title} ${w.lead}`;
}
$('#narrateBtn').onclick=()=>{
 if(!('speechSynthesis' in window)){toast('Speech synthesis is not available in this browser');return}
 if(speaking){speechSynthesis.cancel();speaking=false;$('#narrateBtn').textContent='NARRATE';return}
 const u=new SpeechSynthesisUtterance(narrationText());u.lang='en-US';u.rate=.92;u.pitch=.88;
 u.onend=()=>{speaking=false;$('#narrateBtn').textContent='NARRATE'};
 u.onerror=()=>{speaking=false;$('#narrateBtn').textContent='NARRATE'};
 speaking=true;$('#narrateBtn').textContent='STOP VOICE';speechSynthesis.cancel();speechSynthesis.speak(u);
};
$('#panelContent').addEventListener('input',e=>{
 if(e.target.id==='glucoseSlider'){
  let v=+e.target.value,level=v<5?'LOW':v<10?'MODERATE':'HIGH';
  $('#glucoseOut').textContent=v.toFixed(1);$('#glucoseMeter').style.width=((v-2)/18*100)+'%';
  $('#atpOut').textContent=level;$('#calciumOut').textContent=level;$('#releaseOut').textContent=level;
  $('#betaExplanation').textContent=v<5?'At lower illustrative glucose input, the model shows less metabolic ATP signalling and lower calcium-triggered secretion.':v<10?'As glucose input rises, ATP signalling increases; KATP closure and calcium entry become more prominent.':'At higher illustrative input, the model displays stronger ATP signalling and calcium-triggered granule release. This is qualitative, not a measured dose-response.';
 }
 if(e.target.id==='signalSlider'){
  let v=+e.target.value,level=v<25?'LOW':v<65?'MODERATE':'HIGH';
  $('#signalOut').textContent=v+'%';$('#signalMeter').style.width=v+'%';
  $('#receptorOut').textContent=level;$('#aktOut').textContent=level;$('#glutOut').textContent=v<25?'LIMITED':v<65?'INCREASING':'INCREASED';
 }
});

updateJournal();

/* ---- Build 03: residue picking in the Molecular Lab (PDB 3I40 C-alpha trace) ---- */
const AA3={G:'Gly',I:'Ile',V:'Val',E:'Glu',Q:'Gln',C:'Cys',T:'Thr',S:'Ser',L:'Leu',Y:'Tyr',N:'Asn',H:'His',A:'Ala',R:'Arg',F:'Phe',P:'Pro',K:'Lys'};
const SEQ={A:'GIVEQCCTSICSLYQLENYCN',B:'FVNQHLCGSHLVEALYLVCGERGFFYTPKA'};
const BRIDGES={A6:'A6–A11',A11:'A6–A11',A7:'A7–B7',B7:'A7–B7',A20:'A20–B19',B19:'A20–B19'};
const pickPt=p=>[(p[0]+20)*.22,p[1]*.22,(p[2]+9)*.22];
const residues=[];['A','B'].forEach(ch=>pdb3I40Trace[ch].forEach((p,i)=>{const aa=SEQ[ch][i];let note=BRIDGES[ch+(i+1)]?'Cys in disulfide bridge '+BRIDGES[ch+(i+1)]:'';if(ch==='B'&&i===29)note='Deposited ALA; UniProt reference is THR (documented PDB sequence conflict)';residues.push({ch,n:i+1,name:AA3[aa]||aa,pos:pickPt(p),note})}));
const pickBox=document.createElement('div');pickBox.className='pick-box';document.body.appendChild(pickBox);
const pickMark=document.createElement('div');pickMark.className='pick-mark';document.body.appendChild(pickMark);let picked=null;
function projectPt(p){const w=canvas.clientWidth,h=canvas.clientHeight,m=matMul(perspective(48*Math.PI/180,w/h,.1,100),view(yaw,pitch,dist));const x=m[0]*p[0]+m[4]*p[1]+m[8]*p[2]+m[12],y=m[1]*p[0]+m[5]*p[1]+m[9]*p[2]+m[13],wc=m[3]*p[0]+m[7]*p[1]+m[11]*p[2]+m[15];if(wc<=0)return null;const r=canvas.getBoundingClientRect();return[r.left+(x/wc*.5+.5)*w,r.top+(1-(y/wc*.5+.5))*h]}
let downX=0,downY=0;canvas.addEventListener('pointerdown',e=>{downX=e.clientX;downY=e.clientY});
canvas.addEventListener('pointerup',e=>{if(active!==2||Math.hypot(e.clientX-downX,e.clientY-downY)>5)return;let best=null,bd=22;residues.forEach(r=>{const s=projectPt(r.pos);if(!s)return;const d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=r}});picked=best;if(!best){pickBox.classList.remove('show');pickMark.classList.remove('show');return}
 pickBox.innerHTML=`<small>PDB 3I40 · CHAIN ${best.ch}</small><b>${best.name} ${best.n}</b><span>Cα position from the deposited X-ray structure (1.85 Å).</span>${best.note?`<em>${best.note}</em>`:''}`;pickBox.classList.add('show');pickMark.classList.add('show')});
(function trackMark(){if(picked&&active===2){const s=projectPt(picked.pos);if(s){pickMark.style.left=s[0]+'px';pickMark.style.top=s[1]+'px'}}else{pickMark.classList.remove('show');if(active!==2)pickBox.classList.remove('show')}requestAnimationFrame(trackMark)})();
const _openWorld=openWorld;openWorld=function(i){picked=null;pickBox.classList.remove('show');pickMark.classList.remove('show');_openWorld(i);if(i===2)setTimeout(()=>toast('CLICK ANY RESIDUE TO INSPECT IT'),600)};

/* ======== Build 03: independent halls, minimal-model simulations, audio/narration, all-atom loader ======== */
const HB=[[.02,.035,.06],[.04,.02,.075],[.01,.03,.05],[.02,.045,.045],[.06,.035,.025],[.05,.02,.05]];
const HCOL=[palette.cyan,palette.violet,palette.gold,palette.blue,palette.gold,palette.pink];
function bgNow(){return(panel.classList.contains('open')&&active>=0)?HB[active]:[.012,.023,.045]}
function hallFloor(i){const c=HCOL[i];for(let r=0;r<3;r++){const rad=3.2+r*.9;for(let k=0;k<72;k++){const t=k*Math.PI*2/72,u=(k+1)*Math.PI*2/72;line([rad*Math.cos(t),-2,rad*Math.sin(t)],[rad*Math.cos(u),-2,rad*Math.sin(u)],r%2?palette.blue:c,.01)}}
 const n=i+4;for(let k=0;k<n;k++){const a=k*Math.PI*2/n,x=Math.cos(a)*6.4,z=Math.sin(a)*6.4;cylinder([x,-2,z],[x,1.2+(k%2)*.8,z],.05,c,6);sphere(x,1.3+(k%2)*.8,z,.1,palette.white,7,5)}
 for(let k=0;k<160;k++){const a=k*2.399,r=4+(k%19)*.6,y=-2.2+(k%11)*.45;sphere(Math.cos(a)*r,y,Math.sin(a)*r,.018,k%3?palette.blue:c,5,3)}}
let pdbAtoms=null,pdbTried=false,curMol='both';
const _hi=hallInstallation;hallInstallation=function(i,f){if(i===2&&f==='ALL'&&pdbAtoms){drawAtoms();return}_hi(i,f==='ALL'?'both':f)};
buildHallScene=function(i,f='both'){if(f==='ALL'&&!pdbAtoms){toast('ADD 3I40.pdb TO public/data/ AND RUN WITH LIVE SERVER');f='both'}curMol=f;verts=[];cols=[];hallFloor(i);hallInstallation(i,f);uploadGeometry();yaw=.35;pitch=.12;dist=i===2?9.5:12};
function loadPDB(){if(pdbTried)return;pdbTried=true;fetch('public/data/3I40.pdb').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const at=[];t.split('\n').forEach(l=>{const rec=l.slice(0,6);if(rec!=='ATOM  '&&rec!=='HETATM')return;if(l.slice(17,20)==='HOH')return;const alt=l[16];if(alt!==' '&&alt!=='A')return;const el=(l.slice(76,78).trim()||l.slice(12,16).trim()[0]).toUpperCase();at.push({el,ch:l[21],rn:l.slice(17,20).trim(),n:+l.slice(22,26),an:l.slice(12,16).trim(),bf:+l.slice(60,66),p:pickPt([+l.slice(30,38),+l.slice(38,46),+l.slice(46,54)])})});if(at.length>50){pdbAtoms=at;toast('ALL-ATOM DATA LOADED ('+at.length+' ATOMS)')}}).catch(()=>{})}
function drawAtoms(){const col={C:null,N:[.35,.5,1],O:[.95,.3,.3],S:[1,.88,.3]};pdbAtoms.forEach(a=>sphere(...a.p,a.el==='S'?.12:.085,col[a.el]||(a.ch==='A'?palette.gold:palette.cyan),6,4));
 for(let i=0;i<pdbAtoms.length;i++)for(let j=i+1;j<pdbAtoms.length;j++){const a=pdbAtoms[i],b=pdbAtoms[j],d=Math.hypot(a.p[0]-b.p[0],a.p[1]-b.p[1],a.p[2]-b.p[2])/.22,lim=(a.el==='S'||b.el==='S')?2.2:1.9;if(d<lim&&d>.4)line(a.p,b.p,a.ch==='A'?palette.gold:palette.cyan,.028)}}
// --- simulations
function gim(bf,si){let G=85,X=0,I=8,o=[];for(let t=0;t<480;t++){const tt=t/2,D=tt<150?6*Math.exp(-tt/35):0,dG=-(.02+X)*G+.02*85+D,dX=-.025*X+5.2e-5*si*(I-8),dI=-.25*(I-8)+.05*bf*Math.max(G-95,0);G+=dG*.5;X+=dX*.5;I+=dI*.5;if(t%4===0)o.push([tt,G,I])}return o}
const pathOf=(pts,y0,y1)=>pts.map((p,k)=>(k?'L':'M')+(30+p[0]/240*260).toFixed(1)+' '+(125-(p[1]-y0)/(y1-y0)*105).toFixed(1)).join('');
function drawModel(){const bf=+$('#bfSlider').value/100,si=+$('#siSlider').value/100,d=gim(bf,si);$('#bfOut').textContent=Math.round(bf*100)+'%';$('#siOut').textContent=Math.round(si*100)+'%';
 $('#gimSvg').innerHTML=`<path d="M30 20V125H290" stroke="#3a5368" fill="none"/><path d="${pathOf(d.map(p=>[p[0],p[1]]),60,200)}" stroke="#e8bd78" fill="none" stroke-width="2"/><path d="${pathOf(d.map(p=>[p[0],p[2]]),0,60)}" stroke="#69e7ee" fill="none" stroke-width="2"/><text x="32" y="16" fill="#e8bd78" font-size="8">glucose (mg/dL, 60–200)</text><text x="170" y="16" fill="#69e7ee" font-size="8">insulin (0–60 µU/mL)</text><text x="30" y="137" fill="#8495a7" font-size="8">0</text><text x="280" y="137" fill="#8495a7" font-size="8">240 min</text>`}
function drawHill(){const lg=+$('#ligSlider').value,kd=+$('#kdSlider').value,L=Math.pow(10,lg/10),n=1,occ=L/(kd+L);$('#ligOut').textContent=L.toFixed(L<10?2:0)+' nM';$('#kdOut').textContent=kd+' nM';$('#occOut').textContent=Math.round(occ*100)+'%';
 let pts='';for(let k=0;k<=60;k++){const x=k/60*4-2,l=Math.pow(10,x),o=l/(kd+l);pts+=(k?'L':'M')+(30+k/60*260)+' '+(125-o*105)}$('#hillSvg').innerHTML=`<path d="M30 20V125H290" stroke="#3a5368" fill="none"/><path d="${pts}" stroke="#a78bfa" fill="none" stroke-width="2"/><circle cx="${30+(lg/10+2)/4*260}" cy="${125-occ*105}" r="4" fill="#fff"/><text x="32" y="16" fill="#a78bfa" font-size="8">simple 1:1 binding, occupancy vs [insulin] (0.01–100 nM)</text>`}
const _sim=simulationHTML;simulationHTML=function(){let h=_sim();const add=(html)=>{h=h.replace('<p class="sim-footnote">',html+'<p class="sim-footnote">')};
 if(active===0||active===5)add('<div class="info-card"><h3>Glucose–insulin minimal model</h3><p class="muted">Numerical ODE model after a 150-minute meal-like glucose load. Teaching model only; parameters are illustrative.</p><label class="sim-label">Beta-cell secretory capacity <output id="bfOut">100%</output></label><input id="bfSlider" class="sim-range" type="range" min="0" max="100" value="100"><label class="sim-label">Tissue insulin sensitivity <output id="siOut">100%</output></label><input id="siSlider" class="sim-range" type="range" min="10" max="150" value="100"><svg id="gimSvg" viewBox="0 0 300 140" class="sim-svg"></svg></div>');
 if(active===3)add('<div class="info-card"><h3>Receptor occupancy curve</h3><label class="sim-label">Insulin concentration <output id="ligOut">1 nM</output></label><input id="ligSlider" class="sim-range" type="range" min="-20" max="20" value="0"><label class="sim-label">Apparent Kd <output id="kdOut">1 nM</output></label><input id="kdSlider" class="sim-range" type="range" min="0.1" max="10" step="0.1" value="1"><div class="sim-note">Occupancy: <b id="occOut">50%</b> (simplified 1:1 model; real receptor binding is more complex).</div><svg id="hillSvg" viewBox="0 0 300 140" class="sim-svg"></svg></div>');
 if(active===2)h=h.replace(/(<button[^>]*data-mol="S"[^>]*>[^<]*<\/button>)/,'$1<button class="quiz-option" data-mol="ALL">All atoms (3I40.pdb)</button>');return h};
const _rp=renderPanel;renderPanel=function(){_rp();if($('#gimSvg'))drawModel();if($('#hillSvg'))drawHill()};
$('#panelContent').addEventListener('input',e=>{if(e.target.id==='bfSlider'||e.target.id==='siSlider')drawModel();if(e.target.id==='ligSlider'||e.target.id==='kdSlider')drawHill()});
// --- audio: per-hall chord, narration (recorded file if present, else speech synthesis)
const HCH=[[55,82.41,110],[58.27,87.31,116.54],[49,73.42,98],[61.74,92.5,123.47],[51.91,77.78,103.83],[46.25,69.3,92.5]];
function retune(i){if(!audioCtx||!ambienceOn||i<0)return;let k=0;ambienceNodes.forEach(n=>{if(n.frequency&&n.start&&k<3)n.frequency.setTargetAtTime(HCH[i][k++],audioCtx.currentTime,1.2)})}
const _ow=openWorld;openWorld=function(i){if(speaking)stopNar();_ow(i);retune(i);if(i===2)loadPDB()};
let narAudio=null;function stopNar(){speechSynthesis.cancel();if(narAudio){narAudio.pause();narAudio=null}speaking=false;$('#narrateBtn').textContent='NARRATE'}
function bestVoice(){const v=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));return v.find(x=>/natural|online|google|aria|daniel|samantha/i.test(x.name))||v[0]||null}
function speakText(t){const parts=t.replace(/\s+/g,' ').match(/[^.!?]+[.!?]*/g)||[t];speaking=true;$('#narrateBtn').textContent='STOP VOICE';parts.forEach((s,k)=>{const u=new SpeechSynthesisUtterance(s.trim());u.lang='en-US';u.rate=.92;u.pitch=.9;const v=bestVoice();if(v)u.voice=v;if(k===parts.length-1){u.onend=u.onerror=stopNar}speechSynthesis.speak(u)})}
$('#narrateBtn').onclick=()=>{if(speaking){stopNar();return}if(!('speechSynthesis' in window)){toast('Speech synthesis is not available in this browser');return}
 const txt=active>=0?narrationText()+' '+($('#panelContent').innerText||''):narrationText();const f='public/audio/narration-'+(active+1)+'.mp3';
 narAudio=new Audio(f);narAudio.onended=stopNar;narAudio.play().then(()=>{speaking=true;$('#narrateBtn').textContent='STOP VOICE'}).catch(()=>{narAudio=null;speakText(txt)})};
(function(){const r=renderPanel;renderPanel=function(){r();$('#panelContent').scrollTop=0}})();
/* all-atom picking (PDB 3I40 heavy atoms, waters omitted) */
const ELN={C:'Carbon',N:'Nitrogen',O:'Oxygen',S:'Sulfur'};
canvas.addEventListener('pointerup',e=>{if(active!==2||curMol!=='ALL'||!pdbAtoms||Math.hypot(e.clientX-downX,e.clientY-downY)>5)return;let best=null,bd=14;pdbAtoms.forEach(a=>{const s=projectPt(a.p);if(!s)return;const d=Math.hypot(s[0]-e.clientX,s[1]-e.clientY);if(d<bd){bd=d;best=a}});if(!best)return;
 picked={pos:best.p};const cys=best.rn==='CYS'&&best.an==='SG'?'<em>Sγ of a cysteine: sulfur atom that forms a disulfide bridge.</em>':'';
 pickBox.innerHTML=`<small>PDB 3I40 · CHAIN ${best.ch} · ATOM</small><b>${best.rn} ${best.n} · ${best.an}</b><span>${ELN[best.el]||best.el} · B-factor ${best.bf.toFixed(1)} Å² (higher = more mobile in the crystal).</span>${cys}`;pickBox.classList.add('show');pickMark.classList.add('show')});
(function(){const c=$('#closePanel').onclick;$('#closePanel').onclick=()=>{if(speaking)stopNar();c()}})();
/* scene is shifted so it is never hidden behind the hero text or the side panel */
let shiftNow=0;
function shiftM(m,w){let target=0;if(w>900){if(!entered)target=.5;else if(panel.classList.contains('open'))target=-.17}shiftNow+=(target-shiftNow)*.08;const o=shiftNow;if(Math.abs(o)<1e-4)return m;const r=new Float32Array(m);r[0]+=o*m[3];r[4]+=o*m[7];r[8]+=o*m[11];r[12]+=o*m[15];return r}
/* presenter mode: always-visible exit button + Esc / P shortcuts */
(function(){const b=document.createElement('button');b.id='exitPresent';b.textContent='EXIT PRESENTER (ESC)';document.body.appendChild(b);
 const toggle=()=>$('#presentBtn').click();b.onclick=toggle;
 addEventListener('keydown',e=>{if(e.target.matches&&e.target.matches('input,textarea'))return;if(e.key==='Escape'&&document.body.classList.contains('presenter'))toggle();else if((e.key==='p'||e.key==='P')&&!e.ctrlKey&&!e.metaKey&&!e.altKey)toggle()})})();
