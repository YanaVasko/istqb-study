/* Formulas for the exam, with worked examples written for this app.
   f: {name = top / bottom, then after}, or {name = line}. sec: syllabus section. q: official sample questions that use it. */
export const FORMULAS = [
  {group:"Value of testing", items:[
    {id:"savings", name:"Average savings per defect", sec:"3.2", q:["tm-a-49","tm-a-50","tm-b-49"], f:[{name:"Savings per defect", line:"external failure cost − (appraisal cost + internal failure cost)"}],
      vars:[["External failure cost","cost of a defect found after the release"],["Appraisal cost","cost of finding a defect by testing or review"],["Internal failure cost","cost of fixing it before the release"]],
      given:"Per defect: external failure €4,000, appraisal €300, internal failure €500", steps:["4,000 − (300 + 500)","4,000 − 800"], result:"€3,200 saved per defect",
      tip:"Prevention cost is not part of this formula."},
    {id:"total-savings", name:"Total savings from testing", sec:"3.2", q:["tm-b-50"], f:[{name:"Total savings", line:"savings per defect × defects found before the release"}],
      given:"€3,200 saved per defect, 50 defects found before the release", steps:["3,200 × 50"], result:"€160,000"},
    {id:"coq", name:"Cost of quality", sec:"3.2", f:[{name:"Cost of quality", line:"prevention + appraisal + internal failure + external failure"}],
      given:"Prevention €10,000, appraisal €30,000, internal failure €20,000, external failure €90,000", steps:["10,000 + 30,000 + 20,000 + 90,000"], result:"€150,000"},
    {id:"roi", name:"Return on investment (ROI)", sec:"1.6", q:["tm-a-25"], f:[{name:"ROI", top:"benefits − costs", bottom:"costs", after:"× 100%"}],
      given:"In its first year a tool costs €25,000 in total and saves €40,000 of manual testing.", steps:["(40,000 − 25,000) / 25,000 × 100%","15,000 / 25,000 × 100%"], result:"60%",
      tip:"Official Sample Exam A divides the yearly saving, after yearly tool costs, by the purchase price instead. Use the numbers and the definition in the question."},
  ]},
  {group:"Risk", items:[
    {id:"risk", name:"Risk level", sec:"1.3", q:["tm-a-11"], f:[{name:"Risk level", line:"risk likelihood × risk impact"}],
      given:"Risk A: 30% and €200,000. Risk B: 10% and €500,000.", steps:["Risk A: 0.30 × 200,000 = €60,000","Risk B: 0.10 × 500,000 = €50,000"], result:"Risk A comes first",
      tip:"The biggest impact is not always the biggest risk. Multiply only when you have real numbers. For scales such as low and high, use a risk matrix."},
  ]},
  {group:"Test estimation", items:[
    {id:"three-point", name:"Three-point estimate", sec:"2.2", f:[{name:"E", top:"a + 4 × m + b", bottom:"6"},{name:"SD", top:"b − a", bottom:"6"}],
      vars:[["a","most optimistic estimate"],["m","most likely estimate"],["b","most pessimistic estimate"]],
      given:"a = 10 days, m = 15 days, b = 26 days", steps:["E = (10 + 4 × 15 + 26) / 6 = 96 / 6 = 16","SD = (26 − 10) / 6 = 2.67"], result:"16 ± 2.67 days",
      tip:"The formula comes from the Foundation Level syllabus, which this course builds on."},
    {id:"ratio", name:"Estimation based on ratios", sec:"2.2", f:[{name:"Test effort", top:"past test effort", bottom:"past development effort", after:"× new development effort"}],
      given:"A past project needed 200 days of testing for 800 days of development. The new one needs 1,000 days of development.", steps:["200 / 800 × 1,000"], result:"250 days"},
  ]},
  {group:"Metrics for reports", items:[
    {id:"ddp", name:"Defect detection percentage (DDP)", sec:"2.1", f:[{name:"DDP", top:"defects found by testing", bottom:"defects found by testing + defects found later", after:"× 100%"}],
      given:"Testing found 180 defects. Customers found 20 later.", steps:["180 / (180 + 20) × 100%"], result:"90%", tip:"The syllabus names this metric but does not give the formula."},
    {id:"coverage", name:"Requirements and risk coverage", sec:"2.1", f:[{name:"Requirements coverage", top:"requirements covered by test cases", bottom:"all requirements", after:"× 100%"},{name:"Product risk coverage", top:"product risks mitigated by test cases", bottom:"all identified product risks", after:"× 100%"}],
      given:"48 of 60 requirements have test cases. Test cases mitigate 9 of 12 product risks.", steps:["Requirements: 48 / 60 × 100%","Risks: 9 / 12 × 100%"], result:"80% and 75%"},
  ]},
];
