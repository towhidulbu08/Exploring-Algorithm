function summation(n) {
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

//sumOfN(4)=10
//NOTE: we can not calculate  the absolute running time of an algorithm. hence it cannot be time complexity.

//*Count the number of times a statement executes based on the input size , it is time complexity

//In this case, the loop runs n times, so the time complexity is O(n)
