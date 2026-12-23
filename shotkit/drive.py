"""Drives the real app on an emulator and keeps a picture and the tree of every step."""
import re,subprocess,sys,time,os,xml.etree.ElementTree as T
OUT='/tmp/shots'; os.makedirs(OUT,exist_ok=True); P='de.opennoodle.gallery.preview.debug'; bad=[]
def adb(*a,t=60):
    return subprocess.run(['adb',*a],capture_output=True,timeout=t)
def sh(c,t=60): return adb('shell',c,t=t).stdout.decode(errors='replace')
def tree():
    for _ in range(4):
        sh('uiautomator dump /sdcard/u.xml'); x=sh('cat /sdcard/u.xml')
        if '<hierarchy' in x:
            try: return T.fromstring(x[x.index('<?xml'):])
            except T.ParseError: pass
        time.sleep(1)
    return T.fromstring('<hierarchy/>')
def find(w,exact=True):
    k,_,v=w.partition('=')
    r=[]
    for n in tree().iter('node'):
        a={'id':n.get('resource-id'),'text':n.get('text'),'desc':n.get('content-desc')}
        s=[a[k]] if k in a else [a['text'],a['desc']]; q=v if k in a else w
        if any(x and (x==q or (not exact and q in x)) for x in s):
            b=list(map(int,re.findall(r'-?\d+',n.get('bounds')))); 
            if b[2]>b[0] and b[3]>b[1]: r.append((b,n))
    return r
def wait(w,s=20,exact=True):
    e=time.time()+s
    while time.time()<e:
        f=find(w,exact)
        if f: return f
        time.sleep(.7)
    return []
def tap(w,s=20,last=False,exact=True):
    f=wait(w,s,exact)
    if not f: bad.append('no '+w); shot('missing-'+re.sub(r'\W+','-',w)); print('MISSING',w); return False
    b=f[-1 if last else 0][0]; sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}'); time.sleep(1.2); return True
def shot(n):
    if subprocess.run(['adb','get-state'],capture_output=True,timeout=30).stdout.strip()!=b'device': print('PROBLEMS the emulator is gone at',n,bad,flush=True); os._exit(3)
    open(f'{OUT}/{n}.png','wb').write(adb('exec-out','screencap','-p').stdout)
    open(f'{OUT}/{n}.txt','w').write('\n'.join(f"{x.get('resource-id')}|{x.get('text')}|{x.get('content-desc')}|{x.get('bounds')}" for x in tree().iter('node') if x.get('resource-id') or x.get('text') or x.get('content-desc')))
    print('shot',n,flush=True)
def check(ok,w):
    print('ok  ' if ok else 'FAIL',w,flush=True)
    if not ok: bad.append(w)
def type_(s): sh(f"input text '{s.replace(' ','%s')}'"); time.sleep(2.5)
def back(): sh('input keyevent KEYCODE_BACK'); time.sleep(1.2)
def clear():
    sh('input keyevent KEYCODE_MOVE_END'); sh('input keyevent '+' '.join(['67']*24)); time.sleep(2.5)
def search(): return tap('id=tab:Search')
def close():
    for t in ('id=list-search-close','id=search-close'):
        if find(t): tap(t,3); break
    else: back()
    time.sleep(1)
def library():
    tap('id=tab:Library'); time.sleep(.5)
    if not find('Folders'): tap('id=tab:Library')
def row(name):
    for _ in range(6):
        f=find(name)
        f=[x for x in f if x[0][3]<2100]
        if f: b=f[0][0]; sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}'); time.sleep(2.5); return True
        sh('input swipe 500 1500 500 900 300'); time.sleep(1)
    bad.append('no row '+name); shot('missing-row-'+name.replace(' ','-')); return False
if __name__=='__main__':
    exec(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'steps.py')).read())
    print('PROBLEMS',bad); sys.exit(1 if bad else 0)
