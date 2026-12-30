import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { FORMULAS } from "./formulas";
import { SAMPLE_A, EXTRA_A } from "./official";
import { NOTES } from "./notes";
import { SECTION_QUESTIONS } from "./sectionQuestions";
import { HARD_QUESTIONS } from "./hardQuestions";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ctal-ta-v4",
  code: "CTAL-TA v4.0",
  name: "Advanced Level Test Analyst",
  level: "Advanced Level",
  tone: "rose",
  askIdeas: ["How do I find ON, OFF, IN and OUT points?", "How do I count 1-switches and round trips?", "Which test technique fits which risk?"],
  examName: "Test Analyst Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  glossary: GLOSSARY,
  formulas: FORMULAS,
  sectionQuestions: [...SECTION_QUESTIONS, ...HARD_QUESTIONS],
  notes: NOTES,
  points: { K2: 1, K3: 2, K4: 3 },
  exams: [
    { id: "ta-mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 120, passPoints: 51, source: `Official ISTQB Sample Exam set A, v4.1, 8 July 2025. ${ISTQB}.` },
    { id: "ta-mock-a-extra", name: "Sample Exam A, additional questions", questions: EXTRA_A, source: `Additional questions from the official ISTQB Sample Exam set A, v4.1, 8 July 2025. ${ISTQB}.` },
  ],
  facts: [["Questions", "45 multiple choice"], ["Total points", "78"], ["Pass mark", "51 points (65%)"], ["Duration", "120 min (+25% non-native)"], ["Points per question", "K2 = 1 · K3 = 2 · K4 = 3"], ["Entry requirement", "Foundation Level (CTFL) certificate"]],
  studyMinutes: { 1: 225, 2: 90, 3: 615, 4: 60, 5: 225 },
  levels: [["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."], ["K4", "Analyze", "Break down a situation and choose the best solution."]],
  sources: [
    ["Syllabus", "CTAL-TA v4.0, 2 May 2025", "The topics in Learn are the official text, word for word. The summaries are written for this app."],
    ["Sample exam", "Set A v4.1", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted. Drag-and-drop questions without answer options are left out."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exam. Used here for non-commercial study.`,
};
export default course;
