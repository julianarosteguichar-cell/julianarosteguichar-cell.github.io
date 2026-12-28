import os,asyncio,json,sys
from datetime import datetime,timezone
from playwright.async_api import async_playwright
async def check(browser,slug):
    page=await browser.new_page()
    try:
        await page.goto('https://'+slug+'-julian.streamlit.app/?lang=en',wait_until='domcontentloaded',timeout=30000)
        for _ in range(60):
            for frame in page.frames:
                try:
                    body=await frame.locator('body').inner_text(timeout=1600)
                    if 'gone to sleep' in body:
                        if '--wake' not in sys.argv:return 'sleep'
                        await page.get_by_text('Yes, get this app back up!',exact=True).click(timeout=3500)
                        print(slug,'wake',flush=True)
                        await asyncio.sleep(5)
                        break
                    if 'SYNTHETIC DATA' in body and await frame.get_by_role('tab').count() and not await frame.locator('.stException').count():
                        print(slug,body[:140],flush=True)
                        return 'ok'
                except Exception:continue
            await asyncio.sleep(1.5)
        print(slug,[(await frame.locator('body').inner_text(timeout=2000))[:200] for frame in page.frames],flush=True)
    except Exception as e:print(slug,type(e).__name__)
    finally:await page.close()
    return 'check'
async def main():
    async with async_playwright() as pw:
        browser=await pw.chromium.launch()
        statuses=await asyncio.gather(*(check(browser,s) for s in ['precios','fintech-analytics','retail','ai-data']))
        await browser.close()
    data=dict(zip(['pricing','fintech','retail','ai'],statuses))
    data['time']=datetime.now(timezone.utc).isoformat()
    print(data)
    with open('status.json','w') as out:json.dump(data,out)
asyncio.run(main())
