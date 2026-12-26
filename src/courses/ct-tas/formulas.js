/* Formulas for the exam, with worked examples written for this app.
   f: {name = top / bottom, then after}, or {name = line}. sec: syllabus section. q: official sample questions that use it. */
export const FORMULAS = [
  {group:"Return on investment", items:[
    {id:"roi", name:"Return on investment (ROI)", sec:"5.1", q:["tas-a-29","tas-a-30"], f:[{name:"ROI", top:"savings", bottom:"investment"}],
      vars:[["Savings","time or money you save because the tests run automatically"],["Investment","time or money for setup, development, maintenance and runs"]],
      given:"After 5 sprints, the team has saved 120 hours and invested 150 hours.", steps:["120 / 150"], result:"ROI = 0.8. The automation has not paid off yet.",
      tip:"Use the same unit for both parts, for example hours. The ISTQB formula does not subtract the investment first."},
    {id:"turning", name:"Turning point", sec:"5.1", q:["tas-a-29"], f:[{name:"Turning point", line:"first sprint where cumulative savings / cumulative investment is 1 or more"}],
      given:"Cumulative savings after sprints 1 to 4: 20, 50, 90 and 140 hours. Cumulative investment: 60, 80, 100 and 120 hours.", steps:["Sprint 3: 90 / 100 = 0.9","Sprint 4: 140 / 120 = 1.17"], result:"Sprint 4",
      tip:"Use the cumulative values, not the values of a single sprint. If the project ends before this point, automation is not worth it."},
    {id:"savings", name:"Savings by automated runs", sec:"5.1", q:["tas-a-30"], f:[{name:"Savings", line:"(manual time − automated time) × test cases × test runs"}],
      given:"A test takes 12 minutes by hand and 2 minutes automated. There are 30 test cases, and each runs 4 times.", steps:["12 − 2 = 10 minutes saved per run","10 × 30 × 4"], result:"1200 minutes, or 20 hours",
      tip:"The syllabus lists these four metrics, but it does not write the formula out. It also counts the run time of the scripts as an investment. Do not count it twice in your own calculation."},
  ]},
  {group:"Test automation metrics", items:[
    {id:"passfail", name:"Pass-fail ratio", sec:"5.2", f:[{name:"Pass-fail ratio", top:"tests that passed", bottom:"tests that failed"}],
      given:"180 automated tests passed and 20 failed.", steps:["180 / 20"], result:"9, so 9 tests passed for each test that failed",
      tip:"Divide by the failed tests, not by all tests. 180 of 200 would be a pass rate of 90%, which is a different metric."},
    {id:"failures", name:"Failures per defect", sec:"5.2", f:[{name:"Failures per defect", top:"failed automated tests", bottom:"defects that caused them"}],
      given:"24 automated tests failed. The analysis shows 3 defects behind them.", steps:["24 / 3"], result:"8 failures per defect",
      tip:"A high number means that many tests depend on the same part. One defect then hides a lot of other information."},
    {id:"functional", name:"Functional coverage of test automation", sec:"5.2", q:["tas-a-31"], f:[{name:"Functional coverage", top:"requirements covered by automated tests", bottom:"all functional requirements", after:"× 100%"}],
      given:"There are 80 functional requirements. Automated tests cover 60.", steps:["60 / 80 × 100%"], result:"75%",
      tip:"Count requirements, not test cases. Ten tests for the same requirement still cover only one."},
    {id:"code", name:"Code coverage", sec:"5.2", f:[{name:"Code coverage", top:"lines exercised by component tests", bottom:"all lines of code", after:"× 100%"}],
      given:"A component has 500 lines. The component tests run 410 of them.", steps:["410 / 500 × 100%"], result:"82%",
      tip:"There is no fixed percentage that is always enough, and 100% is often hard to reach."},
  ]},
];
