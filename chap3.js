// Minimum
const min = function(x, y) {
  return Math.min(x, y);
}

console.log(min(10, 150));

// Recursion
const isEven = function(x) {
  x = Math.abs(x);
  if (x === 0) {
    return true;
  } else if (x === 1) {
    return false;
  } else {
    return isEven(x - 2);
  }
}

console.log(isEven(-89));

// Bean counting
const countChar = function(str, x) {
  let count = 0;
  for (let i = 0; i < str.length; i++) {
    if(str[i] === x) {
      count++;
    }
  }

  return count;
}

console.log(countChar("eeeeeeeeeeeeheeeE", "e"));