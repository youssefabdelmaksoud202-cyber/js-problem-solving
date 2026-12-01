// 1
/**let name = prompt("Enter your name:");
let age = prompt("Enter your age:");

let birthYear = 2026 - Number(age);

console.log(
  "Hello " + name + "! You are " + age +
  " years old and you were born around " + birthYear
);**/

// 2
/**let egp = prompt("Enter amount in EGP:");
egp = Number(egp);

let usd = egp / 47.22;
let eur = egp / 54.35;
let gbp = egp / 61.95;

console.log(
  egp + " EGP = $" + usd +
  " USD, €" + eur +
  " EUR, £" + gbp + " GBP"
);*/

// 3
/** let number = prompt("Enter a number:");
number = Number(number);

if (number % 2 === 0) {
  console.log(number + " is an even number");
} else {
  console.log(number + " is an odd number");
}*/

// 4
/**let hour = 14;

if (hour >= 0 && hour <= 11) {
  console.log("Good morning!");
} else if (hour >= 12 && hour <= 17) {
  console.log("Good afternoon!");
} else {
  console.log("Good evening!");
}*/

// 5
/**let score1 = prompt("Enter first subject score:");
let score2 = prompt("Enter second subject score:");
let score3 = prompt("Enter third subject score:");

score1 = Number(score1);
score2 = Number(score2);
score3 = Number(score3);

let average = (score1 + score2 + score3) / 3;

if (average >= 50) {
  console.log("Average: " + average + ", Status: Pass");
} else {
  console.log("Average: " + average + ", Status: Fail");
}*/

// 6
/**let num1 = prompt("Enter first number:");
let num2 = prompt("Enter second number:");
let operator = prompt("Enter operator (+, -, *, /):");

num1 = Number(num1);
num2 = Number(num2);

let result;

switch (operator) {
  case "+":
    result = num1 + num2;
    break;

  case "-":
    result = num1 - num2;
    break;

  case "*":
    result = num1 * num2;
    break;

  case "/":
    result = num1 / num2;
    break;

  default:
    console.log("Invalid operator");
}

if (result !== undefined) {
  console.log(num1 + " " + operator + " " + num2 + " = " + result);
} */

// 7
/**let num = prompt("Enter a number:");
num = Number(num);

for (let i = 1; i <= 10; i++) {
  console.log(num + " x " + i + " = " + (num * i));
} */
// 8
/**for (let i = 2; i <= 10; i += 2) {
  console.log(i);
} */

// 9
/**let result = 1;

for (let i = 5; i >= 1; i--) {
  result = result * i;
}

console.log(result); */

// 10
/**let n = 1;

while (n * n <= 50) {
  n++;
}

console.log(n); */

// 11
/**let num1 = prompt("Enter first number:");
let num2 = prompt("Enter second number:");

num1 = Number(num1);
num2 = Number(num2);

num1 = num1 + num2;
num2 = num1 - num2;
num1 = num1 - num2;

console.log("After Swapping: num1=" + num1 + ", num2=" + num2); */

// 12
/**let age = prompt("Enter your age:");
let hasTicket = prompt("Do you have a ticket? (yes/no)");

age = Number(age);
hasTicket = Boolean(hasTicket === "yes");

let access = age >= 18 || hasTicket;

console.log("Access granted: " + access); */

// 13
/** let a = Number(prompt("Enter first number:"));
let b = Number(prompt("Enter second number:"));
let c = Number(prompt("Enter third number:"));

let largest;

if (a > b) {
  if (a > c) {
    largest = a;
  } else {
    largest = c;
  }
} else {
  if (b > c) {
    largest = b;
  } else {
    largest = c;
  }
}

console.log("Largest number is: " + largest);*/

// 14
/**let hours = Number(prompt("Enter working hours:"));
let rate = Number(prompt("Enter hourly rate:"));

let regular;
let overtime;
let total;

if (hours > 40) {
  regular = 40 * rate;
  overtime = (hours - 40) * rate * 1.5;
} else {
  regular = hours * rate;
  overtime = 0;
}

total = regular + overtime;

console.log(
  "Regular: $" + regular +
  ", Overtime: $" + overtime +
  ", Total: $" + total
); */

// 15
/**let weight = Number(prompt("Enter your weight in kg:"));
let height = Number(prompt("Enter your height in meters:"));

let bmi = weight / (height * height);
let category;

if (bmi < 18.5) {
  category = "Underweight";
} else if (bmi < 25) {
  category = "Normal weight";
} else if (bmi < 30) {
  category = "Overweight";
} else {
  category = "Obese";
}

console.log("BMI: " + bmi + " - " + category); */

// 16
/**let amount = Number(prompt("Enter purchase amount:"));

let tax = amount * 0.10;
let discount = 0;

if (amount > 100) {
    discount = amount * 0.05;
}

let finalPrice = amount + tax - discount;

console.log(
    "Subtotal: $" + amount +
    ", Tax: $" + tax +
    ", Discount: $" + discount +
    ", Final: $" + finalPrice
); */

// 17
/**let currentBalance = 500;

let operation = Number(prompt(
    "Choose operation: 1-Balance, 2-Withdraw, 3-Deposit"
));

let amount;

switch (operation) {
    case 1:
        console.log("Your balance is: $" + currentBalance);
        break;

    case 2:
        amount = Number(prompt("Enter amount to withdraw:"));

        if (amount <= currentBalance) {
            currentBalance = currentBalance - amount;
            console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
        } else {
            console.log("Insufficient balance");
        }
        break;

    case 3:
        amount = Number(prompt("Enter amount to deposit:"));

        currentBalance = currentBalance + amount;
        console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
        break;

    default:
        console.log("Invalid operation");
}*/

// 18
/**for (let i = 1; i <= 100; i++) {

    if (i % 3 === 0 && i % 5 === 0) {
        console.log("FizzBuzz");
    } 
    else if (i % 3 === 0) {
        console.log("Fizz");
    } 
    else if (i % 5 === 0) {
        console.log("Buzz");
    } 
    else {
        console.log(i);
    }

} */

//19
/**let rows = Number(prompt("Enter number of rows:"));

for (let i = 1; i <= rows; i++) {

    let stars = "";

    for (let j = 1; j <= i; j++) {
        stars = stars + "*";
    }

    console.log(stars);
} */

// 20
/**let num = prompt("Enter a number:");

let sum = 0;

for (let i = 0; i < num.length; i++) {

    sum = sum + Number(num[i]);

}

console.log("Sum of digits: " + sum); */
