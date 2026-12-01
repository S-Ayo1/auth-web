const messages = {
  "auth/email-already-in-use": "This email is already registered",
  "auth/weak-password": "Password must be at least 6 characters",
  "auth/invalid-email": "Please enter a valid email",
  "auth/invalid-credential": "Incorrect email or password",
  "auth/user-not-found": "Incorrect email or password",
  "auth/wrong-password": "Incorrect email or password",
  "auth/too-many-requests": "Too many attempts. Please try again later",
  "auth/network-request-failed": "No internet connection. Please try again",
  "auth/user-disabled": "This account has been disabled",
};

export function friendlyError(error) {
  return messages[error.code] || "Something went wrong. Please try again.";
}