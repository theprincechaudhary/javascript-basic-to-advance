const fruits = ['Apple', 'Banana','Mango', 'Greps'];

// Making copy of non-primitives types like this will copy the reference not the values.
const myFruits = fruits;

// So pushing or popping values from one referenced array will affect in original array too!.

console.log('Fruits', fruits);

myFruits.pop();

console.log('Fruits', fruits);

// Some goes with object data structure too!

const anjaliSingh = {
  firstName: 'Anjali',
  lastName: 'Singh',
}

const anjaliShah = anjaliSingh;

anjaliSingh.lastName = 'Shah'

console.log('Anjali Singh',anjaliSingh);

console.log(anjaliShah === anjaliSingh, '[anjaliSingh] and [anjaliShah] objects pointing to same memory address');

// The above type of copy called reference copy


// Object.create() creates a new empty object whose prototype points to the object given as argument.

// Keep in mind in javascript codebase wherever this line '= {}' encounters it creates new object with different memory address.

const product = {
  name: 'HP',
  model: 'EliteBook',
  on() {
    console.log(`${this.name} ${this.model} is starting...`);
  },
  specification: {
    cpu: 'Intel i7',
    cores: '8 cores',
    ram: '16 GB'
  },
  getSpecification() {
    return `CPU: ${this.specification.cpu}`
  }
}

// The 'laptop' object inherited properties and methods of 'product' object in its prototype, not directly in itself.
const laptop = Object.create(product);
laptop.name = 'Dell';
laptop.model = 'Latitude 790'
laptop.on();

// Mutating a nested object affects prototype because the reference is shared
laptop.specification.cpu = 'Intel i5';

console.log(product); // So in its specification object the cpu will also change

console.log(laptop);
console.log(laptop.getSpecification());