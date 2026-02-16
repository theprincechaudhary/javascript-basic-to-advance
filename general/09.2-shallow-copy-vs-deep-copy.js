// Let's what's the difference between reference, shallow and the deep copying in JavaScript

// Let's start with reference copy.

const originalUserObj = {
  firstname: 'Akanksha',
  lastName: 'Mishra',
  age: 20,
  email: 'akanksha@idk.com'
}

const referencedUserObj = originalUserObj;

referencedUserObj.age = 21;

console.log('Original User Object', originalUserObj); // So the 'age' will also change in original object because both variables are pointing to same memory address.

console.log('Referenced User Object', referencedUserObj);

console.log(referencedUserObj === originalUserObj, '[referencedUserObj] and [originalUserObj] objects pointing to same memory address');

// The above type of copy called reference copy

// Now let's see the shallow copy and deep copy in JavaScript.

// Shallow copy creates a new object and copies the values of the original object to the new object. However, if the original object contains nested objects, the shallow copy will only copy the reference to those nested objects, not the actual nested objects themselves. This means that changes made to the nested objects in the shallow copy will affect the original object as well.

const user = {
  name: 'Prince',
  lastName: 'Chaudhary',
  age: 29,
  address: {
    city: 'Delhi',
    country: 'India'
  }
}

// The Object.assign() method is used to create a shallow copy of an object. It takes one or more source objects and copies their properties into a target object. In this case, we are creating a new empty object {} as the target and copying the properties of the 'user' object into it.
const shallowCopyUser = Object.assign({}, user);

shallowCopyUser.name = 'Rahul';
shallowCopyUser.address.city = 'Mumbai';

console.log('Original User', user); // So in original user object name will remain same but city will change to Mumbai because of reference copy of nested object.

console.log('Shallow Copy User', shallowCopyUser);

// Deep copy creates a new object and recursively copies all the values of the original object to the new object, including any nested objects. This means that changes made to the nested objects in the deep copy will not affect the original object.

const deepCopyUser = JSON.parse(JSON.stringify(user));

deepCopyUser.name = 'Rahul';
deepCopyUser.address.city = 'Mumbai';

console.log('Original User', user); // So in original user object name and city will remain same because of deep copy.

console.log('Deep Copy User', deepCopyUser);

// In JavaScript, there are various ways to create shallow and deep copies of objects, such as using Object.assign() for shallow copy and JSON.parse(JSON.stringify()) for deep copy. However, it's important to note that these methods have limitations and may not work correctly for certain types of objects, such as those containing functions or circular references. For more complex objects, you may need to use a library like Lodash or implement a custom deep copy function.


// Let's how to make a shallow copy of array with Object.assign() method.

const fruits = ['Apple', 'Banana', 'Orange'];

const shallowCopyFruits = Object.assign([], fruits);

shallowCopyFruits.push('Grapes');

console.log('Original Fruits', fruits); // So the original fruits array will remain same because of shallow copy.

console.log('Shallow Copy Fruits', shallowCopyFruits);

// However, if the original array contains nested arrays or objects, the shallow copy will only copy the reference to those nested arrays or objects, not the actual nested arrays or objects themselves. This means that changes made to the nested arrays or objects in the shallow copy will affect the original array as well.

const nestedFruits = ['Apple', 'Banana', 'Orange', ['Grapes', 'Mango']];

const shallowCopyNestedFruits = Object.assign([], nestedFruits);

shallowCopyNestedFruits[3].push('Pineapple');

console.log('Original Nested Fruits', nestedFruits); // So in original nested fruits array the inner array will also change because of reference copy of nested array.

console.log('Shallow Copy Nested Fruits', shallowCopyNestedFruits);

// Keep in mind make a shallow copy of an array with concat() method in production codebase as it not confuse other developers, also concat() method copy reference for the nested arrays.

const vegetables = ['Carrot', 'Broccoli', 'Spinach', ['Tomato', 'Cucumber']];

const shallowCopyVegetables = vegetables.concat();

shallowCopyVegetables[3].push('Lettuce');

console.log('Original Vegetables', vegetables); // So in original vegetables array the inner array will also change because of reference copy of nested array.


console.log('Shallow Copy Vegetables', shallowCopyVegetables);

// To create a deep copy of an array, you can use the JSON.parse(JSON.stringify()) method, which converts the array to a JSON string and then parses it back into a new array. However, this method has limitations and may not work correctly for certain types of objects, such as those containing functions or circular references. For more complex arrays, you may need to use a library like Lodash or implement a custom deep copy function.

const deepCopyNestedFruits = JSON.parse(JSON.stringify(nestedFruits));

deepCopyNestedFruits[3].push('Pineapple');

console.log('Original Nested Fruits', nestedFruits); // So in original nested fruits array the inner array will remain same because of deep copy.

console.log('Deep Copy Nested Fruits', deepCopyNestedFruits);
