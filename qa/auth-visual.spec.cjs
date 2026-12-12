const { test, expect } = require('@playwright/test');
const { AxeBuilder } = require('@axe-core/playwright');
const fs = require('node:fs');
const out = '/workspace/mbway-visual-tools/auth-refinement';
fs.mkdirSync(out,{recursive:true});
for(const route of ['login','register']) {
 for(const [name, viewport] of Object.entries({desktop:{width:1440,height:1000},wide:{width:1920,height:1080},mobile:{width:390,height:844}})) {
  test(`${route} festive composition and accessibility ${name}`,async({page})=>{
   await page.setViewportSize(viewport);
   const errors=[];page.on('pageerror',e=>errors.push(e.message));
   await page.goto('/'+route);await page.evaluate(()=>document.fonts.ready);
   await expect(page.locator('.auth-atmosphere')).toBeVisible();
   await expect(page.getByLabel(route==='login'?'Email':'Email profissional',{exact:true})).toBeVisible();
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBe(true);
   if(name==='mobile') {
    const foot=await page.locator('.form-foot').boundingBox();
    const copilot=await page.locator('.copilot-fab').boundingBox();
    expect(copilot.y).toBeGreaterThanOrEqual(foot.y+foot.height);
   }
   expect(await page.locator('.festive-ornament').first().evaluate(e=>getComputedStyle(e).animationName)).toBe('none');
   await page.screenshot({path:`${out}/${route}-${name}.png`,fullPage:true,animations:'disabled'});
   const audit=await new AxeBuilder({page}).withTags(['wcag2a','wcag2aa','wcag21aa']).analyze();
   fs.writeFileSync(`${out}/axe-${route}-${name}.json`,JSON.stringify(audit.violations,null,2));
   expect(audit.violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)}))).toEqual([]);
   expect(errors).toEqual([]);
  });
 }
}
test('festive animation can be paused and resumed with keyboard',async({page})=>{
 await page.emulateMedia({reducedMotion:'no-preference'});await page.goto('/login');
 const button=page.getByRole('button',{name:'Pausar animação decorativa'});
 await button.focus();await page.keyboard.press('Enter');
 await expect(page.getByRole('button',{name:'Retomar animação decorativa'})).toHaveAttribute('aria-pressed','true');
 expect(await page.locator('.festive-ornament').first().evaluate(e=>getComputedStyle(e).animationPlayState)).toBe('paused');
 await page.keyboard.press('Enter');
 expect(await page.locator('.festive-ornament').first().evaluate(e=>getComputedStyle(e).animationPlayState)).toBe('running');
});
