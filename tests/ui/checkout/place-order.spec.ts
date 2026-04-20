/**
 * Place Order Tests
 * ==================
 * TC14: Place Order — Register while Checkout
 * TC15: Place Order — Register before Checkout
 * TC16: Place Order — Login before Checkout
 * TC23: Verify address details in checkout page
 * TC24: Download Invoice after purchase order
 */

import { test, expect } from '../../../src/fixtures/test-fixtures';
import { generateUser, generatePaymentInfo } from '../../../src/utils/test-data-generator';
import { allureStep, setSeverity, setFeature } from '../../../src/utils/allure-helper';

test.describe('Place Order @regression', () => {

  test('TC14: Place Order — Register while Checkout @smoke', async ({
    homePage, productsPage, cartPage, loginPage, signupPage, checkoutPage, paymentPage,
  }) => {
    setSeverity('critical');
    setFeature('Checkout');
    const user = generateUser();
    const payment = generatePaymentInfo();

    await allureStep('Add product to cart', async () => {
      await homePage.goto();
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
    });

    await allureStep('Proceed to checkout', async () => {
      await cartPage.verifyCartPageDisplayed();
      await cartPage.clickProceedToCheckout();
    });

    await allureStep('Click Register/Login from checkout modal', async () => {
      await cartPage.clickRegisterLoginFromCheckoutModal();
    });

    await allureStep('Register new account', async () => {
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Go to cart and proceed to checkout', async () => {
      await homePage.clickCart();
      await cartPage.clickProceedToCheckout();
    });

    await allureStep('Review order and place order', async () => {
      await checkoutPage.verifyCheckoutPage();
      await checkoutPage.enterComment('Please deliver ASAP');
      await checkoutPage.clickPlaceOrder();
    });

    await allureStep('Fill payment and confirm', async () => {
      await paymentPage.fillPaymentDetails(payment);
      await paymentPage.clickPayAndConfirm();
      await paymentPage.verifyOrderSuccess();
    });

    await allureStep('Delete account', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });

  test('TC15: Place Order — Register before Checkout', async ({
    homePage, productsPage, cartPage, loginPage, signupPage, checkoutPage, paymentPage,
  }) => {
    setSeverity('critical');
    setFeature('Checkout');
    const user = generateUser();
    const payment = generatePaymentInfo();

    await allureStep('Register account first', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Add products to cart', async () => {
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
    });

    await allureStep('Checkout and place order', async () => {
      await cartPage.verifyCartPageDisplayed();
      await cartPage.clickProceedToCheckout();
      await checkoutPage.verifyCheckoutPage();
      await checkoutPage.enterComment('Order from pre-registered user');
      await checkoutPage.clickPlaceOrder();
    });

    await allureStep('Pay and verify', async () => {
      await paymentPage.fillPaymentDetails(payment);
      await paymentPage.clickPayAndConfirm();
      await paymentPage.verifyOrderSuccess();
    });

    await allureStep('Delete account', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });

  test('TC16: Place Order — Login before Checkout', async ({
    homePage, productsPage, cartPage, loginPage, signupPage, checkoutPage, paymentPage,
  }) => {
    setSeverity('critical');
    setFeature('Checkout');
    const user = generateUser();
    const payment = generatePaymentInfo();

    // Create account first
    await allureStep('Create account', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.clickLogout();
    });

    // Login
    await allureStep('Login', async () => {
      await loginPage.login(user.email, user.password);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Add products and checkout', async () => {
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
      await cartPage.clickProceedToCheckout();
      await checkoutPage.enterComment('Login before checkout test');
      await checkoutPage.clickPlaceOrder();
    });

    await allureStep('Pay and verify', async () => {
      await paymentPage.fillPaymentDetails(payment);
      await paymentPage.clickPayAndConfirm();
      await paymentPage.verifyOrderSuccess();
    });

    await allureStep('Delete account', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });

  test('TC23: Verify address details in checkout page', async ({
    homePage, productsPage, cartPage, loginPage, signupPage, checkoutPage,
  }) => {
    setSeverity('normal');
    setFeature('Checkout');
    const user = generateUser();

    await allureStep('Register with address', async () => {
      await homePage.goto();
      await homePage.clickSignupLogin();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Add product and go to checkout', async () => {
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
      await cartPage.clickProceedToCheckout();
    });

    await allureStep('Verify delivery address', async () => {
      await checkoutPage.verifyDeliveryAddressContains(user.firstName);
      await checkoutPage.verifyDeliveryAddressContains(user.address1);
    });

    await allureStep('Verify billing address', async () => {
      await checkoutPage.verifyBillingAddressContains(user.firstName);
      await checkoutPage.verifyBillingAddressContains(user.address1);
    });

    await allureStep('Cleanup', async () => {
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });

  test('TC24: Download Invoice after purchase order', async ({
    homePage, productsPage, cartPage, loginPage, signupPage, checkoutPage, paymentPage,
  }) => {
    setSeverity('normal');
    setFeature('Checkout');
    const user = generateUser();
    const payment = generatePaymentInfo();

    await allureStep('Add product to cart', async () => {
      await homePage.goto();
      await homePage.clickProducts();
      await productsPage.hoverAndAddToCart(0);
      await productsPage.clickViewCartFromModal();
    });

    await allureStep('Register during checkout', async () => {
      await cartPage.clickProceedToCheckout();
      await cartPage.clickRegisterLoginFromCheckoutModal();
      await loginPage.startSignup(user.name, user.email);
      await signupPage.completeRegistration(user);
      await homePage.verifyLoggedInAs(user.name);
    });

    await allureStep('Complete checkout', async () => {
      await homePage.clickCart();
      await cartPage.clickProceedToCheckout();
      await checkoutPage.enterComment('Invoice download test');
      await checkoutPage.clickPlaceOrder();
      await paymentPage.fillPaymentDetails(payment);
      await paymentPage.clickPayAndConfirm();
      await paymentPage.verifyOrderSuccess();
    });

    await allureStep('Download invoice', async () => {
      await paymentPage.clickDownloadInvoice();
    });

    await allureStep('Continue and delete account', async () => {
      await paymentPage.clickContinue();
      await homePage.clickDeleteAccount();
      await signupPage.verifyAccountDeleted();
      await signupPage.clickContinue();
    });
  });
});
