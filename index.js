// Function that displays a greeting message
function displayMessage(name) {
  console.log(`Hello, ${name}!`);
}

// Function that simulates getting user input after 1 second
function getUserInput(callback) {
  setTimeout(() => {
    const username = "Alice"; // simulated fetched username
    callback(username); // calling the callback with the name
  }, 1000);
}

// Calling the function with displayMessage as the callback
getUserInput(displayMessage);
