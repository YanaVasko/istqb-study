import { SYLLABUS_SECTIONS } from "./syllabus";
import { GLOSSARY } from "./glossary";
import { FORMULAS } from "./formulas";
import { SAMPLE_A } from "./official";
import { NOTES } from "./notes";
import { SECTION_QUESTIONS } from "./sectionQuestions";
import { HARD_QUESTIONS } from "./hardQuestions";

const ISTQB = "© International Software Testing Qualifications Board (ISTQB®)";

const course = {
  id: "ct-tas-v1",
  code: "CT-TAS v1.0",
  name: "Test Automation Strategy",
  level: "Specialist Level",
  tone: "olive",
  askIdeas: ["How do I calculate the ROI of test automation?", "What is the difference between pyramid, hourglass and umbrella?", "Which test cases should I automate first?"],
  examName: "Test Automation Strategy Exam Prep",
  syllabus: SYLLABUS_SECTIONS,
  glossary: GLOSSARY,
  formulas: FORMULAS,
  sectionQuestions: [...SECTION_QUESTIONS, ...HARD_QUESTIONS],
  notes: NOTES,
  points: { K2: 1, K3: 2 },
  exams: [
    { id: "tas-mock-a", name: "Sample Exam A", questions: SAMPLE_A, minutes: 60, passPoints: 32, source: `Official ISTQB Sample Exam set A, v1.2, 15 October 2024. ${ISTQB}.` },
  ],
  facts: [["Questions", "40 multiple choice"], ["Total points", "49"], ["Pass mark", "32 points (65%)"], ["Duration", "60 min (+25% non-native)"], ["Points per question", "K2 = 1 · K3 = 2"], ["Entry requirement", "Foundation Level (CTFL) certificate"]],
  studyMinutes: { 1: 45, 2: 60, 3: 225, 4: 135, 5: 150, 6: 150 },
  levels: [["K2", "Understand", "Explain, compare, summarize, give examples."], ["K3", "Apply", "Use a technique in a given situation."]],
  sources: [
    ["Syllabus", "CT-TAS v1.0, 3 May 2024", "The topics in Learn are the official text, word for word. The summaries are written for this app."],
    ["Sample exam", "Set A v1.2", "Questions, answers and official rationales are ISTQB’s. Only the layout is adapted."],
  ],
  credit: `${ISTQB} and the authors of the syllabus and sample exam. Used here for non-commercial study.`,
};
export default course;
