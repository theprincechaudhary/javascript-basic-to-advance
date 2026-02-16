function scope() {
  // [1] Variables with var keyword can be redeclare within the same scope.
  var prince = 'Anjali Shah';

  {
    var prince = 'Ms Shah'; // This will overwrite the variable at function level.
    console.log(prince);
  }

  console.log(prince);
}

// [2] Variables with let cannot be redeclare within the same scope.
let anjali = 'prince'
 {
   let anjali = 'prince chaudhary' // This is block-scoped so even the name is same js will treat it as different variable
   console.log(anjali)
  }
  console.log(anjali)

scope()