// src/services/authService.js

const authService = {
  login: (email, password) => {
    return new Promise((resolve) => {
      // accept any email/password for testing
      resolve({ message: "Login successful", user: { email } });
    });
  },
  signUp: (email, password) => Promise.resolve({ message: "Signup successful" }),
  passwordChange: (email) => Promise.resolve({ message: "Password change link sent" })
};

export default authService;
