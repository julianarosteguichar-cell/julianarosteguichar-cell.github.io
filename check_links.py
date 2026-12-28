from datetime import datetime, timezone
from urllib.request import build_opener, HTTPCookieProcessor, Request
import json, concurrent.futures
def check(slug):
    try:
        with build_opener(HTTPCookieProcessor()).open(Request('https://'+slug+'-julian.streamlit.app/',headers={'User-Agent':'Portfolio link checker'}),timeout=14) as r:
            body=r.read(120000).decode(errors='ignore').lower()
            print(slug,r.status,r.url.split('?')[0],len(body),flush=True)
            if 'sleep' in r.url or 'asleep' in body: return 'sleep'
            if r.status==200 and slug+'-julian.streamlit.app/' in r.url and 'streamlit' in body and 'not found' not in body:return 'ok'
    except Exception as exc: print(slug,type(exc).__name__,getattr(exc,"code",None))
    return 'check'
with concurrent.futures.ThreadPoolExecutor(4) as pool:
    data=dict(zip(['pricing','fintech','retail','ai'],pool.map(check,['precios','fintech-analytics','retail','ai-data'])))
data['time']=datetime.now(timezone.utc).isoformat()
open('status.json','w').write(json.dumps(data))

