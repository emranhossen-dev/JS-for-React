/* =========================================================================
🏆 DAY 2: DESTRUCTURING & THE SPREAD OPERATOR
=========================================================================

LESSON 1: ARRAY DESTRUCTURING
-----------------------------
In the old days, to get items out of an array, we used indexes:
    const fruit1 = fruits[0];
    const fruit2 = fruits[1];

Now, we use "Destructuring" to unpack them in one line using [ ]. 
It makes your code much cleaner, especially in React.

MENTOR EXAMPLE 1:
*/

const cars = ["Tesla", "BMW", "Ferrari"];
const [electric, luxury] = cars; 

console.log("--- Example 1 Solution ---");
console.log(`Electric: ${electric}`); // Tesla
console.log(`Luxury: ${luxury}`);     // BMW
console.log("");


/*
LESSON 2: THE SPREAD OPERATOR (...)
-----------------------------------
The spread operator "unpacks" an array. We use it to:
1. Combine arrays together.
2. Copy an array without changing the original (Very important for React!).

MENTOR EXAMPLE 2:
*/

const frontend = ["HTML", "CSS"];
const backend = ["Node", "Express"];
const fullStack = [...frontend, ...backend, "React"];

console.log("--- Example 2 Solution ---");
console.log(fullStack); // ["HTML", "CSS", "Node", "Express", "React"]
console.log("");


/*
LESSON 3: THE REST PATTERN
--------------------------
If you want to grab the first item and "collect" everything else into 
a new list, you use the Rest pattern (which also uses ...).

MENTOR EXAMPLE 3:
*/

const scores = [95, 80, 75, 60];
const [winner, ...oth] = scores;

console.log("--- Example 3 Solution ---");
console.log(`Winner: ${winner}`); // 95
console.log(`The rest of the players:`, oth); // [80, 75, 60]
console.log("");


/*
=========================================================================
🛠️ DAY 2: PRACTICE TASKS (YOUR TURN)
=========================================================================
DIRECTIONS: 
Solve the tasks below. Use console.log() with the "--- Task X Solution ---" 
labels as shown in the examples above.
*/

/**
 * TASK 1: DESTRUCTURING
 * 1. Create an array 'mySkills' with: "HTML", "CSS", "JavaScript".
 * 2. Destructure the first two into variables 'basic' and 'styling'.
 * 3. Log them both.
 */

// WRITE YOUR CODE FOR TASK 1 BELOW:
const mySkills = ["HTML", "CSS", "JavaScript"];
const [basic, ...styling] = mySkills;
console.log("----- Task 1 Solution ------");
console.log(basic, styling);




/**
 * TASK 2: SPREAD OPERATOR
 * 1. Create an array 'fruits' with ["Apple", "Orange"].
 * 2. Create a new array 'allFruits' that copies 'fruits' and adds "Mango" at the end.
 * 3. Log 'allFruits'.
 */

// WRITE YOUR CODE FOR TASK 2 BELOW:
const fruits = ["Apple", "Orange"];
const allFruits = [...fruits, "Mango"];
console.log("-----task2 soluciton-----");

console.log(allFruits);



/**
 * TASK 3: THE REST PATTERN
 * 1. Create an array 'numbers' with [10, 20, 30, 40, 50].
 * 2. Destructure the first number into a variable called 'top'.
 * 3. Collect the remaining 4 numbers into an array called 'others' using ...
 * 4. Log both 'top' and 'others'.
 */

// WRITE YOUR CODE FOR TASK 3 BELOW:
const numbers = [10, 20, 30, 40, 50];
const [top, ...others]  = numbers;
console.log(top, ...others);



/*
LESSON 4: OBJECT DESTRUCTURING
------------------------------
With arrays, order matters [first, second].
With objects, names matter { name, age }. 
You use curly braces { } to pull properties out of an object.

MENTOR EXAMPLE 4:
*/

const dev = {
    name: "Emran",
    stack: "MERN",
    isLearning: true
};

// Instead of dev.name and dev.stack:
const { name, stack } = dev;

console.log("--- Example 4 Solution ---");
console.log(`${name} is a ${stack} developer.`);
console.log("");


/*
LESSON 5: RENAMING DURING DESTRUCTURING
---------------------------------------
Sometimes you want to pull a property out but give it a new name.
*/

const settings = { theme: "dark", version: 2.0 };
const { theme: currentTheme } = settings; 

console.log("--- Example 5 Solution ---");
console.log(`The theme is: ${currentTheme}`); // "dark"
console.log("");



/**
 * TASK 4: OBJECT DESTRUCTURING
 * 1. Create an object 'laptop' with: brand: "HP", model: "Victus", ram: "16GB".
 * 2. Destructure 'brand' and 'ram' into variables.
 * 3. Log: "The [brand] laptop has [ram] of memory."
 */

// WRITE YOUR CODE BELOW:
const laptop = {
    brand: "HP", 
    model: "Victus", 
    ram: "16GB"
}

const {brand, ram} = laptop;
console.log(`The ${brand} laptop has ${ram} of memory`);


/**
 * TASK 5: OBJECT SPREAD
 * 1. Create an object 'user' with name and age.
 * 2. Create a new object 'updatedUser' that copies 'user' using ... 
 * and adds a new property: location: "Dhaka".
 * 3. Log 'updatedUser'.
 */

// WRITE YOUR CODE BELOW:
const user = {
    name: "Emran",
    age: 25
}
const updatedUser = {...user, location: "Dhaka"}
console.log(updatedUser);



/**
 * TASK 6: RENAMING CHALLENGE
 * 1. Create an object 'apiResponse' with: data_id: 505, status: "Success".
 * 2. Destructure 'data_id' but RENAME it to 'id' during the process.
 * 3. Log the new 'id' variable.
 */

// WRITE YOUR CODE BELOW:
const apiResponse = {
    data_id: 505, 
    status: "Success"
}
const {data_id:id} = apiResponse;
console.log(id);
