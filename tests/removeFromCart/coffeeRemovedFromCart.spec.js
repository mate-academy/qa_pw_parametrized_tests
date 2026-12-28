import { test } from '../_fixtures/fixtures';
import { COFFEE_NAMES } from '../../src/constants';

let testParameters = [];

for (const value of Object.values(COFFEE_NAMES)) {
  testParameters.push({ coffeeName: value });
}

testParameters.forEach(({ coffeeName }) => {
  test(`Check ${coffeeName} removed from the Cart`, async ({
    menuPage,
    cartPage,
  }) => {
    await menuPage.open();
    await menuPage.clickCoffeeCup(coffeeName);

    await menuPage.clickCartLink();
    await cartPage.waitForLoading();

    await cartPage.clickRemoveAllButton(coffeeName);
    await cartPage.assertNoCoffeeMessageIsVisible();
  });
});
