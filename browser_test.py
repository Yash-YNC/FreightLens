import os
from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROME'))
    for width in (360,1280):
        page=browser.new_page(viewport=dict(width=width,height=900))
        page.goto(Path('simulator.html').resolve().as_uri())
        output=page.locator('section')
        assert '38.00%' in output.inner_text()
        page.get_by_label('Delay in days').fill('3')
        assert '40.00%' in output.inner_text()
        page.get_by_label('Delay in days').fill('-1')
        assert 'nonnegative' in output.inner_text()
        page.get_by_text('Reset example').click()
        output.get_by_text('38.00%').wait_for(timeout=1500)
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        print(width,'baseline passed')
        assert page.locator('#options button').count()==5
        page.locator('#options button').first.click()
        assert '46.00%' in output.inner_text()
        page.get_by_label('Delay in days').fill('3650')
        assert page.locator('#options button').last.inner_text().startswith('3650')
        print(width,'scenario checks passed')
