// Function to find the maximum of three numbers
function findMaxOfThree(number1, number2, number3) {
   if(number1 >= number2 && number1 >= number3) {
      return number1;
   }
   if(number2 >= number1 && number2 >= number3) {
      return number2;
   }
   return number3;
}

console.log(findMaxOfThree(4, 9, 2));// Output: 9
console.log(findMaxOfThree(5, 5, 2)); // Output: 5
console.log(findMaxOfThree(1, 3, 8)); // Output: 8
