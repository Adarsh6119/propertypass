// Stamp duty and registration fee for a sale deed in Uttar Pradesh.
// Mirrors the rules used by the calculator in
// app/tools/stamp-duty-calculator/StampDutyCalculatorClient.js — keep the two in step.
//
//   Male buyer    7%
//   Female buyer  6% up to ₹10 lakh, otherwise 7% less a flat ₹10,000
//   Joint         6.5%
//   Registration  1% of value, capped at ₹20,000

const REGISTRATION_RATE = 0.01
const REGISTRATION_CAP = 20000

export function estimateRegistryCost(value, buyer = 'male') {
    const val = Number(value) || 0
    let stampDuty
    if (buyer === 'female') {
        stampDuty = val <= 1000000 ? val * 0.06 : val * 0.07 - 10000
    } else if (buyer === 'joint') {
        stampDuty = val * 0.065
    } else {
        stampDuty = val * 0.07
    }
    stampDuty = Math.max(0, Math.round(stampDuty))
    const registrationFee = Math.min(REGISTRATION_CAP, Math.round(val * REGISTRATION_RATE))
    return { stampDuty, registrationFee, total: stampDuty + registrationFee }
}

export function formatINR(amount) {
    return `₹${Math.round(Number(amount) || 0).toLocaleString('en-IN')}`
}
