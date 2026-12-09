import { test } from '../_fixtures/fixtures';
import { totalPriceFormatStr } from '../../src/common/priceFormatters';
import { coffeeTestParameters } from '../../src/common/testData/coffeeTestParameters';

coffeeTestParameters().forEach(({ coffee, price }) => {
  test(`Check ${coffee} cost is added to Total on menu page`, async ({
    menuPage,
  }) => {
    const totalPriceStr = totalPriceFormatStr(price);

    await menuPage.open();
    await menuPage.clickCoffeeCup(coffee);

    await menuPage.assertTotalCheckoutContainsValue(totalPriceStr);
  });
});
