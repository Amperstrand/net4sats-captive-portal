const { test, expect } = require('@playwright/test');
const CashuPage = require('./pages/CashuPage');

test.describe('Cashu Payment Flow', () => {
  let page;
  let cashu;

  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();
    cashu = new CashuPage(page);
    await cashu.navigate();
  });

  test.afterEach(async () => {
    await page.close();
  });

  test('Lightning is default active tab, switching to Cashu activates it', async () => {
    const activeTabBefore = cashu.getActiveTab();
    const textBefore = await activeTabBefore.textContent();
    expect(textBefore).toContain('Lightning');

    await cashu.switchToCashu();
    const activeTabAfter = cashu.getActiveTab();
    await expect(activeTabAfter).toHaveAttribute('data-active', 'true');
    const textAfter = await activeTabAfter.textContent();
    expect(textAfter).toContain('Cashu');
  });

  test('empty state: input placeholder and disabled purchase button', async () => {
    await cashu.switchToCashu();
    const input = cashu.getTokenInput();
    await expect(input).toBeVisible();
    await expect(input).toHaveAttribute('placeholder', 'cashuxyz…');

    const disabledBtn = cashu.getDisabledPurchaseButton();
    await expect(disabledBtn).toBeVisible();
    await expect(disabledBtn).toBeDisabled();
  });

  test('paste invalid text (not cashu): CU101 error shows', async () => {
    await cashu.switchToCashu();
    await cashu.fillToken('invalid_text_not_cashu');
    await expect(page.locator('.status.error')).toBeVisible();
    const errorLabel = await cashu.getErrorLabel().textContent();
    expect(errorLabel).toContain('Invalid token format');
    const errorCode = await cashu.getErrorCode().textContent();
    expect(errorCode).toContain('CU101');
  });

  test('paste garbage starting with "cashu": CU102 error shows', async () => {
    await cashu.switchToCashu();
    await cashu.fillToken('cashuGarbageToken12345');
    await expect(page.locator('.status.error')).toBeVisible();
    const errorCode = await cashu.getErrorCode().textContent();
    expect(errorCode).toContain('CU102');
  });

  test('paste valid token (420 sats): success indicator shows, amount displays', async () => {
    await cashu.switchToCashu();
    await cashu.fillToken(CashuPage.VALID_TOKEN_420);
    await expect(page.locator('.status.success')).toBeVisible({ timeout: 10000 });
    const amount = await cashu.getTokenAmount().textContent();
    expect(amount).toContain('420');
    expect(amount).toContain('sat');
  });

  test('token input can be cleared with X button', async () => {
    await cashu.switchToCashu();
    await cashu.fillToken('some text');
    await expect(page.locator('.tollgate-captive-portal-method-input-actions button.cancel')).toBeVisible();
    await cashu.clearToken();
    await expect(cashu.getTokenInput()).toHaveValue('');
  });

  test('screenshot: cashu valid token state', async () => {
    await cashu.switchToCashu();
    await cashu.fillToken(CashuPage.VALID_TOKEN_420);
    await expect(page.locator('.status.success')).toBeVisible({ timeout: 10000 });
    await page.screenshot({ path: 'tests/screenshots/cashu-valid-token.png', fullPage: true });
  });
});
