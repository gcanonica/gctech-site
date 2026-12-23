// Playwright CLI run-code --filename=qa/browser-style.js (servidor local na porta 8771)
async page => {
  const origin = 'http://127.0.0.1:8771';
  await page.goto(origin + '/sitemap.xml');
  const paths = await page.locator('loc').evaluateAll(nodes => nodes.map(n => new URL(n.textContent).pathname));
  if (!paths.includes('/')) throw new Error('Sitemap sem página inicial');
  paths.push('/404.html');
  const errors = [];
  const widths = [320, 390, 768, 901, 1440];
  for (const width of widths) {
    await page.setViewportSize({ width, height: 900 });
    let reference;
    for (const path of paths) {
      await page.goto(origin + path, { waitUntil: 'domcontentloaded' });
      const result = await page.evaluate(async () => {
        await document.fonts.ready;
        const get = selector => document.querySelector(selector);
        if (get('main.lk')) {
          return { hubOverflow: document.documentElement.scrollWidth > innerWidth };
        }
        const logos = [...document.querySelectorAll('.brand img')];
        await Promise.all(logos.map(img => img.decode()));
        const style = selector => {
          const element = get(selector);
          const { x, y } = element.getBoundingClientRect();
          const css = getComputedStyle(element);
          return [x, y, css.font, css.letterSpacing, css.marginTop];
        };
        const menu = get('[data-menu-toggle]');
        if (menu.offsetWidth) menu.click();
        const nav = get(menu.offsetWidth ? '.mobile-nav' : '.desktop-nav');
        const links = [...nav.querySelectorAll('a')].map(a => [a.textContent, a.pathname, a.hash]);
        const visible = nav.offsetWidth && nav.lastElementChild.getBoundingClientRect().right <= innerWidth;
        if (menu.offsetWidth) menu.click();
        return {
          overflow: document.documentElement.scrollWidth > innerWidth,
          menu: !!visible && menu.getAttribute('aria-expanded') === 'false',
          links, logos: logos.map(img => [img.src, img.width, img.height]),
          header: get('header').offsetHeight, brand: style('header .brand'),
          eyebrow: style('.eyebrow'), title: style('h1'),
          lead: style('.hero-copy, .service-lead').slice(2)
        };
      });
      if (result.hubOverflow !== undefined) {
        if (result.hubOverflow) errors.push([width, path, 'overflow']);
        continue;
      }
      reference ??= result;
      for (const key of Object.keys(result)) {
        if (JSON.stringify(result[key]) !== JSON.stringify(reference[key])) errors.push([width, path, key]);
      }
      if (result.overflow || !result.menu || result.logos.length !== 2) errors.push([width, path, 'layout']);
    }
  }
  if (errors.length) throw new Error(JSON.stringify(errors));
  return { pages: paths.length, widths };
}
