// =========================================================================
// 🏆 DAY 1 MASTER NOTE: MODERN JAVASCRIPT ESSENTIALS
// =========================================================================

// -------------------------------------------------------------------------
// LESSON 1: ARROW FUNCTIONS (THE MODERN WAY)
// -------------------------------------------------------------------------
/* RULE: 
   1. If a function is one line, you don't need { } or the 'return' keyword.
   2. If it has only one parameter, you don't even need ( ).
*/

// MENTOR EXAMPLE (Run this to see output)
const multiplyByTwo = num => num * 2; 

console.log("--- Example 1: Arrow Function ---");
console.log(`Input 5 results in: ${multiplyByTwo(5)}`);
console.log("");


// -------------------------------------------------------------------------
// LESSON 2: TEMPLATE LITERALS (BACKTICKS)
// -------------------------------------------------------------------------
/* RULE: 
   Use backticks (`) instead of quotes. 
   1. Inject variables using ${variableName}.
   2. You can press 'Enter' for multi-line strings (perfect for HTML).
*/

// MENTOR EXAMPLE (Run this to see output)
const user = "Emran";
const welcome = `Hello ${user},
Welcome to your React journey!`;

console.log("--- Example 2: Template Literals ---");
console.log(welcome);
console.log("");


// -------------------------------------------------------------------------
// LESSON 3: DEFAULT PARAMETERS
// -------------------------------------------------------------------------
/* RULE: 
   Set a "fallback" value in the parentheses using the '=' sign.
   This prevents 'undefined' errors if a value is missing.
*/

// MENTOR EXAMPLE (Run this to see output)
const greetUser = (name = "Guest") => `Hello, ${name}`;

console.log("--- Example 3: Default Parameters ---");
console.log(greetUser()); // Uses default: Guest
console.log("");


// =========================================================================
// 🛠️ DAY 1: YOUR SOLVED TASKS
// =========================================================================

/**
 * TASK 1: IMPLICIT RETURN
 * Convert square function to arrow.
 */
const square = n => n * n;

console.log("--- Task 1 Solution ---");
console.log(`Square of 4 is: ${square(4)}`);
console.log("");


/**
 * TASK 2: MULTI-LINE LOGIC
 * Function with symbols and math.
 */
const formatCurrency = (num) => {
    const symbol = "$";
    return `${symbol}${num}`;
}

console.log("--- Task 2 Solution ---");
console.log(formatCurrency(400));
console.log("");


/**
 * TASK 3: THE HTML BUILDER
 */
const title = "React Lessons";
const description = "Learning ES6 basics.";

const htmlSnippet = `
<div>
  <h1>${title}</h1>
  <p>${description}</p>
</div>`;

console.log("--- Task 3 Solution ---");
console.log(htmlSnippet);
console.log("");


/**
 * TASK 4: DEFAULT PARAMETERS & MATH
 */
const power = (base, exponent = 2) => Math.pow(base, exponent);

console.log("--- Task 4 Solution ---");
console.log(`5 squared (default): ${power(5)}`);
console.log(`5 cubed (custom): ${power(5, 3)}`);
console.log("");

// =========================================================================
// ✅ DAY 1 STATUS: COMPLETE
// =========================================================================