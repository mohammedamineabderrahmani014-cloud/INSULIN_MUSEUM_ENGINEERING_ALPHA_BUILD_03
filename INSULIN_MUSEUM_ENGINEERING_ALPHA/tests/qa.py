"""QA smoke test: pip install playwright && playwright install chromium ; python tests/qa.py"""
import subprocess,time,sys,os
from playwright.sync_api import sync_playwright
root=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
srv=subprocess.Popen([sys.executable,'-m','http.server','8766'],cwd=root,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
errs=[];ok=0;fail=0
def check(name,cond):
    global ok,fail
    if cond: ok+=1
    else: fail+=1;print('FAIL',name)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=swiftshader","--enable-webgl","--ignore-gpu-blocklist"])
    pg=b.new_page(viewport={"width":1280,"height":800});pg.on("pageerror",lambda e:errs.append(str(e)))
    pg.goto("http://127.0.0.1:8766/index.html");pg.wait_for_timeout(800);pg.click("#enterBtn");pg.wait_for_timeout(300)
    for i in range(6):
        pg.click(f".world-btn:nth-child({i+1})");pg.wait_for_timeout(250)
        check(f'hall{i} title',len(pg.inner_text('#panelTitle'))>5)
        for t in ['discover','experience','understand','simulate']:
            pg.click(f'.tab[data-tab={t}]');pg.wait_for_timeout(80);check(f'hall{i}/{t} content',len(pg.inner_text('#panelContent'))>20)
        n=pg.evaluate("verts.length/3");check(f'hall{i} geometry',n>1000)
    pg.click(".world-btn:nth-child(3)");pg.click('.tab[data-tab=simulate]');pg.wait_for_timeout(600)
    if os.path.exists(os.path.join(root,'public','data','3I40.pdb')):
        pg.click('[data-mol=ALL]');pg.wait_for_timeout(500);check('all-atom loaded',pg.evaluate("pdbAtoms&&pdbAtoms.length")>300)
        pg.evaluate("autoRotate=false");pg.wait_for_timeout(200);pt=pg.evaluate("projectPt(pdbAtoms.find(a=>a.an==='SG').p)");pg.mouse.click(pt[0],pt[1]);pg.wait_for_timeout(300);check('atom picking',pg.evaluate("document.querySelector('.pick-box').classList.contains('show')"))
    pg.click(".world-btn:nth-child(1)");pg.click('.tab[data-tab=simulate]');pg.wait_for_timeout(150)
    check('minimal model svg',pg.evaluate("document.querySelectorAll('#gimSvg path').length")>=3)
    pg.evaluate("document.querySelector('#bfSlider').value=10;document.querySelector('#bfSlider').dispatchEvent(new Event('input',{bubbles:true}))")
    check('T2D-like peak higher',pg.evaluate("Math.max(...gim(.1,1).map(p=>p[1]))>Math.max(...gim(1,1).map(p=>p[1]))"))
    pg.click(".world-btn:nth-child(4)");pg.click('.tab[data-tab=simulate]');pg.wait_for_timeout(150);check('hill svg',pg.evaluate("!!document.querySelector('#hillSvg path')"))
    pg.click('#presentBtn');pg.wait_for_timeout(200)
    check('exit button visible in presenter',pg.evaluate("getComputedStyle(document.querySelector('#exitPresent')).display==='block'"))
    pg.click('#exitPresent');pg.wait_for_timeout(200);check('exit button leaves presenter',not pg.evaluate("document.body.classList.contains('presenter')"))
    pg.keyboard.press('p');pg.keyboard.press('Escape');pg.wait_for_timeout(200);check('P then Esc',not pg.evaluate("document.body.classList.contains('presenter')"))
    adir=os.path.join(root,'public','audio')
    for fn in sorted(os.listdir(adir)) if os.path.isdir(adir) else []:
        d=pg.evaluate("f=>new Promise(r=>{const a=new Audio(f);a.onloadedmetadata=()=>r(a.duration);a.onerror=()=>r(-1)})",'public/audio/'+fn)
        check('audio '+fn+' decodes',d>3)
    fps=pg.evaluate("new Promise(r=>{let n=0,t0=performance.now();(function f(){n++;performance.now()-t0<2000?requestAnimationFrame(f):r(n/2)})()})")
    print('FPS (software GL, not representative of a real GPU):',round(fps,1))
    b.close()
finally: srv.terminate()
check('no JS errors',not errs)
print('passed',ok,'failed',fail,errs[:3]);sys.exit(1 if fail else 0)
