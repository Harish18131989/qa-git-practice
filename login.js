function login(username, password) {

    if (username === "admin" && password === "admin123") {
        console.log("Login successful");
    } else {
        console.log("Login failed");
    }
}

function validateUsername(username) {

    if (username === "") {
        console.log("Username is required");
    } else {
        console.log("Username is valid");
    }
}
function validatePassword(password) {

    if (password === "") {
        console.log("Password is required");
    } else {
        console.log("Password is valid");
    }
}
validatePassword("admin123");
login("admin", "admin123");

validateUsername("admin");