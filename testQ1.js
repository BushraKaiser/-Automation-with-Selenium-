const { Builder, By, until } = require('selenium-webdriver');

async function runLockedOutUserTest() {
  let driver;

  try {
    driver = await new Builder().forBrowser('chrome').build();

    console.log('Opening Sauce Demo login page...');
    await driver.get('https://www.saucedemo.com/');

    await driver.findElement(By.id('user-name')).sendKeys('locked_out_user');
    await driver.findElement(By.id('password')).sendKeys('secret_sauce');
    await driver.findElement(By.id('login-button')).click();

    const errorLocator = By.css('h3[data-test="error"]');
    const errorElement = await driver.wait(until.elementLocated(errorLocator), 10000);
    const errorMessage = await errorElement.getText();

    console.log('Error message displayed:', errorMessage);

    if (errorMessage.includes('locked out') || errorMessage.includes('locked_out_user')) {
      console.log('✓ Verified locked out user error message.');
    } else {
      throw new Error('Unexpected error message: ' + errorMessage);
    }

    console.log('Pausing for 3 seconds...');
    await driver.sleep(3000);

  } catch (error) {
    console.error('Test failed:', error.message);
    process.exitCode = 1;
  } finally {
    if (driver) {
      await driver.quit();
      console.log('Browser closed.');
    }
  }
}

runLockedOutUserTest();
