let a, p, r, n, t;

p = 100000;  // Principal amount
r = 0.144715;  // Rate of interest
n = 1;  // Number of times interest is compounded per year
t = 3;  // Time in years

a = p * (1 + r / n) ** (n * t);  // Formula for compound interest
let compoundInterest = a - p;

console.log("The compound interest after " + t + " years is " + compoundInterest.toFixed(0));  // toFixed(0) is used to round off the decimal value to the nearest integer
