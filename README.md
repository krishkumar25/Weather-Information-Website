# Weather Information Website
 
A responsive weather dashboard built with **HTML, CSS and JavaScript**. Search any city to see temperature (°C), conditions, humidity, wind speed, weather icon, city and country. Data comes from the free [OpenWeatherMap](https://openweathermap.org/api) API.
 
BCA 5th Semester individual project.
 
## Features
- City search with Search button (Enter key also works)
- Temperature, condition, humidity, wind speed, feels-like, weather icon
- City name + country code and the city's local time
- Loading spinner while fetching
- Clear messages for invalid city, wrong API key, rate limit, server and network errors
- Responsive on mobile, tablet and desktop
 
## Project structure
```
Weather-Information-Website/
├── index.html         # page structure
├── style.css          # design and responsive layout
├── script.js          # logic: fetch API, show data, handle errors
├── config.example.js  # template for the API key (safe to upload)
├── config.js          # YOUR real key (ignored by Git, never uploaded)
├── .gitignore         # tells Git to ignore config.js
├── README.md
└── assets/            # screenshots, logo, etc.
```
 
## Setup
1. Create a free account at https://openweathermap.org/api and copy your API key (My API keys page). A new key can take up to 2 hours to activate.
2. Copy `config.example.js` and rename the copy to `config.js`.
3. Open `config.js` and replace `PASTE_YOUR_API_KEY_HERE` with your key.
4. Open `index.html` in a browser (or use the VS Code "Live Server" extension).
 
## Security note
`config.js` is listed in `.gitignore`, so your key is not uploaded to GitHub. Because this is a front-end-only project, the key is still visible in the browser's Network tab while the site runs. For a real production site, a small backend server should hold the key. For a college project with a free key, this is acceptable; if a key ever leaks, delete it on the OpenWeatherMap dashboard and create a new one.
 
## Technologies
HTML5, CSS3 (Flexbox, Grid, media queries), JavaScript (fetch, async/await), OpenWeatherMap Current Weather API.
 
## Author
Your Name, BCA 5th Semester, Your College
 