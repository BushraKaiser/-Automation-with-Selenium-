const { Builder, By, until } = require('selenium-webdriver');
(async () => {
  let driver;
  try {
    driver = await new Builder().forBrowser('chrome').build();
    await driver.get('https://www.saucedemo.com/');
    await driver.findElement(By.id('user-name')).sendKeys('standard_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();
    await driver.wait(until.elementLocated(By.css('a.shopping_cart_link')), 10000);
    const cartLink = await driver.findElement(By.css('a.shopping_cart_link'));
    await cartLink.click();
    await driver.wait(until.urlContains('cart.html'), 10000);
    const body = await driver.findElement(By.css('body')).getAttribute('outerHTML');
    console.log(body.slice(0, 5000));
  } catch (e) {
    console.error('ERR', e && e.message);
  } finally {
    if (driver) await driver.quit();
  }
})();
