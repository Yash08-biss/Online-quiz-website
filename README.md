# QuickQuiz — Online Quiz Application

A responsive multiple-choice quiz built using HTML, CSS and vanilla JavaScript.

## Features
- 10 multiple-choice questions
- Next and Previous navigation
- Saves selected answers while navigating
- Displays immediate feedback after selecting an answer
- Tracks answered questions and progress
- Calculates score after submission
- Result message based on score
- Restart quiz functionality
- Responsive layout for mobile and desktop

## Project structure
```text
online-quiz-application/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Run locally
1. Download or clone this repository.
2. Open the project folder.
3. Double-click `index.html`, or open it using a browser.
4. Answer questions, use Previous/Next, submit, and restart.

No backend or package installation is required.

## Technologies
- HTML: page structure and quiz elements
- CSS: layout, colours, responsive design and visual feedback
- JavaScript: question data, answer state, navigation, event handling and score calculation
- Git/GitHub: version control and source-code hosting
- Amazon S3: optional static website deployment

## GitHub workflow
```bash
git init
git add .
git commit -m "Initial online quiz application"
git branch -M main
git remote add origin YOUR_REPOSITORY_URL
git push -u origin main
```

## Deploy to Amazon S3 (optional)
1. Create a dedicated S3 bucket with a globally unique name.
2. Upload `index.html`, `style.css`, and `script.js` (README is not required for the website).
3. In the bucket Properties, enable Static website hosting and set `index.html` as the index document.
4. Configure the bucket's public access only for this practice project, following your instructor's guidance. A public-read bucket policy may be required for website access.
5. Open the S3 website endpoint and test all quiz features.
6. For production use, prefer a secure CDN/origin-access setup rather than making an entire bucket public.

## Limitations and future improvements
- Questions are stored in JavaScript, not a database.
- There is no login or server-side result storage.
- Future improvements: random questions, timer, categories, leaderboard and backend/database integration.
