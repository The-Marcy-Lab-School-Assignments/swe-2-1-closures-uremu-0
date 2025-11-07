# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):
- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Question 1

### Prompt 1

What are the core principles of encapsulation in object-oriented programming?

### Response 1

Encapsulation in object-oriented programming (OOP) is the idea of bundling data and the methods that act on that data together within a single unit, usually a class. It also involves restricting direct access to some of an object’s internal details, often by using private variables or methods. This helps protect the object’s state from unintended changes and keeps the internal implementation hidden, promoting cleaner and more maintainable code. In short, encapsulation helps create a clear boundary between an object’s internal logic and how other parts of the program interact with it.

---

## Question 2

### Prompt 2

The code snippet below is an example of a **closure**.

```js
const multiplyNumsBy = (nums, multiplier) => {
  return nums.map((num) => num * multiplier);
};

const multiplesOfFive = multiplyNumsBy([1,2,3,4], 5); // [5, 10, 15, 20]
```

First, define what a **closure** is in your own words and then explain how this example includes a closure.

### Response 2

A closure is when an inner function “remembers” and can still access variables from the outer function where it was created — even after that outer function has finished running.

In this example, the inner arrow function inside 

```js
map() — (num) => num * multiplier
```

 is a closure because it uses the multiplier variable from the outer multiplyNumsBy function. Even though multiplier isn’t defined inside the map() callback, the inner function still has access to it through closure, allowing it to multiply each number correctly.

---

## Question 3

### Prompt 3

Consider the code snippet below showing a factory function for creating animal objects. The `makeNoise` method is not working as intended:

```js
const makeAnimal = (name, species, sound) => {
  const animal = {
    name: name,
    species: species,
    makeNoise: () => {
      console.log(`${this.name} the ${this.species} says ${sound}`)
    }
  }
  return animal;
}

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // undefined the undefined says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // undefined the undefined says meow says whatsup doc
```

First, define the `this` keyword.

Then, explain why the `makeNoise` method is not working (why are `this.name` and `this.species` returning `undefined`?).

Finally, update the code snippet above to fix it.

### Response 3

The this keyword in JavaScript refers to the object that owns or is calling the current function. It lets you access that object’s properties and methods from within the function.

In this example, the makeNoise method doesn’t work because it’s written as an arrow function, and arrow functions don’t have their own this. Instead, they use the this value from the scope in which they were created (in this case, the outer function makeAnimal). That means this doesn’t refer to the animal object, which is why this.name and this.species are undefined.

To fix it while keeping an arrow function, you can have the function access the parameters directly instead of using this:

```js

const makeAnimal = (name, species, sound) => {
  const animal = {
    name,
    species,
    makeNoise: () => {
      console.log(`${name} the ${species} says ${sound}`);
    }
  };
  return animal;
};

const betty = makeAnimal('betty', 'cat', 'meow');
betty.makeNoise(); // betty the cat says meow

const bugs = makeAnimal('bugs', 'bunny', 'whatsup doc');
bugs.makeNoise(); // bugs the bunny says whatsup doc
```
