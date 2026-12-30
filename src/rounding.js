// Rounding helpers shared with the back-office invoice totals.

function bankersRound(value) {
  const floor = Math.floor(value);
  const diff = value - floor;
  if (diff > 0.5) return floor + 1;
  if (diff < 0.5) return floor;
  return floor % 2 === 0 ? floor : floor + 1;
}

function percentOf(cents, pct) {
  return Math.round((cents * pct) / 100);
}

module.exports = { bankersRound, percentOf };
