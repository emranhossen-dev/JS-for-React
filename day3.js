/* =========================================================================
🏆 DAY 3: ARRAY METHODS (THE REACT ENGINE)
=========================================================================

LESSON 1: .map() - THE UI BUILDER
---------------------------------
In React, we never use 'for' loops to show a list. We use .map().
It takes an array, modifies every item, and returns a NEW array.

MENTOR EXAMPLE 1:
*/
const numbers = [1, 2, 3, 4];
const squares = numbers.map(n => n * n);

console.log("--- Example 1: Map ---");
console.log(squares); // [1, 4, 9, 16]
console.log("");



/*
LESSON 2: .filter() - THE REMOVER
---------------------------------
This method checks every item against a condition. If it returns 'true', 
the item stays. If 'false', it's kicked out. Used for deleting items.

MENTOR EXAMPLE 2:
*/
const tasks = [
    { text: "Do laundry", completed: true },
    { text: "Learn React", completed: false }
];
const pending = tasks.filter(t => t.completed === false);

console.log("--- Example 2: Filter ---");
console.log(pending); // Only shows the "Learn React" object
console.log("");



/*
LESSON 3: .find() - THE SEARCHER
--------------------------------
Filter returns an ARRAY. Find returns ONLY the first single item it finds.
Useful for finding a specific user or product by ID.

MENTOR EXAMPLE 3:
*/
const users = [{id: 101, name: "Emran"}, {id: 102, name: "Abir"}];
const user = users.find(u => u.id === 101);

console.log("--- Example 3: Find ---");
console.log(user.name); // Emran
console.log("");


/*
=========================================================================
🛠️ DAY 3: PRACTICE TASKS (YOUR TURN)
=========================================================================
*/

/**
 * TASK 1: MAP (STRING TRANSFORMATION)
 * 1. Create an array: ["react", "nextjs", "tailwind"].
 * 2. Use .map() to create a new array called 'upperTech'.
 * 3. Every string should be Uppercase (Hint: .toUpperCase()).
 * 4. Log 'upperTech' with the "--- Task 1 Solution ---" label.
 */

// WRITE YOUR CODE BELOW:
const skill = ["react", "nextjs", "tailwind"];
const upperTech = skill.map(s => {
    return s.toUpperCase();
});
console.log(upperTech);


/**
 * TASK 2: MAP (OBJECT TRANSFORMATION)
 * 1. Create an array of numbers: [10, 20, 30].
 * 2. Use .map() to return an array of OBJECTS like this: { value: 10 }
 * 3. Log the result with the "--- Task 2 Solution ---" label.
 */

// WRITE YOUR CODE BELOW:
// const numbers = [10, 20, 30];



/**
 * TASK 3: FILTER (PRICING)
 * 1. Create an array: [100, 500, 20, 800, 150].
 * 2. Use .filter() to keep only numbers greater than 200.
 * 3. Log the result with the "--- Task 3 Solution ---" label.
 */

// WRITE YOUR CODE BELOW:


/**
 * TASK 4: FILTER (DELETION LOGIC)
 * 1. Create an array of IDs: [101, 102, 103, 104].
 * 2. Imagine you want to "delete" ID 103.
 * 3. Use .filter() to create a new array that includes everyone EXCEPT 103.
 * 4. Log the result with the "--- Task 4 Solution ---" label.
 */

// WRITE YOUR CODE BELOW:


/**
 * TASK 5: FIND (SEARCHING)
 * 1. Create an array of objects 'products':
 * [{id: 1, name: "Mouse"}, {id: 2, name: "Keyboard"}, {id: 3, name: "Monitor"}]
 * 2. Use .find() to get the object with the name "Keyboard".
 * 3. Log the found object with the "--- Task 5 Solution ---" label.
 */

// WRITE YOUR CODE BELOW:


/**
 * TASK 6: COMBINATION CHALLENGE
 * 1. Create an array of numbers: [1, 2, 3, 4, 5, 6].
 * 2. First, .filter() it to keep only EVEN numbers.
 * 3. Then, .map() those even numbers to double them.
 * (Hint: You can chain them: array.filter(...).map(...) )
 * 4. Log the result with the "--- Task 6 Solution ---" label.
 */

// WRITE YOUR CODE BELOW: