import { COFFEE_NAMES, COFFEE_PRICES } from '../../constants';

export function coffeeTestParameters() {
  return Object.entries(COFFEE_NAMES).map(([key, name]) => ({
    coffee: name,
    price: COFFEE_PRICES[key],
  }));
}
