const user = {
  name: 'Prince',
  lastName: 'Chaudhary',
  age: 29
}

// Object.seal(user); // This will seal the oject lifecycle of the program. Prevents adding or removing properties
// But can existing values of properties can be change.

Object.freeze(user) // This will freeze the object through lifecycle of the program. Prevents from adding, removing and updating existing values of properties.