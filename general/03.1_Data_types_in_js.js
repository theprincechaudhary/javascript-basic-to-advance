const big1 = 9007199254740991n;                // n suffix
const big2 = BigInt("9007199254740992");      // BigInt constructor

console.log(typeof big1, big1);               // "bigint" 9007199254740991n
console.log(big1 + big2);                     // works, result is bigint

// Mixing Number and BigInt throws:
// console.log(1 + big1); // TypeError: Cannot mix BigInt and other types

const num = 10;
