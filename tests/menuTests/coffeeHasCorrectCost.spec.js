import { test } from '../_fixtures/fixtures';
import { priceFormatStr } from '../../src/common/priceFormatters';
import { COFFEE_PRICES } from '../../src/constants';

const testParameters = [
  { coffeeName: 'Espresso', price: COFFEE_PRICES.espresso },
  { coffeeName: 'Espresso Macchiato', price: COFFEE_PRICES.espressoMacchiato },
  { coffeeName: 'Cappuccino', price: COFFEE_PRICES.cappuccino },
  { coffeeName: 'Mocha', price: COFFEE_PRICES.mocha },
  { coffeeName: 'Flat White', price: COFFEE_PRICES.flatWhite },
  { coffeeName: 'Americano', price: COFFEE_PRICES.americano },
  { coffeeName: 'Cafe Latte', price: COFFEE_PRICES.cafeLatte },
  { coffeeName: 'Espresso Con Panna', price: COFFEE_PRICES.espressoConPanna },
  { coffeeName: 'Cafe Breve', price: COFFEE_PRICES.cafeBreve },
];

test.describe('Coffee cup has correct cost', () => {
  testParameters.forEach(({ coffeeName, price }) => {
    test(`Check ${coffeeName} cup has correct cost`, async ({ menuPage }) => {
      const priceStr = priceFormatStr(price);

      await menuPage.open();

      await menuPage.assertCoffeeCupCostHasValue(coffeeName, priceStr);
    });
  });
});
