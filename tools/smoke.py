"""Run from any directory with Python 3 and Playwright's Chromium."""
from pathlib import Path
import threading, functools, os
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]/'dist'
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(SimpleHTTPRequestHandler,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv('CHROMIUM') or None,args=['--enable-unsafe-swiftshader'])
    for width,height in [(1280,800),(390,844)]:
        page=browser.new_page(viewport=dict(width=width,height=height))
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('response',lambda r: errors.append(r.url) if r.status>=400 else None)
        page.goto(f'http://127.0.0.1:{server.server_port}/')
        page.wait_for_selector('body:not(.loading22)',state='attached')
        page.wait_for_function('place19===2 && started27')
        print(width,page.evaluate('r.isWebGLRenderer ? "WebGL" : "CPU"'))
        page.click('#play')
        assert page.evaluate('bike35.real && active30===5 && parts30.every(o=>o.material===gold35)')
        page.click('#tab-config')
        for idx,key in enumerate(['black30','irezumi30','candy31','jade32','boss33','gold35']):
            page.click('#'+key)
            page.wait_for_selector('#'+key+'[aria-pressed=true]')
            assert page.evaluate('Number(active30)')==idx
        for i,diam in enumerate([639.2,667.2,649.2,655.2,689.4,713.4]):
            page.locator('#wheels > *').nth(i).click()
            assert page.evaluate('index10')==i
            assert abs(page.evaluate('wheels10[index10].radius*2')-diam)<.01
            assert page.evaluate('wheels10[index10].rake')==(3 if i==5 else 0)
            assert page.locator('#avon29').is_visible()==(i==1)
        for i in [1,2,0]:
            page.locator(f'#winds [data-w="{i}"]').click()
            assert page.evaluate('wi')==i
        # Piesele ascunse și roata aleasă trec de la o motocicletă la alta
        page.locator('#wheels > *').nth(5).click()
        # Rezervoarele: se vede numai cel ales, iar alegerea rămâne după trecerea pe la proiect
        tank='i=>bike35.tanks.every((list,k)=>list.length&&list.every(o=>bike35.unlit.includes(o)||o.visible===(k===i)))'
        for i in [1,0,1]:
            page.locator('#tanks36 > *').nth(i).click()
            assert page.evaluate(tank,i)
            assert page.locator('#tanks36 [aria-pressed=true]').count()==1
        assert page.locator('#guard').get_attribute('aria-pressed')=='false'
        for i in [1,0,1,0]:
            page.locator('#bikes35 > *').nth(i).click()
            page.wait_for_function('i=>bikes35[i]===bike35',arg=i)
            assert page.evaluate('bike35.real')==(i==0)
            assert page.evaluate('index10')==5
            assert page.locator('#tankset36').is_visible()==(i==0)
            assert page.evaluate('document.querySelector(\'[data-detail="16"]\').hidden')==(i==0)
            assert page.locator('#guard').get_attribute('aria-pressed')==('true' if i else 'false')
            assert page.evaluate('bike35.shields.every(o=>o.visible===!bike35.real)')
            assert abs(page.evaluate('bike35.axle.x-bike35.rear.x')-(1710 if i==0 else 1680))<.01
            assert page.evaluate('bikes35.every(b=>b.poses.every(([o])=>(o.parent===scene)===(b===bike35)))')
            assert page.evaluate('bike35.poses.filter(([o])=>o.userData.wheel!==undefined&&o.visible).every(([o])=>o.userData.wheel===5)')
        assert page.evaluate(tank,1)
        page.click('#black30')
        assert page.evaluate('parts30.every(o=>o.material===paint)')
        page.click('#close')
        for i in [0,1,2]:
            page.click('#decor')
            page.locator('#location > *').nth(i).click()
            page.wait_for_function('i=>place19===i',arg=i)
        for lang in ['ro','en']:
            page.click('#lang24 [lang='+lang+']')
            assert page.evaluate('document.documentElement.lang')==lang
        assert not errors,errors
        print('OK',width)
        page.close()
    browser.close()
server.shutdown()
