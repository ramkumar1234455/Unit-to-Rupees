function calculateBill() {
    const units = document.getElementById('units').value;
    let amount = 0;

    if (units <= 100) {
        amount = units * 2.5; // ₹2.5 per unit
    } else if (units <= 200) {
        amount = (100 * 2.5) + (units - 100) * 3.5;
    } else if (units <= 300) {
        amount = (100 * 2.5) + (100 * 3.5) + (units - 200) * 4.5;
    } else {
        amount = (100 * 2.5) + (100 * 3.5) + (100 * 4.5) + (units - 300) * 5.5;
    }

    document.getElementById('result').innerHTML = 
        `Total Bill: ₹${amount.toFixed(2)}`;
}
