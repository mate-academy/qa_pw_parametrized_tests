import { test } from '../_fixtures/fixtures';
import { priceFormatStr } from '../../src/common/priceFormatters';
import { coffeeTestParameters } from '../../src/common/testData/coffeeTestParameters';

coffeeTestParameters().forEach(({ coffee, price }) => {
  test(`Check ${coffee} cup has correct cost`, async ({ menuPage }) => {
    const priceStr = priceFormatStr(price);

    await menuPage.open();

    await menuPage.assertCoffeeCupCostHasValue(coffee, priceStr);
  });
});
