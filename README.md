🔹 1. Project Description

This is a Movie Library Web Application built using React.js and Redux Toolkit.
The app allows users to:

View popular movies
Search movies
See detailed movie information
Login and Logout (basic authentication)
🔹 2. Technologies Used
React.js → UI development
Redux Toolkit → State management
React Router DOM → Routing
Bootstrap → Styling & UI
Axios → API calls
OMDb API → Movie data
🔹 3. Project Structure
src/
│
├── app/
│   └── store.js          → Redux store
│
├── features/
│   ├── movieSlice.js     → Redux logic
│   └── movieApi.js       → API calls
│
├── components/
│   ├── Navbar.jsx
│   ├── MovieList.jsx
│   ├── MovieDetails.jsx
│   ├── Banner.jsx
│   └── PrivateRoute.jsx
│
├── pages/
│   ├── Home.jsx
│   └── Login.jsx
│
├── App.jsx
└── main.jsx
🔹 4. Key Features
🎥 Movie Listing
Displays movies using API
Uses Redux to store data
🔍 Movie Search
Search bar in Navbar
Fetches movies dynamically
📄 Movie Details
Shows:
Title
Poster
Plot
Year
🔐 Authentication
Simple login using localStorage
Protected routes using PrivateRoute
🔓 Logout
Removes user from localStorage
Redirects to login
🎞️ Banner Carousel
Bootstrap carousel
Displays movie posters
🔹 5. Redux Flow
Component dispatches action
Action calls API (async thunk)
Data stored in Redux store
UI updates automatically
🔹 6. API Integration
Used OMDb API
Fetch:
Movie list
Search results
Movie details
🔹 7. Routing
/login → Login page
/ → Home (protected)
/movie/:id → Movie details
🔹 8. UI Design
Bootstrap components used:
Navbar
Cards
Buttons
Carousel
🔹 9. Error & Loading Handling
Shows loading message while fetching
Handles API errors
🔹 10. Final Output
Fully working movie app
Clean UI
Search + Details + Auth working


this is the login page
<img width="568" height="354" alt="image" src="https://github.com/user-attachments/assets/937aeaf9-48a8-47bb-91af-9af3419c18f2" />

this is home page
<img width="1886" height="911" alt="Screenshot 2026-04-23 152753" src="https://github.com/user-attachments/assets/27fd73f8-2501-4411-8d35-858cdd64cc8b" />


