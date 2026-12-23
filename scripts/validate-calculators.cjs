const assert = require("node:assert/strict");
const {
  landUnitSqft,
  calculateEmi,
  calculateAffordablePrincipal,
  calculateRecurringFutureValue,
  calculateCumulativeFd,
  calculatePayoutFd
} = require("../calculators.js");

function close(actual, expected, message, tolerance = 0.01) {
  assert.ok(Number.isFinite(actual) && Math.abs(actual - expected) <= tolerance, `${message}: expected ${expected}, got ${actual}`);
}

function validateEmi() {
  const loan = calculateEmi(1000000, 12, 12);
  close(loan.emi, 88848.79, "EMI for 10 lakh at 12% over 12 months");
  close(loan.total, loan.emi * 12, "EMI total");
  close(loan.interest, loan.total - 1000000, "EMI interest");

  // Paying the EMI every month must clear the loan exactly.
  const home = calculateEmi(5000000, 9.5, 240);
  let balance = 5000000;
  for (let month = 0; month < 240; month += 1) {
    balance += balance * (9.5 / 1200) - home.emi;
  }
  close(balance, 0, "balance after the last EMI", 0.1);

  const interestFree = calculateEmi(120000, 0, 12);
  assert.equal(interestFree.emi, 10000, "zero interest EMI");
  assert.equal(interestFree.interest, 0, "zero interest total interest");
  assert.deepEqual(calculateEmi("", "", ""), { emi: 0, interest: 0, total: 0, months: 1 }, "empty EMI input");
  assert.equal(calculateEmi(-500, 10, 12).emi, 0, "negative principal");
}

function validateAffordability() {
  close(calculateAffordablePrincipal(88848.79, 12, 12), 1000000, "affordable principal must reverse the EMI", 0.1);
  assert.equal(calculateAffordablePrincipal(10000, 0, 12), 120000, "zero interest affordable principal");
  assert.equal(calculateAffordablePrincipal("", "", ""), 0, "empty affordability input");
}

function validateRecurring() {
  // Each payment is made at the end of its period.
  let value = 0;
  for (let month = 0; month < 60; month += 1) {
    value = value * (1 + 0.12 / 12) + 5000;
  }
  const sip = calculateRecurringFutureValue(5000, 12, 60, 12);
  close(sip.maturity, value, "monthly savings maturity");
  assert.equal(sip.invested, 300000, "monthly savings invested");
  close(sip.returns, value - 300000, "monthly savings returns");
  assert.deepEqual(calculateRecurringFutureValue(5000, 0, 12, 12), { maturity: 60000, invested: 60000, returns: 0, periods: 12 }, "zero interest savings");
  assert.deepEqual(calculateRecurringFutureValue("", "", "", ""), { maturity: 0, invested: 0, returns: 0, periods: 0 }, "empty savings input");
}

function validateFixedDeposits() {
  const cumulative = calculateCumulativeFd(100000, 10, 12, 4);
  close(cumulative.maturity, 110381.29, "quarterly compounding for one year");
  close(cumulative.returns, 10381.29, "quarterly compounding returns");
  close(calculateCumulativeFd(100000, 10, 24, 1).maturity, 121000, "yearly compounding for two years");
  assert.deepEqual(calculateCumulativeFd(100000, 0, 12, 4), { maturity: 100000, returns: 0, months: 12 }, "zero interest deposit");
  assert.deepEqual(calculateCumulativeFd("", "", "", ""), { maturity: 0, returns: 0, months: 1 }, "empty deposit input");

  const payout = calculatePayoutFd(100000, 12, 24, 4);
  close(payout.payout, 3000, "quarterly payout");
  close(payout.totalInterest, 24000, "payout interest over two years");
  assert.deepEqual(calculatePayoutFd(100000, 0, 12, 4), { payout: 0, totalInterest: 0, months: 12 }, "zero interest payout");
  assert.deepEqual(calculatePayoutFd("", "", "", ""), { payout: 0, totalInterest: 0, months: 1 }, "empty payout input");
}

function validateLandUnits() {
  const { ropani, aana, paisa, daam, bigha, kattha, dhur, sqft, sqm } = landUnitSqft;
  assert.equal(ropani, 16 * aana, "1 ropani is 16 aana");
  assert.equal(aana, 4 * paisa, "1 aana is 4 paisa");
  assert.equal(paisa, 4 * daam, "1 paisa is 4 daam");
  assert.equal(bigha, 20 * kattha, "1 bigha is 20 kattha");
  assert.equal(kattha, 20 * dhur, "1 kattha is 20 dhur");
  assert.equal(sqft, 1, "square feet is the base unit");
  close(sqm, 1 / (0.3048 ** 2), "square metre from the exact foot", 1e-9);
  close(ropani / sqm, 508.74, "1 ropani in square metres");
  close(bigha / sqm, 6772.63, "1 bigha in square metres");
}

validateEmi();
validateAffordability();
validateRecurring();
validateFixedDeposits();
validateLandUnits();
console.log("Calculator checks passed");
