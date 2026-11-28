# KnowBridge architecture — SYN X

## Architecture overview
KnowBridge is a client-side single-page application. The interface is written in semantic HTML5, styled with CSS3, and powered by vanilla JavaScript. No server or external framework is required.

```text
WEB DEV MINI PROJECT/
├── index.html
├── README.md
├── ARCHITECTURE.md
└── assets/
    ├── css/
    │   └── style.css
    └── js/
        └── app.js
```

## Main modules
1. **Discover module** — renders sample student profiles and supports search, category/availability filters, sorting, favourites, and match explanations.
2. **Matching module** — compares complementary skills, shared interests, and availability using a weighted rule-based score.
3. **Requests module** — creates and manages incoming/outgoing exchange requests with pending, accepted, declined, and cancelled states.
4. **Profile module** — edits the local demo profile, validates inputs, and calculates profile completeness.
5. **Persistence module** — stores the profile, favourites, and requests in browser LocalStorage with basic schema validation.

## Data flow
- JavaScript loads fictional sample profiles and reads the current user's demo profile from LocalStorage.
- Search and filter controls update the displayed student list.
- The matching function calculates a score for each student and returns factor details for the explanation dialog.
- Request actions update request status and re-render the request list and dashboard statistics.
- Profile changes are validated, saved locally, and used in subsequent match calculations.

## Matching formula
`Score = 10 + skill-to-learn (0 or 35) + skill-to-share (0 or 35) + shared interests (0 to 15) + availability (0 or 5)`

The score is capped at 100. It is an explainable demonstration algorithm, not machine learning.

## Feasibility and limitations
The prototype is feasible using only HTML, CSS, and JavaScript and can run in a modern browser. LocalStorage is suitable for demonstrating persistence on one device. A production version would require a secure backend, user authentication, a shared database, moderation, and real communication features.
