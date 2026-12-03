// TODO: Create a multiline string using template literals
const studentName = "Adrian";
const courseTitle = "Entry-level Web Developer";

const welcomeMessage = `Hello, ${studentName}!
Welcome to ${courseTitle}.
Let's practice modern ES6+ JavaScript syntax.`;

console.log(welcomeMessage);


// TODO: Create a function that uses template literals for HTML generation
const createProfileCard = (name, role, isActive) => `
  <div class="profile-card">
    <h2>${name}</h2>
    <p>Role: ${role}</p>
    <span>Status: ${isActive ? "Active" : "Inactive"}</span>
  </div>`;

console.log(createProfileCard("Adrian", "Entry-level Web Developer", true));



const addNumbers = (a, b) => a + b;


const greetUser = (user) => `Hi, ${user}!`;

console.log("Sum:", addNumbers(4, 6));
console.log(greetUser("Adrian"));


// TODO: Use arrow functions with array methods
const scores = [45, 72, 88, 94, 60, 53];

const passingScores = scores.filter((score) => score >= 60);
const boostedScores = passingScores.map((score) => score + 5);
const totalPoints = boostedScores.reduce((total, score) => total + score, 0);

boostedScores.forEach((score) => console.log("Boosted score:", score));
console.log("Total boosted points:", totalPoints);