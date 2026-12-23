"""Fills the throwaway server: sample photos in ten cities, a space with albums, links, partners."""
import json,os,subprocess,sys,time,urllib.request,glob
B='http://127.0.0.1:24811/api'
def call(m,p,b=None,t=None):
    r=urllib.request.Request(B+p,None if b is None else json.dumps(b).encode(),method=m)
    if b is not None: r.add_header('Content-Type','application/json')
    if t: r.add_header('Authorization','Bearer '+t)
    try:
        x=urllib.request.urlopen(r,timeout=30).read(); return json.loads(x) if x else None
    except urllib.error.HTTPError as e: print('HTTP',m,p,e.code,e.read()[:300]); return None
def login(e): return call('POST','/auth/login',{'email':e,'password':'password'})['accessToken']
A=login('alice@test.local'); Bo=login('bob@test.local')
ids={}
for f in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/photos/*.jpg')):
    n=os.path.basename(f)
    x=json.loads(subprocess.run(['curl','-sS','-X','POST',B+'/assets','-H','Authorization: Bearer '+A,'-F',f'assetData=@{f}','-F',f'deviceAssetId={n}','-F','deviceId=seed','-F','fileCreatedAt=2026-06-01T10:00:00.000Z','-F','fileModifiedAt=2026-06-01T10:00:00.000Z'],capture_output=True,text=True,check=True).stdout)
    if 'id' not in x: sys.exit(str(x))
    ids[n]=x['id']
def of(c): return [i for n,i in ids.items() if n.startswith(c)]
for _ in range(60):
    m=call('GET','/map/markers',t=A) or []
    if len(m)>=len(ids) and all(x.get('city') for x in m): break
    time.sleep(2)
print('markers',len(m),sorted({(x.get('city'),x.get('country')) for x in m},key=str))
al={}
for name,c in [('Iceland in June','vik'),('Reykjavik weekend','reyk'),('Lisbon food','lis'),('Porto walks','porto'),('Oslo with friends','oslo'),('Berlin museums','berl')]:
    a=call('POST','/albums',{'albumName':name,'assetIds':of(c)},A); al[name]=a and a['id']
sp=call('POST','/shared-spaces',{'name':'Holidays'},A)
print('space',sp and sp['id'])
if sp:
    for i in al.values(): call('PUT',f"/shared-spaces/{sp['id']}/albums/{i}",{},A)
for d,n in [('Family slideshow','Iceland in June'),('For the hiking club','Porto walks'),('Wedding guests','Oslo with friends')]:
    call('POST','/shared-links',{'type':'ALBUM','albumId':al[n],'description':d},A)
me={u['email']:u['id'] for u in call('GET','/admin/users',t=A)}
print(sorted(me))
call('POST','/admin/users',{'email':'dana@test.local','password':'password','name':'Dana','shouldChangePassword':False},A)
me={u['email']:u['id'] for u in call('GET','/admin/users',t=A)}
for e in ('bob@test.local','dana@test.local','carol@test.local'): call('POST','/partners',{'sharedWithId':me[e]},A)
call('POST','/partners',{'sharedWithId':me['alice@test.local']},Bo)
for y,c in [(2025,'lis'),(2024,'oslo'),(2023,'paris')]:
    print('memory',(call('POST','/memories',{'type':'on_this_day','data':{'year':y},'memoryAt':f'{y}-06-01T00:00:00.000Z','assetIds':of(c)},A) or {}).get('id'))
print('links',len(call('GET','/shared-links',t=A) or []),'albums in space',len(call('GET',f"/shared-spaces/{sp['id']}/albums",t=A) or []))
