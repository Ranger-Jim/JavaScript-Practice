// The Sum of a Range
const Range = function(x, y, z = 1) {
  let range = [];
  z = Math.abs(z);
  if(x <= y) {
    while(x <= y) {
      range.push(x);
      x += z;
    }
  } else {
    while(x >= y) {
      range.push(x);
      x -= z;
    }
  }
  console.log("Range: " + range);
  Sum(range);
}

const Sum = function(x) {
  let tot = 0;
  for(let i = 0; i < x.length; i++){
    tot += x[i];
  }
  console.log("Sum: " + tot);
}

Range(5, 2);

// Reversing an Array
const reverseArray = function(x) {
  let arr = [];
  for(let i = x.length - 1; i >= 0; i--) {
    arr.push(x[i]);
  }
  return arr;
}

const reverseArrayInPlace = function(x) {
  for(let i = 0, j = x.length - 1; i < j; i++, j--) {
    let temp = x[j];
    x[j] = x[i];
    x[i] = temp;
  }
  return x;
}

let x = [1, 2, 3, 4, 5, 6, 7];
console.log(reverseArray(x));
console.log(reverseArrayInPlace(x));