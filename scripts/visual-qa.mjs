import { chromium } from 'playwright'
import { mkdir } from 'node:fs/promises'

const viewports = [
  { name: '390x844', width: 390, height: 844 },
  { name: '768x1024', width: 768, height: 1024 },
  { name: '1440x900', width: 1440, height: 900 },
  { name: '1920x1080', width: 1920, height: 1080 },
  { name: '2560x1440', width: 2560, height: 1440 },
  { name: '3840x2160', width: 3840, height: 2160 },
]

const routes = ['/', '/work', '/work/midnight-drive', '/contact', '/studio']

const browser = await chromium.launch()
const page = await browser.newPage()
await mkdir('qa-shots', { recursive: true })

for (const vp of viewports) {
  await page.setViewportSize({ width: vp.width, height: vp.height })
  for (const route of routes) {
    const slug = route === '/' ? 'home' : route.replace(/\//g, '_').replace(/^_/, '')
    await page.goto(`http://127.0.0.1:4173${route}`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(600)
    await page.screenshot({
      path: `qa-shots/${vp.name}-${slug}.png`,
      fullPage: false,
    })
  }
}

await browser.close()
console.log('Wrote screenshots to qa-shots/')
