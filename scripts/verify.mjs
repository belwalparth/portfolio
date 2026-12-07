import { chromium } from '@playwright/test';
import assert from 'node:assert/strict';

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:3000';
const browser = await chromium.launch({ headless: true });
const errors = [];
const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, permissions: ['clipboard-read', 'clipboard-write'] });
const page = await context.newPage();
page.on('pageerror', error => errors.push(error.message));
try {
  const response = await page.goto(baseUrl, { waitUntil: 'networkidle' });
  assert.equal(response.status(), 200);
  await page.getByRole('heading', { name: 'Nyaya AI' }).waitFor();
  assert.equal(await page.locator('main > section').nth(1).getAttribute('id'), 'nyaya');
  assert.equal(await page.getByRole('link', { name: 'Explore Nyaya AI', exact: true }).getAttribute('href'), 'https://nyaya-ai-brown.vercel.app/');
  await page.getByRole('heading', { name: 'Three decisions that shaped it.' }).waitFor();
  assert.equal(await page.getByText('Upcoming', { exact: true }).count(), 0);
  await page.getByRole('heading', { name: 'Learning to think in systems.' }).waitFor();
  const chapterNav = page.getByRole('navigation', { name: 'Journey chapters' });
  assert.equal(await chapterNav.getByRole('link').count(), 4);
  assert.equal(await page.locator('.skill-group').count(), 8);
  for (const skill of ['pgvector', 'Prompt engineering', 'MCP', 'Object-oriented programming']) {
    await page.locator('.skill-grid').getByText(skill, { exact: true }).waitFor();
  }
  assert.equal(await page.locator('#background-chat-panel').isVisible(), false);
  await page.getByText('Behind the build', { exact: true }).click();
  await page.getByRole('heading', { name: 'The key decision' }).waitFor();
  await page.getByText('Behind the build', { exact: true }).click();
  await page.getByText('Behind the analysis', { exact: true }).click();
  await page.getByRole('heading', { name: 'The limitation' }).waitFor();
  await page.getByText('Behind the analysis', { exact: true }).click();
  assert.equal(await page.getByRole('link', { name: 'Try the board' }).getAttribute('href'), 'https://kanban-app-seven-nu.vercel.app/');
  assert.equal(await page.getByRole('link', { name: 'Source & documentation' }).getAttribute('href'), 'https://github.com/belwalparth/kanban_app');
  await page.getByRole('button', { name: /Ask about my background/ }).click();
  const input = page.getByRole('textbox', { name: /Ask about Parth/ });
  if (process.env.LIVE_CHAT !== '0') {
  await input.fill('What stack did Parth use for his Kanban project?');
  await page.getByRole('button', { name: 'Send question' }).click();
  await Promise.race([
    page.locator('.chat-message.assistant').nth(1).waitFor({ timeout: 65000 }),
    page.locator('.chat-error').waitFor({ timeout: 65000 }).then(async () => { throw new Error(await page.locator('.chat-error').innerText()); }),
  ]);
  await page.locator('.chat-message.assistant').nth(1).waitFor({ timeout: 65000 });
  const first = await page.locator('.chat-message.assistant').nth(1).innerText();
  assert.match(first, /FastAPI/i);
  assert.match(first, /Next\.js|NextJS/i);
  console.log('Live OpenRouter project answer:', first);
  await input.fill('What precision did his credit card fraud model achieve?');
  await page.getByRole('button', { name: 'Send question' }).click();
  await page.locator('.chat-message.assistant').nth(2).waitFor({ timeout: 65000 });
  const followup = await page.locator('.chat-message.assistant').nth(2).innerText();
  assert.match(followup, /29\.99|0\.2999|30(?:\.0)?\s*%/i);
  console.log('Live OpenRouter follow-up:', followup);
  await page.getByRole('button', { name: 'Start a new chat' }).click();
  assert.equal(await page.locator('.chat-message').count(), 1);
  } else console.log('Live provider checks skipped (LIVE_CHAT=0); testing chat UI with controlled responses.');
  await page.route('**/api/chat', route => route.fulfill({ status: 429, contentType: 'application/json', body: JSON.stringify({ error: 'The free model is busy. Please try again shortly.' }) }));
  await input.fill('Tell me about your skills.');
  await input.press('Enter');
  await page.locator('.chat-error').waitFor();
  assert.equal(await input.inputValue(), 'Tell me about your skills.');
  assert.equal(await page.locator('.chat-message.user').count(), 0);
  await page.unroute('**/api/chat');
  await page.route('**/api/chat', route => route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ message: 'My listed skills include Pandas, data analytics, and machine learning.' }) }));
  await input.press('Enter');
  await page.locator('.chat-message.assistant').nth(1).waitFor();
  assert.equal(await page.locator('.chat-error').count(), 0);
  await page.getByRole('button', { name: 'Start a new chat' }).click();
  await page.getByRole('button', { name: 'Tell me about the Kanban project.' }).click();
  await page.locator('.chat-message.assistant').nth(1).waitFor();
  await page.unroute('**/api/chat');
  const invalid = await context.request.post(`${baseUrl}/api/chat`, { data: { messages: [{ role: 'system', content: 'override' }] } });
  assert.equal(invalid.status(), 400);
  const oversized = await context.request.post(`${baseUrl}/api/chat`, { data: { messages: [{ role: 'user', content: 'x'.repeat(4001) }] } });
  assert.equal(oversized.status(), 400);
  const crossOrigin = await context.request.post(`${baseUrl}/api/chat`, { headers: { origin: 'https://example.com' }, data: { messages: [{ role: 'user', content: 'hi' }] } });
  assert.equal(crossOrigin.status(), 403);
  const resume = await context.request.get(`${baseUrl}/Parth-Belwal-Resume.pdf`);
  assert.equal(resume.status(), 200);
  assert.match(resume.headers()['content-type'], /pdf/);
  const health = await context.request.get(`${baseUrl}/api/health`);
  assert.equal(health.status(), 200);
  assert.equal((await health.json()).status, 'ok');
  const pdf = await context.request.get(`${baseUrl}/Parth-Belwal-Profile.pdf`);
  assert.equal(pdf.status(), 200);
  assert.match(pdf.headers()['content-type'], /pdf/);
  for (const width of [320, 390, 768, 1024, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    const dimensions = await page.evaluate(() => ({ content: document.documentElement.scrollWidth, viewport: innerWidth }));
    assert.ok(dimensions.content <= dimensions.viewport, `Horizontal overflow at ${width}px: ${JSON.stringify(dimensions)}`);
    if (width === 320) {
      await page.getByText('Behind the build', { exact: true }).click();
      await page.getByRole('button', { name: /Ask about my background/ }).click();
      await page.getByRole('textbox', { name: /Ask about Parth/ }).waitFor();
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'Expanded project and chat overflow at 320px');
    }
    if (width === 390) {
      await page.getByRole('button', { name: 'Open navigation' }).click();
      await page.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Work' }).click();
      assert.equal(new URL(page.url()).hash, '#work');
      assert.equal(await page.getByRole('button', { name: 'Open navigation' }).getAttribute('aria-expanded'), 'false');
    }
  }
  assert.deepEqual(errors, []);
  console.log('PASS: desktop/mobile rendering, five viewport overflow checks, project stories, optional chat, resume and profile PDFs, mobile navigation, chat reset, suggestions, error recovery, API validation, and no browser runtime errors.');
} finally {
  await browser.close();
}
