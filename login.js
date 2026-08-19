function login(username, password) {

    if (username === "admin" && password === "admin123") {
        console.log("Login successful");
    } else {
        console.log("Login failed");
    }
}

login("admin", "wrongpassword");