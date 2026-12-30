import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { FORMULAS } from "./formulas";
import { SAMPLE_A, EXTRA_A } from "./official";
import { NOTES } from "./notes";
import { SECTION_QUESTIONS } from "./sectionQuestions";
import { HARD_QUESTIONS } from "./hardQuestions";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ct-ai-v2",
  code: "CT-AI v2.0",
  name: "AI Testing",
  level: "Specialist Level",
  tone: "teal",
  askIdeas: ["What is the difference between precision and recall?", "How do I test when there is no expected result?", "What is the difference between data drift and concept drift?"],
  examName: "AI Testing Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  specialKeywords: "AI-specific keywords",
  glossary: GLOSSARY,
  formulas: FORMULAS,
  sectionQuestions: [...SECTION_QUESTIONS, ...HARD_QUESTIONS],
  notes: NOTES,
  points: { K1: 1, K2: 1, K3: 2 },
  exams: [
    { id: "ctai-mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 60, passPoints: 29, source: `Official ISTQB Sample Exam set A, v2.2, 20 July 2026. ${ISTQB}.` },
    { id: "ctai-mock-a-extra", name: "Sample Exam A, additional questions", questions: EXTRA_A, source: `Additional questions from the official ISTQB Sample Exam set A, v2.2, 20 July 2026. ${ISTQB}.` },
  ],
  facts: [["Questions", "40 multiple choice"], ["Total points", "44"], ["Pass mark", "29 points (65%)"], ["Duration", "60 min (+25% non-native)"], ["Points per question", "1 or 2"], ["Entry requirement", "Foundation Level (CTFL) certificate"]],
  studyMinutes: { 1: 120, 2: 45, 3: 375, 4: 195, 5: 180, 6: 225, 7: 30 },
  levels: [["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."]],
  sources: [
    ["Syllabus", "CT-AI v2.0, 17 April 2026", "The topics in Learn are the official text, word for word. The summaries are written for this app. Hands-on exercises for training courses are left out."],
    ["Sample exam", "Set A v2.2", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted. Drag-and-drop questions without answer options are left out."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exam. Used here for non-commercial study.`,
};
export default course;
