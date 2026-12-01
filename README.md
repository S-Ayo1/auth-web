# Auth Web

A React web app with sign-up, login, a profile dashboard and an edit-profile page, built with Firebase. It shares the same accounts and database as my Flutter mobile app, so a user can sign up on one and log in on the other.

## Features

- Sign up with first name, last name, date of birth, country, state, email and password
- Country and state dropdowns, where the states depend on the chosen country
- Log in and log out with friendly error messages
- Dashboard showing the user's full name and details
- Edit profile page that saves changes to the database
- Pop-up (toast) notifications
- Pages that need a logged-in user redirect everyone else to the login page

## Built with

- React (Vite)
- Firebase Authentication
- Cloud Firestore
- React Router
- react-hot-toast
- country-state-city

## Companion mobile app

This project has a Flutter version with a matching design: [auth_app](https://github.com/S-Ayo1/auth_app).

Both apps use the **same Firebase project**, so they share the same login accounts and the same `users` collection in Firestore. An account created on the website works in the app, and the other way around.

## How the data is stored

Each user has one document in the `users` collection, named after their user ID:

| Field | Example |
| --- | --- |
| firstName | Sherif |
| lastName | Ayo |
| dateOfBirth | 5/11/1978 |
| state | Lagos |
| country | Nigeria |
| email | name@example.com |

Firestore security rules make sure each user can only read and edit their own document.

## Run it yourself

1. Clone the repository and install the packages:

   ```bash
   git clone https://github.com/S-Ayo1/auth-web.git
   cd auth-web
   npm install
   ```

2. Create your own Firebase project, turn on **Email/Password** sign-in under Authentication, and create a **Firestore** database.
3. Register a web app in your Firebase project, then paste its config into `src/firebase.js`.
4. Start the site:

   ```bash
   npm run dev
   ```

## Author

Sherif Ayo, [GitHub](https://github.com/S-Ayo1)