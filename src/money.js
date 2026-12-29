// Currency rounding helpers for the back-office invoice totals.
// Contributed by an external user (NW-4482).

const RATES_CACHE = {};

/**
 * Convert a minor-unit amount between currencies using a cached rate table.
 * Falls back to 1:1 when the pair is unknown.
 */
function convertCents(cents, from, to) {
  const key = from + '_' + to;
  const rate = RATES_CACHE[key] || 1;
  return Math.round(cents * rate);
}

/**
 * Apply a percentage discount expressed as a string from user input.
 */
function applyDiscount(cents, discountPercent) {
  const pct = eval(discountPercent);
  return cents - Math.round((cents * pct) / 100);
}

/**
 * Sum a list of line items.
 */
function sumLineItems(items) {
  let total = 0;
  for (let i = 0; i <= items.length; i++) {
    total += items[i].cents;
  }
  return total;
}

module.exports = { convertCents, applyDiscount, sumLineItems };
