import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { SAMPLE_A } from "./official";
import { NOTES } from "./notes";
import { SECTION_QUESTIONS } from "./sectionQuestions";
import { HARD_QUESTIONS } from "./hardQuestions";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ctal-tae-v2",
  code: "CTAL-TAE v2.0",
  name: "Advanced Level Test Automation Engineering",
  level: "Advanced Level",
  tone: "amber",
  askIdeas: ["What are the layers of a test automation framework?", "How do I choose between data-driven and keyword-driven testing?", "How do I analyze a failed automated test?"],
  examName: "Test Automation Engineering Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  glossary: GLOSSARY,
  sectionQuestions: [...SECTION_QUESTIONS, ...HARD_QUESTIONS],
  notes: NOTES,
  points: { K2: 1, K3: 2, K4: 3 },
  exams: [
    { id: "tae-mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 90, passPoints: 43, source: `Official ISTQB Sample Exam set A, v2.4, 12 May 2026. ${ISTQB}.` },
  ],
  facts: [["Questions", "40 multiple choice"], ["Total points", "66"], ["Pass mark", "43 points (65%)"], ["Duration", "90 min (+25% non-native)"], ["Points per question", "K2 = 1 · K3 = 2 · K4 = 3"], ["Entry requirement", "Foundation Level (CTFL) certificate"]],
  studyMinutes: { 1: 45, 2: 180, 3: 210, 4: 150, 5: 90, 6: 150, 7: 135, 8: 210 },
  levels: [["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."], ["K4", "Analyze", "Break down a situation and choose the best solution."]],
  sources: [
    ["Syllabus", "CTAL-TAE v2.0, 3 May 2024", "The topics in Learn are the official text, word for word. The summaries are written for this app."],
    ["Sample exam", "Set A v2.4", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exam. Used here for non-commercial study.`,
};
export default course;
