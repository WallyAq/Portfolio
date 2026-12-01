import { chromium } from 'playwright'
import assert from 'node:assert/strict'
const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || 'C:/Program Files/Google/Chrome/Application/chrome.exe'})
const page = await browser.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
await page.goto('http://127.0.0.1:5173/')
await page.locator('canvas').waitFor()
await page.waitForFunction(() => document.querySelector('canvas').width > 0)
const capture = () => page.locator('canvas').evaluate(el => el.toDataURL())
const still = await capture()
await page.waitForTimeout(180)
assert.ok(await capture() === still, 'A cena deve permanecer estática com movimento reduzido')
await page.emulateMedia({reducedMotion:'no-preference'})
await page.waitForFunction(previous => document.querySelector('canvas').toDataURL() !== previous, still)
await page.evaluate(() => window.scrollTo({top:1800,behavior:'instant'}))
await page.waitForTimeout(200)
const offscreen = await capture()
await page.waitForTimeout(180)
assert.ok(await capture() === offscreen, 'A animação deve parar fora da tela')
console.log('OK: cena estática com movimento reduzido; animação ativa quando permitida; pausa fora da tela.')

const strokeProgress = (selector) => page.locator(selector).evaluate(element => {
  const dash = getComputedStyle(element).strokeDasharray
  return dash === 'none' ? 1 : Number.parseFloat(dash)
})
const shapes = [
  { name: 'design', root: '.interlude-design' },
  { name: 'about', root: '.interlude-about' },
]
for (const width of [1440, 390]) {
  await page.setViewportSize({ width, height: 900 })
  await page.goto('http://127.0.0.1:5173/')
  for (const shape of shapes) {
    assert.equal(await strokeProgress(`${shape.root} .triangle-outline`), 0, 'O traço deve aguardar a seção entrar na tela')
    assert.equal(await strokeProgress(`${shape.root} .triangle-base`), 0, 'A base deve começar oculta')
  }
  for (const shape of shapes) {
    const outline = `${shape.root} .triangle-outline`
    const base = `${shape.root} .triangle-base`
    await page.locator(shape.root).scrollIntoViewIfNeeded()
    await page.waitForFunction(selector => {
      const progress = Number.parseFloat(getComputedStyle(document.querySelector(selector)).strokeDasharray)
      return progress > 0.2 && progress < 0.8
    }, outline)
    assert.equal(await strokeProgress(base), 0, 'A base deve aguardar o desenho das laterais')
    await page.locator(shape.root).screenshot({ path: `test-results/animations/triangle-${shape.name}-${width}-drawing.png` })
    await page.waitForFunction(selector => Number.parseFloat(getComputedStyle(document.querySelector(selector)).strokeDasharray) >= 0.999, base)
    assert.ok(await strokeProgress(outline) >= 0.999, 'As laterais devem estar completas antes da base')
    for (const path of await page.locator(`${shape.root} .triangle-detail, ${shape.root} .interlude-orbit path`).all()) {
      await page.waitForFunction(element => Number.parseFloat(getComputedStyle(element).strokeDasharray) >= 0.999, await path.elementHandle())
    }
    await page.locator(shape.root).screenshot({ path: `test-results/animations/triangle-${shape.name}-${width}-complete.png` })
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }))
  for (const shape of shapes) {
    await page.locator(shape.root).scrollIntoViewIfNeeded()
    assert.ok(await strokeProgress(`${shape.root} .triangle-base`) >= 0.999, 'O desenho deve permanecer completo ao voltar à seção')
  }
}
await page.emulateMedia({ reducedMotion: 'reduce' })
await page.goto('http://127.0.0.1:5173/')
for (const path of await page.locator('.interlude-triangle path, .interlude-orbit path').all()) {
  const dash = await path.evaluate(element => getComputedStyle(element).strokeDasharray)
  assert.ok(dash === 'none' || Number.parseFloat(dash) === 1, 'Movimento reduzido deve mostrar todas as formas completas')
}
console.log('OK: todos os triângulos, detalhes e quadrados desenhados na entrada em desktop e celular; movimento reduzido respeitado.')
await browser.close()
