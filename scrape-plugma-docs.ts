import { chromium } from 'playwright';

async function scrapePlugmaDocs() {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  try {
    console.log('Navigating to Plugma docs...');
    await page.goto('https://www.plugma.dev/docs/getting-started', {
      waitUntil: 'networkidle',
      timeout: 30000
    });

    await page.waitForTimeout(2000);

    const content = await page.evaluate(() => {
      const main = document.querySelector('main') || document.body;
      return {
        title: document.title,
        html: main.innerHTML,
        headings: Array.from(document.querySelectorAll('h1, h2, h3, h4')).map(h => ({
          level: h.tagName,
          text: h.textContent?.trim()
        })),
        codeBlocks: Array.from(document.querySelectorAll('pre code, code')).map(code => ({
          language: code.className,
          code: code.textContent?.trim()
        })),
        text: main.textContent?.trim()
      };
    });

    console.log('=== PLUGMA GETTING STARTED ===\n');
    console.log(content.text);

  } catch (error) {
    console.error('Error:', error);
  } finally {
    await browser.close();
  }
}

scrapePlugmaDocs();
