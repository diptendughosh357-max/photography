from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from threading import Thread
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright
import json

ROOT = Path(__file__).resolve().parents[1]
DIST = ROOT / 'dist'
OUT = ROOT / 'test-output'
OUT.mkdir(exist_ok=True)

class SpaHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=str(DIST), **kwargs)
    def do_GET(self):
        requested = DIST / urlparse(self.path).path.lstrip('/')
        if not requested.exists() and not requested.suffix:
            self.path = '/index.html'
        return super().do_GET()
    def log_message(self, format, *args):
        pass

server = ThreadingHTTPServer(('127.0.0.1', 0), SpaHandler)
thread = Thread(target=server.serve_forever, daemon=True)
thread.start()
base = f'http://127.0.0.1:{server.server_port}'
errors = []
failed = []

try:
    with sync_playwright() as p:
        browser = p.chromium.launch(headless=True)
        context = browser.new_context(viewport={'width': 1440, 'height': 1000}, device_scale_factor=1)
        page = context.new_page()
        page.on('pageerror', lambda exc: errors.append(str(exc)))
        page.on('console', lambda msg: errors.append(msg.text) if msg.type == 'error' else None)
        page.on('requestfailed', lambda req: failed.append(f'{req.url}: {req.failure}'))

        page.goto(base + '/', wait_until='networkidle')
        assert 'FRAAME IT' in page.title()
        assert page.locator('h1').inner_text().replace('\n', ' ') == 'Seeing the world, one frame at a time.'
        genre_links = page.locator('a[href^="/gallery/"]').evaluate_all('(links) => [...new Set(links.map(link => link.getAttribute("href")))]')
        expected = [
            'portrait', 'fashion', 'product', 'event-wedding', 'travel', 'food',
            'architecture', 'landscape', 'documentary', 'street', 'nature-wildlife',
            'conceptual', 'macro', 'night'
        ]
        assert len(genre_links) == 14, genre_links
        for slug in expected:
            assert f'/gallery/{slug}' in genre_links
        assert page.locator('text=Featured Frames').count() >= 1
        featured_count = page.locator('#main-content section[aria-labelledby="featured-title"] button[aria-label^="View "]').count()
        assert featured_count == 8, featured_count
        assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
        page.screenshot(path=str(OUT / 'home-desktop.png'), full_page=False)

        for slug in expected:
            response = page.goto(base + f'/gallery/{slug}', wait_until='domcontentloaded')
            assert response and response.status == 200, (slug, response.status if response else None)
            page.locator('#genre-title').wait_for()
            cards = page.locator('#main-content button[aria-label^="View "]')
            assert cards.count() == 4, (slug, cards.count())
            assert page.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'), f'overflow: {slug}'

        page.goto(base + '/gallery/travel', wait_until='networkidle')
        route_before = page.url
        page.locator('#main-content button[aria-label^="View "]').first.click()
        page.get_by_role('dialog').wait_for()
        assert page.url == route_before
        assert page.get_by_text('01 / 04', exact=True).count() == 1
        page.keyboard.press('ArrowRight')
        assert page.get_by_text('02 / 04', exact=True).count() == 1
        page.keyboard.press('ArrowLeft')
        assert page.get_by_text('01 / 04', exact=True).count() == 1
        page.keyboard.press('Escape')
        page.get_by_role('dialog').wait_for(state='detached')
        assert page.url == route_before

        mobile = browser.new_context(
            viewport={'width': 390, 'height': 844},
            device_scale_factor=1,
            is_mobile=True,
            has_touch=True,
        )
        m = mobile.new_page()
        m.on('pageerror', lambda exc: errors.append('mobile: ' + str(exc)))
        m.on('console', lambda msg: errors.append('mobile: ' + msg.text) if msg.type == 'error' else None)
        m.on('requestfailed', lambda req: failed.append('mobile: ' + req.url))
        m.goto(base + '/', wait_until='networkidle')
        assert m.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
        m.screenshot(path=str(OUT / 'home-mobile.png'), full_page=False)
        m.get_by_role('button', name='Open navigation menu').click()
        assert m.get_by_role('navigation', name='Mobile navigation').is_visible()
        m.get_by_role('navigation', name='Mobile navigation').get_by_role('link', name='Gallery').click()
        m.wait_for_url(base + '/gallery')
        assert m.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1')
        m.goto(base + '/gallery/portrait', wait_until='networkidle')
        m.locator('#main-content button[aria-label^="View "]').first.click()
        dialog = m.get_by_role('dialog')
        dialog.wait_for()
        m.evaluate('''() => {
          const target = document.querySelector('[role="dialog"]');
          const start = new Touch({ identifier: 1, target, clientX: 320, clientY: 380 });
          const end = new Touch({ identifier: 1, target, clientX: 90, clientY: 385 });
          target.dispatchEvent(new TouchEvent('touchstart', { bubbles: true, changedTouches: [start], touches: [start] }));
          target.dispatchEvent(new TouchEvent('touchend', { bubbles: true, changedTouches: [end], touches: [] }));
        }''')
        assert m.get_by_text('02 / 04', exact=True).count() == 1
        m.get_by_role('button', name='Close image viewer').click()
        dialog.wait_for(state='detached')

        for slug in expected:
            m.goto(base + f'/gallery/{slug}', wait_until='domcontentloaded')
            m.locator('#genre-title').wait_for()
            assert m.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'), f'mobile overflow: {slug}'

        for route in ['/gallery', '/about', '/contact']:
            m.goto(base + route, wait_until='domcontentloaded')
            m.locator('h1').wait_for()
            assert m.evaluate('document.documentElement.scrollWidth <= window.innerWidth + 1'), f'mobile overflow: {route}'

        mobile.close()
        context.close()
        browser.close()
finally:
    server.shutdown()
    server.server_close()

print(json.dumps({
    'genres_tested': 14,
    'featured_frames': 8,
    'lightbox': ['mouse', 'keyboard', 'touch swipe', 'route preserved'],
    'layouts': ['390px', '1440px'],
    'console_errors': errors,
    'failed_requests': failed,
}, indent=2))
assert not errors, errors
assert not failed, failed
