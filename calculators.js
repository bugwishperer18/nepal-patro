// Pure loan, savings, land and day-window calculations. The page loads this file before app.js,
// and scripts/validate-calculators.cjs tests it in Node.

const landUnitSqft = {
  ropani: 5476,
  aana: 342.25,
  paisa: 85.5625,
  daam: 21.390625,
  bigha: 72900,
  kattha: 3645,
  dhur: 182.25,
  sqft: 1,
  sqm: 10.763910416709722
};

function calculateEmi(principal, annualRate, months) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeMonths = Math.max(1, Math.round(Number(months) || 1));
  const monthlyRate = Math.max(0, Number(annualRate) || 0) / 12 / 100;
  const emi = monthlyRate === 0
    ? safePrincipal / safeMonths
    : safePrincipal * monthlyRate * ((1 + monthlyRate) ** safeMonths) / (((1 + monthlyRate) ** safeMonths) - 1);
  const total = emi * safeMonths;
  return {
    emi,
    interest: Math.max(0, total - safePrincipal),
    total,
    months: safeMonths
  };
}

function calculateAffordablePrincipal(emi, annualRate, months) {
  const safeEmi = Math.max(0, Number(emi) || 0);
  const safeMonths = Math.max(1, Math.round(Number(months) || 1));
  const monthlyRate = Math.max(0, Number(annualRate) || 0) / 12 / 100;
  if (monthlyRate === 0) {
    return safeEmi * safeMonths;
  }
  return safeEmi * ((((1 + monthlyRate) ** safeMonths) - 1) / (monthlyRate * ((1 + monthlyRate) ** safeMonths)));
}

function calculateRecurringFutureValue(payment, annualRate, periods, periodsPerYear) {
  const safePayment = Math.max(0, Number(payment) || 0);
  const safePeriods = Math.max(0, Math.round(Number(periods) || 0));
  const safePeriodsPerYear = Math.max(1, Number(periodsPerYear) || 1);
  const periodicRate = Math.max(0, Number(annualRate) || 0) / safePeriodsPerYear / 100;
  const maturity = periodicRate === 0
    ? safePayment * safePeriods
    : safePayment * ((((1 + periodicRate) ** safePeriods) - 1) / periodicRate);
  return {
    maturity,
    invested: safePayment * safePeriods,
    returns: Math.max(0, maturity - (safePayment * safePeriods)),
    periods: safePeriods
  };
}

function calculateCumulativeFd(principal, annualRate, months, compoundsPerYear) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeMonths = Math.max(1, Math.round(Number(months) || 1));
  const frequency = Math.max(1, Number(compoundsPerYear) || 1);
  const annual = Math.max(0, Number(annualRate) || 0) / 100;
  const maturity = safePrincipal * ((1 + annual / frequency) ** (frequency * safeMonths / 12));
  return {
    maturity,
    returns: Math.max(0, maturity - safePrincipal),
    months: safeMonths
  };
}

function calculatePayoutFd(principal, annualRate, months, payoutsPerYear) {
  const safePrincipal = Math.max(0, Number(principal) || 0);
  const safeMonths = Math.max(1, Math.round(Number(months) || 1));
  const frequency = Math.max(1, Number(payoutsPerYear) || 1);
  const annual = Math.max(0, Number(annualRate) || 0) / 100;
  const payout = safePrincipal * annual / frequency;
  const totalInterest = safePrincipal * annual * (safeMonths / 12);
  return {
    payout,
    totalInterest,
    months: safeMonths
  };
}

// Splits a day into its traditional windows. All values are minutes after midnight.
function calculateDayWindows(sunrise, sunset, previousSunset, weekday) {
  const dayMuhurta = (sunset - sunrise) / 15;
  const nightMuhurta = (1440 - previousSunset + sunrise) / 15;
  const eighth = (sunset - sunrise) / 8;
  const span = (start, end) => [Math.round(start), Math.round(end)];
  const part = (order) => span(sunrise + (order[weekday] - 1) * eighth, sunrise + order[weekday] * eighth);
  return {
    brahma: span(sunrise - 2 * nightMuhurta, sunrise - nightMuhurta),
    abhijit: span(sunrise + 7 * dayMuhurta, sunrise + 8 * dayMuhurta),
    vijaya: span(sunrise + 10 * dayMuhurta, sunrise + 11 * dayMuhurta),
    godhuli: span(sunset - 24, sunset + 24),
    rahu: part([8, 2, 7, 5, 6, 4, 3]),
    yamaganda: part([5, 4, 3, 2, 1, 7, 6]),
    gulika: part([7, 6, 5, 4, 3, 2, 1])
  };
}

if (typeof module !== "undefined") {
  module.exports = {
    landUnitSqft,
    calculateEmi,
    calculateAffordablePrincipal,
    calculateRecurringFutureValue,
    calculateCumulativeFd,
    calculatePayoutFd,
    calculateDayWindows
  };
}
