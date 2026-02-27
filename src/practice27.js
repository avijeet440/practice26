// Wait until DOM loads
document.addEventListener("DOMContentLoaded", function () {
  // 1️⃣ Age Check
  let age = 16;
  let isAdult = age >= 18 ? "Adult or older" : "Minor";
  document.getElementById("x").innerHTML = isAdult;

  // 2️⃣ Grade using ternary
  let score = 50;
  let grade =
    score >= 90
      ? "A"
      : score >= 80
        ? "B"
        : score >= 70
          ? "C"
          : score >= 60
            ? "D"
            : "F";

  document.getElementById("r").innerHTML = "He obtained grade " + grade;

  // 3️⃣ Grade using if else
  let score1 = 85;
  let grade1 = "F"; // default value

  if (score1 >= 90) {
    grade1 = "A";
  } else if (score1 >= 80) {
    grade1 = "B";
  } else if (score1 >= 70) {
    grade1 = "C";
  } else if (score1 >= 60) {
    grade1 = "D";
  }

  document.getElementById("y").innerHTML = "He obtained grade " + grade1;

  // 4️⃣ Discount Logic
  let price = 20;
  let isMember = true;
  let discount = 0; // default
  let finalPrice;

  if (isMember && price > 100) {
    discount = price * 0.2;
  } else if (isMember && price <= 100) {
    discount = price * 0.1;
  }

  finalPrice = price - discount;

  document.getElementById("z").innerHTML =
    "Final price: $" + finalPrice + " | Discount: $" + discount;

  // 5️⃣ Maximum Number
  let num1 = 19;
  let num2 = 20;
  let max = num1 > num2 ? num1 : num2;

  document.getElementById("max").innerHTML = "Maximum number is " + max;
});
