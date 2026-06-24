// Task 1 - Employee Name
// Ask the employee for their name using prompt().
// Print the employee name in the console.
// Display "Welcome <Employee Name>" on the webpage.

let employeeName = prompt("Enter your employee name:");

console.log("Employee Name:", employeeName);
document.writeln("<h2>Welcome " + employeeName + "</h2>");


// Task 2 - Company Entry Confirmation
// Show a confirm box and print true/false in the console.

let isReady = confirm(
  "Are you ready to join today's JavaScript training?"
);

console.log("Training confirmation:", isReady);


// Task 3 - Customer Greeting
// Show a welcome alert and print a message in the console.

alert("Welcome to Stackly Solutions!");

console.log("Customer entered the website.");


// Task 4 - Student Details
// Ask the student for their name and age.

let studentName = prompt("Enter the student name:");
let studentAge = prompt("Enter the student age:");

console.log("Student Name:", studentName);
console.log("Student Age:", studentAge);


// Task 5 - Product Price
// Create a variable using let and update its value.

let productPrice = 1000;

productPrice = 1250;

console.log("Updated Product Price:", productPrice);


// Task 6 - Login Validation
// Ask the user for their username and validate it.

let username = prompt("Enter your username:");

if (username === null || username.trim() === "") {
  console.warn("Warning: Username is empty.");
} else {
  console.log("Login Successful: " + username);
}


// Task 7 - Website Maintenance
// Display an alert and print an error message.

alert("Website is under maintenance.");

console.error("Error: Website is currently unavailable.");


// Task 8 - Feedback Collection
// Ask for feedback and display a thank-you message.

let feedback = prompt("How was today's JavaScript session?");

console.log("Session Feedback:", feedback);
document.writeln("<p>Thank you for your feedback!</p>");


// Task 9 - Profile Information
// Ask for name, city, and favorite programming language.

let profileName = prompt("Enter your name:");
let city = prompt("Enter your city:");
let favoriteLanguage = prompt(
  "Enter your favorite programming language:"
);

console.log("Profile Name:", profileName);
console.log("City:", city);
console.log("Favorite Programming Language:", favoriteLanguage);


// Task 10 - Mini Registration Form
// Ask for registration details and print them in the console.

let fullName = prompt("Enter your full name:");
let email = prompt("Enter your email address:");
let mobileNumber = prompt("Enter your mobile number:");

console.log("===== Registration Details =====");
console.log("Name   :", fullName);
console.log("Email  :", email);
console.log("Mobile :", mobileNumber);

alert("Registration Successful!");