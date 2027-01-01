// Exercise 04: Convert a score (0-20) to a grade label
function getGradeLabel(score) {
  if (score < 0 || score > 20) {
    return "Invalid score";
  }
  if (score >= 16) return "Excellent";
  if (score >= 11) return "Good";
  if (score >= 6) return "Pass";
  return "Fail";
}

console.log(getGradeLabel(3));    // Fail
console.log(getGradeLabel(10.5)); // Pass
console.log(getGradeLabel(18));   // Excellent
console.log(getGradeLabel(25));   // Invalid score