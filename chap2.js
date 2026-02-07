// Looping a triangle
for(let i = 0; i < 8; i++) {
  console.log("#".repeat(i));
}

// FizzBuzz
for(let i = 1; i <= 100; i++){
  if(i % 3 === 0 && i % 5 === 0) {
    console.log("FizzBuzz");
  } else if(i % 3 == 0) {
    console.log("Fizz");
  } else if (i % 5 == 0) {
    console.log("Buzz");
  } else {
    console.log(i);
  }
}

// Chessboard
let str = "";
let gridSize = 10;
let isEvenRow = false;

for(let i = 0; i < gridSize; i++) {
  for(let j = 0; j < gridSize; j++) {
    str += (i + j) % 2 === 0 ? " " : "#";
  }
  str += "\n";
}
console.log(str);