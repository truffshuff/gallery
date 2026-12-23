for p in ['READ_MEDIA_IMAGES','READ_MEDIA_VIDEO','READ_MEDIA_VISUAL_USER_SELECTED','POST_NOTIFICATIONS','ACCESS_MEDIA_LOCATION']: sh(f'pm grant {P} android.permission.{p}')
sh('settings put secure show_ime_with_hard_keyboard 1')
print(sh(f'am start -W -n {P}/de.opennoodle.gallery.app.MainActivity')); time.sleep(5)
print(sh(f"am broadcast -n {P}/de.opennoodle.gallery.app.ControlReceiver --es do signin --es server http://127.0.0.1:24811 --es email alice@test.local --es password password",90)); time.sleep(15)
shot('00-start')
# the first-run questions about backup, each with its own Not now
for _ in range(8):
    if find('id=tab:Library'): break
    if find('id=not-now'): tap('id=not-now',3)
    time.sleep(1.5)
check(bool(find('id=tab:Library')),'past the first-run questions'); shot('00-home')
if bad: print('PROBLEMS',bad); sys.exit(1)
def field_is(w):
    f=wait('id=list-search-field',8); check(bool(f),'the search field opened on '+w); return bool(f)
def on(tag,w): check(bool(find('id='+tag)),'still on '+w)
def count():
    f=find('id=map-count'); 
    return (f[0][1].get('text') or f[0][1].get('content-desc') or ' '.join(c.get('text') or '' for c in f[0][1].iter('node'))) if f else None
sh(f'am force-stop {P}'); sh(f'am start -W -n {P}/de.opennoodle.gallery.app.MainActivity'); time.sleep(6)
# the lists
def listed(name,open_,q,keep,gone,tag=None,early=True):
    try:
        library()
        if not open_(): print('SKIPPED',name); return
        time.sleep(1.5); shot(name+'-1'); 
        check(bool(find(gone,False)),f'{name}: {gone} is there before')
        search()
        if not field_is(name): return
        type_(q); shot(name+'-2'); check(bool(find(keep,False)) and not find(gone,False),f'{name}: "{q}" keeps {keep}, drops {gone}')
        clear(); check(bool(wait(gone,5,False)),f'{name}: cleared, {gone} is back')
        close(); shot(name+'-3')
    except Exception as e: bad.append(f'{name}: {e!r}')
    finally:
        for _ in range(4):
            if find('id=tab:Library') and not find('id=page-dock'): break
            back()
def memories():
    for _ in range(6):
        f=[x for x in find('id=shelf-action:Memories') if x[0][3]<2050]
        if f:
            b=f[0][0]; sh(f'input tap {(b[0]+b[2])//2} {(b[1]+b[3])//2}'); time.sleep(3); return True
        sh('input swipe 500 1500 500 1100 300'); time.sleep(1)
    bad.append('no Memories page'); shot('missing-memories'); return False
def space():
    if not tap('id=tab:Spaces'): return False
    time.sleep(1.5); tap('Holidays',exact=False); time.sleep(3); shot('space')
    for _ in range(3):
        if find('See all',False): return tap('See all',exact=False)
        sh('input swipe 500 1500 500 1000 300'); time.sleep(1)
    bad.append('no See all in the space'); return False
listed('space-albums',space,'lisbn','Lisbon food','Porto walks')
listed('space-albums-exact',space,'lisb','Lisbon food','Porto walks')

log_done=1
listed('memories',memories,'2 years','2 years','3 years')
