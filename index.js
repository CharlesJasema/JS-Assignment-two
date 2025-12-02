

// KGL Mock Data Setup (Based on the Procurement and Product details)

const dealerName = "SwiftSupply Logistics";
const location = "Mombasa, Branch"
// one of thhe known branches
const ProductType = "pulse"; // type of produce (alphabetic only)
const produceName = "Cow Peas";
const tonnageKG = 3500; // tonnage in kgs (numeric)
const costUGX = 1750000; // cost in Ugx (numeric)
const dateReceived = "2025-11-28";
const deliveryContact = "+254701234567";

// 1. String Concatenation (using the '+' Operator)
// creating a simple dispatch confirmation message
const dispatchMessage = "dispatch Confirmed: " + produceName + "delivered to " + location + " by " + dealerName + ".";
console.log("dispatch Message: " + dispatchMessage);

// combining the tonnage (number) with a String
const tonnageSummary = "The consignment contains " + tonnageKG + "kgs of " + produceName + ".";
console.log("Tonnage Summary (coercion used): " + tonnageSummary); // tonnageKG (number) is coerced to a String

//2. Template Literal Practice (using Backsticks)
// rewriting the full KGL procurement records using Template Literal
Date: ${dateReceived}
product: ${produceName} (${ProductType})
Tonnage: ${tonnageKG} kgs 
Dealer: ${dealerName}
Cost: UGx ${costUGX}
Branch: ${location}
console.log(procurementRecords)

// Type checking and Conversion
const rawTonnageString = " 4500 ";
const rawCostString = "1200000";
const isStockAvailable = 1; // 1 to represent stock is available (truthy)

// check types (typeof Operator)
console.log(typeof tonnageKG (Number): ${typeof tonnageKG}); // expected: number

