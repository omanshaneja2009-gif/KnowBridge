# KnowBridge — SYN X

KnowBridge is a responsive, front-end student knowledge-sharing website built with HTML5, CSS3, and vanilla JavaScript. It helps students discover peers with complementary skills and initiate structured knowledge-exchange requests.

## Run the project
1. Extract the ZIP folder.
2. Open `index.html` in a modern browser, or open the folder in VS Code and use Live Server.
3. Use the Discover, Requests, and My Profile sections to explore the demo.

## Main features
- Responsive single-page interface with Discover, Requests, and My Profile views.
- Search by student name, course, skills, bio, and interests.
- Filter by category and availability; sort by match score, name, or availability.
- Save favourite profiles and view saved profiles only.
- Transparent rule-based matching score with a factor-by-factor explanation.
- Create, accept, decline, and cancel knowledge-exchange requests.
- Profile editing with input validation and profile-completion indicator.
- LocalStorage persistence for profile, favourites, and requests.
- Browser Back/Forward support through URL hash navigation.
- Accessible labels, live regions, keyboard focus indicators, and reduced-motion support.

## Matching algorithm
The match score is calculated using a transparent weighted rule:
- Base score: 10 points.
- A skill the current user wants to learn that the other student offers: 35 points.
- A skill the current user offers that the other student wants to learn: 35 points.
- Shared interests: 5 points each, up to 15 points.
- Same or flexible availability: 5 points.
- Maximum score: 100 points.

The score is a simple rule-based recommendation aid, not an AI prediction.

## Demo limitations
This is a front-end-only academic prototype. Student profiles are fictional sample data. Profile edits, favourites, and requests are saved only in the current browser using LocalStorage. Data is not shared or synchronized between students or devices. There is no backend, authentication, identity verification, or real messaging. Do not enter personal or sensitive information.

## Project structure
- `index.html` — semantic page structure and forms
- `assets/css/style.css` — styling, responsive layouts, focus states, and motion preferences
- `assets/js/app.js` — sample data, matching, search, requests, validation, and LocalStorage
- `ARCHITECTURE.md` — architecture and data flow

## Live demo
The GitHub Pages deployment workflow is included in this repository. To publish the site, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source. The workflow will then publish updates whenever changes are pushed to `main`.

Once the first deployment succeeds, the site will be available at:
https://omanshaneja2009-gif.github.io/KnowBridge/

## Repository topics
`student-project` · `skill-sharing` · `knowledge-sharing` · `html` · `css` · `javascript` · `frontend` · `university-project`
