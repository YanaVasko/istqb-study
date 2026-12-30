# ISTQB Study

A free web app that makes studying for ISTQB® software testing certifications easier. It brings the syllabus, official sample exams, short quizzes, formulas and a glossary together in one place.

**Open the app: [istqb-certification-tool.vercel.app](https://istqb-certification-tool.vercel.app)**

You can study everything without an account. Sign in to see your progress. It works on computers and phones, in light and dark mode.

![Welcome page of ISTQB Study](docs/welcome.jpg)

## Courses

| Course | Syllabus | Official sample exams | Formulas |
|---|---|---|---|
| Foundation Level | CTFL v4.0 | A, B, C, D | Yes |
| Advanced Level Test Management | CTAL-TM v3.0 | A, B | Yes |
| Advanced Level Test Analyst | CTAL-TA v4.0 | A | Yes |
| Advanced Level Test Automation Engineering | CTAL-TAE v2.0 | A | None in the syllabus |
| Testing with Generative AI | CT-GenAI v1.1 | A | None in the syllabus |
| AI Testing | CT-AI v2.0 | A | Yes |
| Test Automation Strategy | CT-TAS v1.0 | A | Yes |

Each course keeps its own progress, scores and notes. More courses will be added.

## Features

### Learn

- Read the syllabus topic by topic, with the learning objectives for each section
- Listen to a chapter or start at any topic, read aloud by the voice of your browser, with play and pause
- Switch to a shorter summary of any section
- Mark topics as read and bookmark where you stopped
- See the keywords of each chapter and open them in the glossary

### Sample exams

- Take the official ISTQB sample exams with a timer, like the real exam, or without a time limit
- Flag questions to come back to them later
- Open the list of all questions to see which are answered, flagged or have a note, and jump to any of them
- Use the built-in calculator, which you can drag around the screen, in exams and in section quizzes
- Write a note for any question, and hide or show it with one click
- See your score, the pass mark and your result for each topic when you finish
- Review your answers with the official ISTQB rationale and a short study note

![Timed exam with the calculator open](docs/exam.jpg)

### Short practice

- **Daily quiz:** 12 mixed questions, including some you got wrong before
- **Quick quiz:** 20 questions in 30 minutes
- **My mistakes:** the questions you got wrong, saved so you can repeat them
- **Questions by section:** quizzes with an explanation after each answer

### Formulas and glossary

- Formulas with the meaning of each variable, a worked example and the sample exam questions that use them
- A searchable glossary of the key terms

![Formula with a worked example](docs/formulas.jpg)

### Exam information

- Number of questions, pass mark and duration of each exam
- Recommended study time per chapter
- Cognitive levels (K-levels) and sources

### AI help

- Ask about any topic or question. The app adds the right study notes and copies everything, ready to paste into your own AI chat, such as Claude
- In the version of the app that runs inside Claude, answers appear directly in the app

### Accounts (optional)

- Create an account with an email and password to use the same progress on all your devices
- Choose your exam date in a calendar and see how many days are left
- Get a reminder in the app 1 week and 3 days before the exam, with the sample exams and section tests still to do
- See your progress: topics read, bookmark, best scores and what you have practised
- What you did before signing in is added to the account
- Progress stays until you delete it. Signing out removes it from the device and keeps it in the account
- Work done offline or on two devices at once is joined
- Sign out, reset the password or delete the account at any time

### Install it like an app

- Add the website to the home screen of a phone or to a computer, and open it like any other app: go to **More** and choose **Install the app**
- Study without an internet connection after the first visit

## Your data

Without an account, progress, scores and notes are saved only in your browser, and the app shows them after you sign in. They don't move to other devices, and clearing your browser data deletes them. With an account, they are also saved in Firebase, a database by Google, where only you can read them. The [privacy page](public/privacy.html) has the details. You can also reset a course in the More tab.

## Run it on your computer

You need [Node.js](https://nodejs.org) and npm.

```bash
git clone https://github.com/YanaVasko/istqb-study.git
cd istqb-study
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000). To create a production version in the `build` folder, run `npm run build`.

The website is hosted on Vercel, which publishes every change to the `main` branch.

### Switch on accounts

Accounts use the free plan of [Firebase](https://firebase.google.com). Until it is set up, the app hides everything about signing in.

1. Create a Firebase project, and turn on **Email/Password** in Authentication.
2. Create a Firestore database (Standard edition) and publish the rules in `firestore.rules`.
3. Register a web app in the project settings and copy its configuration into `src/firebaseConfig.js`. These values are public by design. The rules protect the data.
4. Write your contact address in `public/privacy.html` and `public/terms.html`.

## Project structure

```
public/               Icons, page template and syllabus figures
docs/                 Pictures used in this README
scripts/offline.js    Prepares the offline copy after each build
firestore.rules       Who can read and change saved progress
src/
  App.js              Screens, styles and saved progress
  theme.js            Colours and the welcome picture
  ai.js               AI help
  calc.js             Calculator
  stem.mjs            Finds the question in a text, to show it in bold
  calendar.js         Calendar for the exam date
  install.js          Installing the app and offline use
  listen.js           Reading a chapter aloud
  speechText.mjs      Prepares syllabus text for reading aloud
  account.js          Signing in and syncing progress
  sync.mjs            Joins the progress of two devices
  cloud.js            Contact with Firebase
  firebaseConfig.js   Which Firebase project to use
  fonts/              Lexend, with its license
  courses/
    index.js          List of courses
    build.js          Prepares the course data for the screens
    ctfl/             One folder per course
      index.js        Course details, exam facts and sources
      syllabus.js     Syllabus text and summaries
      official.js     Official sample exam questions
      notes.js        Study notes for the official questions
      sectionQuestions*.js   Extra practice questions
      formulas.js     Formulas with examples
      glossary.js     Key terms
```

The app is built with React 18 and Create React App.

### Add a course

1. Create a folder in `src/courses` with the same files as an existing course.
2. Add the course to the list in `src/courses/index.js`.
3. Never change the `id` of a published course, because saved progress depends on it.

## Sources and copyright

The syllabus content and the official sample exams, including their answers and rationales, are © International Software Testing Qualifications Board (ISTQB®) and their authors. They are used here for non-commercial study. The exact versions are listed in the More tab of each course.

The summaries, study notes, section questions and formula examples were written for this app with the help of AI. They are not ISTQB material and may contain mistakes, so check important points in the [official syllabus](https://istqb.org).

This is an independent project. It is not affiliated with or endorsed by ISTQB®.
