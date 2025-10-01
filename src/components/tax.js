import React, { useState } from "react";

export default function TaxCalculator() {
  const [baseTariff, setBaseTariff] = useState(0);
  const [advanceAmount, setAdvanceAmount] = useState(0);
  const [customerId, setCustomerId] = useState("");
  const [paymentDate, setPaymentDate] = useState("");
  const [lastDate, setLastDate] = useState("");

  const [totalTax, setTotalTax] = useState(0);
  const [discountAmt, setDiscountAmt] = useState(0);
  const [totalBill, setTotalBill] = useState(0);
  const [finalBill, setFinalBill] = useState(0);

  // Step A: Calculate Taxes
  const calculateTax = () => {
    let houseTax = 0.1 * baseTariff;
    let drainageTax = 0.06 * (baseTariff + houseTax);
    let maintenanceTax = 0.05 * baseTariff;

    let total = baseTariff + houseTax + drainageTax + maintenanceTax;
    setTotalTax(total);
    setTotalBill(total - advanceAmount);
  };

  // Step B: Apply Discount
  const checkDiscount = () => {
    let discountPercent = 0;

    if (totalTax >= 100 && totalTax <= 4000) discountPercent = 5;
    else if (totalTax >= 4001 && totalTax <= 5000) discountPercent = 10;
    else if (totalTax >= 5001 && totalTax <= 6000) discountPercent = 12;
    else if (totalTax >= 6001 && totalTax <= 7000) discountPercent = 14;

    let discount = (totalTax * discountPercent) / 100;
    setDiscountAmt(discount);

    let discountedBill = totalTax - discount - advanceAmount;
    setTotalBill(discountedBill);
  };

  // Step C: Check Payment Delay
  const checkPayment = () => {
    if (!paymentDate || !lastDate) {
      alert("Enter both Payment Date and Last Date");
      return;
    }

    let d1 = new Date(lastDate);
    let d2 = new Date(paymentDate);
    let diffDays = Math.ceil((d2 - d1) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      alert("Last Date should be less than Payment Date!");
      return;
    }

    let finePercent = 0;
    if (diffDays < 30) finePercent = 10;
    else if (diffDays >= 31 && diffDays <= 60) finePercent = 15;
    else if (diffDays > 60) finePercent = 25;

    let fine = (totalBill * finePercent) / 100;
    setFinalBill(totalBill + fine);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Tax Calculator</h2>

      <label>Customer ID: </label>
      <input value={customerId} onChange={(e) => setCustomerId(e.target.value)} />
      <br /><br />

      <label>Base Tariff: </label>
      <input
        type="number"
        value={baseTariff}
        onChange={(e) => setBaseTariff(Number(e.target.value))}
      />
      <br /><br />

      <label>Advance Amount: </label>
      <input
        type="number"
        value={advanceAmount}
        onChange={(e) => setAdvanceAmount(Number(e.target.value))}
      />
      <br /><br />

      <label>Last Date of Payment: </label>
      <input
        type="date"
        value={lastDate}
        onChange={(e) => setLastDate(e.target.value)}
      />
      <br /><br />

      <label>Payment Date: </label>
      <input
        type="date"
        value={paymentDate}
        onChange={(e) => setPaymentDate(e.target.value)}
      />
      <br /><br />

      <button onClick={calculateTax}>Calculate Tax</button>
      <p>Total Tax: {totalTax}</p>
      <p>Bill (after Advance): {totalBill}</p>

      <button onClick={checkDiscount}>Check Discount</button>
      <p>Discount Amount: {discountAmt}</p>
      <p>Total Bill after Discount: {totalBill}</p>

      <button onClick={checkPayment}>Check Payment</button>
      <p>Final Bill (after Fine): {finalBill}</p>
    </div>
  );
}
