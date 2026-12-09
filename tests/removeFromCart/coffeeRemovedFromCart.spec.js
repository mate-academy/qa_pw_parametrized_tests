import { test } from '../_fixtures/fixtures';
import { coffeeTestParameters } from '../../src/common/testData/coffeeTestParameters';

coffeeTestParameters().forEach(({ coffee }) => {
  test(`Check ${coffee} removed from Cart after clicking remove`, async ({
    cartPage,
    menuPage,
  }) => {
    await menuPage.open();
    await menuPage.clickCoffeeCup(coffee);

    await menuPage.clickCartLink();
    await cartPage.waitForLoading();

    await cartPage.assertCoffeeItemIsVisible(coffee);
    await cartPage.clickRemoveAllCoffeeButton(coffee);

    await cartPage.assertCoffeeItemIsHidden(coffee);
    await cartPage.assertNoCoffeeMessageIsVisible();
  });
});
