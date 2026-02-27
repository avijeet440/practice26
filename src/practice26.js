function calculate() {
  // Get values from inputs
  let age = Number(document.getElementById("ageInput").value);
  let score = Number(document.getElementById("scoreInput").value);
  let score1 = Number(document.getElementById("score1Input").value);
  let price = Number(document.getElementById("priceInput").value);
  let isMember = document.getElementById("memberInput").checked;
  let num1 = Number(document.getElementById("num1Input").value);
  let num2 = Number(document.getElementById("num2Input").value);

  // 1️⃣ Age Check
  let isAdult = age >= 18 ? "Adult or older" : "Minor";
  document.getElementById("x").innerHTML = "Age Status: " + isAdult;

  // 2️⃣ Grade (ternary Operator)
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

  document.getElementById("r").innerHTML = "Grade (Ternary): " + grade;

  // 3️⃣ Grade (if-else)
  let grade1 = "F";

  if (score1 >= 90) grade1 = "A";
  else if (score1 >= 80) grade1 = "B";
  else if (score1 >= 70) grade1 = "C";
  else if (score1 >= 60) grade1 = "D";

  document.getElementById("y").innerHTML = "Grade (If-Else): " + grade1;

  // 4️⃣ Discount Logic
  let discount = 0;

  if (isMember && price > 100) {
    discount = price * 0.2;
  } else if (isMember) {
    discount = price * 0.1;
  }

  let finalPrice = price - discount;

  document.getElementById("z").innerHTML =
    "Final Price: $" + finalPrice + " | Discount: $" + discount;

  // 5️⃣ Maximum Number
  let max = num1 > num2 ? num1 : num2;

  document.getElementById("max").innerHTML = "Maximum Number: " + max;
}
