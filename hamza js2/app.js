//                 chapter9-11

// 1.



// var cityName = prompt("Enter a city name:");
// if (cityName.toLowerCase() === "karachi") {
//   alert("Welcome to city of lights");
// }




// 2.



// var gender = prompt("Enter your gender (male/female):");
// if (gender.toLowerCase() === "male") {
//   alert("Good Morning Sir.");
// } else if (gender.toLowerCase() === "female") {
//   alert("Good Morning Ma'am.");
// }



// 3. 




// var signalColor = prompt("Enter the color of the traffic signal (Red, Yellow, Green):");
// if (signalColor.toLowerCase() === "red") {
//   alert("Must Stop");
// } else if (signalColor.toLowerCase() === "yellow") {
//   alert("Ready to move");
// } else if (signalColor.toLowerCase() === "green") {
//   alert("Move now");
// }




// 4.


// var remainingFuel = parseFloat(prompt("Enter the remaining fuel in your car (in litres):"));
// if (remainingFuel < 0.25) {
//   alert("Please refill the fuel in your car");
// }










// 6.



// var totalMarks = 300;
// var subject1 = parseInt(prompt("Enter marks for Subject 1 (out of 100):"));
// var subject2 = parseInt(prompt("Enter marks for Subject 2 (out of 100):"));
// var subject3 = parseInt(prompt("Enter marks for Subject 3 (out of 100):"));

// var marksObtained = subject1 + subject2 + subject3;
// var percentage = (marksObtained / totalMarks) * 100;

// var grade;
// var remarks;

// if (percentage >= 80) {
//   grade = "A-one";
//   remarks = "Excellent";
// } else if (percentage >= 70) {
//   grade = "A";
//   remarks = "Good";
// } else if (percentage >= 60) {
//   grade = "B";
//   remarks = "You need to improve";
// } else {
//   grade = "Fail";
//   remarks = "Sorry";
// }

// document.write("<h1>Marks Sheet</h1>");
// document.write("<p>Total marks: " + totalMarks + "</p>");
// document.write("<p>Marks obtained: " + marksObtained + "</p>");
// document.write("<p>Percentage: " + percentage.toFixed(2) + "%</p>");
// document.write("<p>Grade: " + grade + "</p>");
// document.write("<p>Remarks: " + remarks + "</p>");




// 7.

// var secretNumber = Math.floor(Math.random() * 10) + 1;
// var userGuess = parseInt(prompt("Guess the secret number (between 1 and 10):"));



// // a.


// if (userGuess === secretNumber) {
//   alert("Bingo! Correct answer");
// }


// // b.


// else if (userGuess + 1 === secretNumber) {
//   alert("Close enough to the correct answer");
// } else {
//   alert("Sorry, that's not the correct number. The secret number was " + secretNumber);
// }



// 8. 


// var userNumber = parseInt(prompt("Enter a number to check if it's divisible by 3:"));
// if (userNumber % 3 === 0) {
//   alert("The number " + userNumber + " is divisible by 3.");
// } else {
//   alert("The number " + userNumber + " is not divisible by 3.");
// }



// 9. 


// var number = parseInt(prompt("Enter a number to check if it's even or odd:"));
// if (number % 2 === 0) {
//   alert(number + " is an even number.");
// } else {
//   alert(number + " is an odd number.");
// }




// 10. 


// var temperature = parseFloat(prompt("Enter the current temperature:"));
// if (temperature > 40) {
//   alert("It is too hot outside.");
// } else if (temperature > 30) {
//   alert("The Weather today is Normal.");
// } else if (temperature > 20) {
//   alert("Today's Weather is cool.");
// } else if (temperature > 10) {
//   alert("OMG! Today's weather is so Cool.");
// }



// 11. 



// var num1 = parseFloat(prompt("Enter the first number:"));
// var operator = prompt("Enter the operation (+, -, *, /, %):");
// var num2 = parseFloat(prompt("Enter the second number:"));

// var result;

// if (operator === "+") {
//   result = num1 + num2;
// } else if (operator === "-") {
//   result = num1 - num2;
// } else if (operator === "*") {
//   result = num1 * num2;
// } else if (operator === "/") {
//   if (num2 !== 0) {
//     result = num1 / num2;
//   } else {
//     result = "Error: Division by zero is not allowed.";
//   }
// } else if (operator === "%") {
//   result = num1 % num2;
// } else {
//   result = "Invalid operator entered.";
// }

// alert("The result is: " + result);

