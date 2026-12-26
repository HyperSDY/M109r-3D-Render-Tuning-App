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
        page.wait_for_selector('body:not(.loading22)')
        page.wait_for_function('place19===2 && started27')
        print(width,page.evaluate('r.isWebGLRenderer ? "WebGL" : "CPU"'))
        page.click('#play')
        page.click('#tab-config')
        for idx,key in enumerate(['black30','irezumi30','candy31','jade32','boss33']):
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
