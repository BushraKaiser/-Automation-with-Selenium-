# Sauce Demo Selenium Test Suite

This repository contains three Selenium WebDriver test scripts for the Sauce Demo application (`https://www.saucedemo.com/`). Each test is implemented in plain Node.js using CommonJS imports.

## Files

- `testQ1.js` - Verifies login with `locked_out_user` and validates the displayed error message.
- `testQ2.js` - Logs in with `standard_user`, resets app state, adds three items to the cart, completes the checkout flow, verifies the success message, resets app state again, and logs out.
- `testQ3.js` - Logs in with `performance_glitch_user`, resets app state, filters products from Z to A, adds the first product to the cart, verifies checkout details, completes the order, validates the success message, resets app state, and logs out.

## Prerequisites

- Node.js installed
- Chrome browser installed
- `selenium-webdriver` dependency installed

## Install dependencies

From the repository root:

```bash
npm install
```

## Run tests

Run a single test file with Node:

```bash
node testQ1.js
node testQ2.js
node testQ3.js
```

## Notes

- The scripts use `selenium-webdriver` and open Chrome via the default WebDriver configuration.
- If ChromeDriver is not available on your PATH, install or configure it separately.
- The tests rely on the Sauce Demo page structure and may require updates if the site changes.

## Recommended Improvements

- Add explicit waits instead of long `sleep()` calls for better reliability.
- Convert the scripts into a proper test runner (`Mocha`, `Jest`, etc.) for better reporting.
- Add environment-specific configuration for browser selection and timeouts.
