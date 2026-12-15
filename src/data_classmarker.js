// Questions imported from ClassMarker (group 01_TM3.0_2025) for personal study, grouped by syllabus chapter.
// Images are loaded from ClassMarker's image server.
export const CM_IMG_BASE = "https://0cm.classmarker.com/";
export const CM_SECTIONS = [
 {
  "id": "cm-s1",
  "name": "Section 1",
  "title": "Managing the Test Activities",
  "questions": [
   {
    "id": 1001,
    "section": "Test Process",
    "lo": "TM-1.1.1",
    "k": "K2",
    "pts": 1,
    "q": "You are test manager in a large CRM implementation project. You are required to establish a test plan before the development starts.\n\nWhich of the following activities is MOST ESSENTIAL in developing and establishing the test plan?\n\nSelect ONE option",
    "opts": [
     "Reaching consensus among all stakeholders",
     "Defining test objectives based on regulatory standards",
     "Establishing readiness to begin testing",
     "Having all stakeholders identify their risk mitigation strategy"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Per syllabus section 1.1.1, all aspects of the test plan need to be accepted by all stakeholders. Therefore, reaching consensus among all stakeholders is the most essential activity in developing and establishing a test plan.\n\nb) Is not correct. The test plan relates to the test objectives, but compared to option a) it is NOT the most essential activity in developing and establishing a test plan. Regulatory standards are not applicable in all test situations.\n\nc) Is not correct - Establishing readiness to begin testing is a typical test monitoring and controlling activity (1.1.2)\n\nd) Is not correct. Risk mitigation relates to the overall project and is not unique for the individual stakeholders."
   },
   {
    "id": 1002,
    "section": "Test Process",
    "lo": "TM-1.1.2",
    "k": "K2",
    "pts": 1,
    "q": "Which of the following MOST accurately defines the goal of test monitoring?\nSelect ONE option.",
    "opts": [
     "Test monitoring compares the actual test progress against the planned progress.",
     "Test monitoring compares the actual results against the expected results.",
     "Test monitoring assesses with newly identified or known risks after they have changed.",
     "Test monitoring implements the test plan and swiftly initiates corrective actions."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Per syllabus section 1.1.2, the primary goal of test monitoring is to continuously track and compare actual test progress and status against the planned baseline to provide visibility to stakeholders.\n\nb) Is not correct. Comparing actual vs. expected results is part of test execution/result evaluation; test results are only one input to monitoring and do not define its goal.\n\nc) Is not correct. Assessing newly identified or changed risks belongs to risk management/test control; but the assessment and decisions are control activities.\n\nd) Is not correct. Implementing the test plan and initiating corrective actions are activities of test control; not test monitoring."
   },
   {
    "id": 1018,
    "section": "Test Process",
    "lo": "TM-1.1.3",
    "k": "K2",
    "pts": 1,
    "q": "Q A1\nTM-1.1.3\n\nAs a test manager you have to establish checklists in many different phases of your test project. Which of the following is the most accurate description of a “test completion check”?\n\nSelect ONE option.",
    "opts": [
     "A test completion check ensures that all testware is completed as planned.",
     "A test completion check ensures that all important lessons learned are documented.",
     "A test completion check ensures that all testware are stored in the configuration management system.",
     "A test completion check ensures that test plans are developed to ensure that good practices are repeatable."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Per syllabus section 1.1.3, this activity ensures all test activities have been accomplished. This is part of the test closure process, which also includes other activities such as lessons learned and testware archiving.\n\nb) Is not correct. Lessons learned is a different test completion activity.\n\nc) Is not correct. This is another test closure activity.\n\nd) Is not correct. This is part of the lessons learned activity."
   },
   {
    "id": 1003,
    "section": "Context of Testing",
    "lo": "TM-1.2.2",
    "k": "K2",
    "pts": 1,
    "q": "Which statement BEST describes why knowledge about stakeholders in a stakeholder matrix is relevant for test management?\n\n Select ONE option.",
    "opts": [
     "It helps to involve stakeholders with high influence and interest at an early stage and to manage their expectations in a targeted manner.",
     "It serves to identify the most important stakeholders and make their perspectives the basis for key decisions.",
     "It sets out binding and general guidelines on which stakeholders have the highest priority in all projects.",
     "It replaces risk management and risk mitigation, as all stakeholders can contribute their views on the risks."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. A stakeholder (power–interest) matrix helps test management identify high-influence, high-interest stakeholders early, tailor communication, and proactively manage their expectations and engagement.\n\nb) Is not correct. The matrix helps identify key stakeholders, but their perspectives should inform—not automatically determine—major decisions, which must also consider objectives, risks, evidence, and constraints.\n\nc) Is not correct. Stakeholder prioritization is project-specific and dynamic; a matrix does not establish universal, binding priorities that apply across all projects.\n\nd) Is not correct. Stakeholder analysis supports risk management but does not replace it; risks still require systematic identification, assessment, mitigation, and monitoring."
   },
   {
    "id": 1004,
    "section": "Context of Testing",
    "lo": "TM-1.2.3",
    "k": "K2",
    "pts": 1,
    "q": "A company is transitioning from a sequential development process to a hybrid software development model that combines agile sprints with phase-based release cycles. The test team is having difficulty adjusting to the shorter iterations and continuous testing cycles. Which of the following test management activities is MOST IMPORTANT in this situation?\n\nSelect ONE option.",
    "opts": [
     "Coaching and mentoring the test team on continuous integration (CI) and agile testing practices to support the transition to agile approaches.",
     "Extend release cycles to maintain the usual testing process and ensure coverage.",
     "Protecting test team members from stakeholders in order to shield the team from external distractions during the critical transition phase.",
     "Shift the focus away from pure testing and onto the development goals of the project, as in an agile approach, all members are responsible for quality."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Coaching and mentoring on CI and agile testing directly addresses the team’s difficulty with short iterations and continuous testing, building the skills, practices, and automation needed for fast, reliable feedback.\n\nb) Is not correct. Extending release cycles avoids the problem and undermines the hybrid approach by delaying feedback and reverting toward a sequential cadence.\n\nc) Is not correct. Limiting stakeholder interaction may reduce noise, but it weakens essential collaboration and feedback loops that agile/hybrid models rely on.\n\nd) Is not correct. “Whole-team quality” does not mean reducing focus on testing; deprioritizing testing during the transition increases risk instead of enabling the team to adapt."
   },
   {
    "id": 1005,
    "section": "Context of Testing",
    "lo": "TM-1.2.4",
    "k": "K2",
    "pts": 1,
    "q": "A new test manager joins an organization and is initially tasked with identifying which software development life cycle is currently being used. Four things that she observed were:\n• Test iterations occurred every 3 weeks. • Automation was implemented to aid in meeting time frames. • Products and tasks were completed before moving to the next iteration. • Testing wasn’t starting until the requirements had been completed. Which software development life cycle is currently being used?\n\nSelect ONE option.",
    "opts": [
     "Sequential",
     "Iterative",
     "Hybrid",
     "DevOps"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. The presence of regular 3-week iterations contradicts a purely sequential life cycle.\n\nb) Is not correct. Although iterations fit iterative, the phase gate “testing only after requirements completed” contradicts a purely iterative model.\n\nc) Is correct. The use of iterations (3-week cycles) indicates iterative practice, while gating (‘testing only after requirements completed’) reflects sequential practice. In combination, this is hybrid. The syllabus states that “Hybrid life cycle models are a combination of sequential and iterative models” (section 1.2.3).\n\nd) Is not correct. No DevOps hallmarks mentioned (CI/CD, deployment, monitoring); automation alone isn’t DevOps-specific. (cf. [CTFL V.4])."
   },
   {
    "id": 1019,
    "section": "Context of Testing",
    "lo": "TM-1.2.5",
    "k": "K2",
    "pts": 1,
    "q": "Q A2\nTM-1.2.5\n\nAs a test manager you have to perform different activities at different test levels. Which of the following is NOT a test management activity at the system testing level?\n\nSelect ONE option.",
    "opts": [
     "Defining the test scope",
     "Selecting the tools and test techniques",
     "Deciding which parts need to be integrated and tested",
     "Managing defects throughout the test process"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. Defining the test scope is a test management activity at the system testing level. (see syllabus, section 1.2.5)\n\nb) Is not correct. Selecting the tools and test techniques is a test management activity at the system testing level. (see syllabus, section 1.2.5)\n\nc) Is correct. Deciding which parts need to be integrated and tested is a test management activity at the component integration testing level, not at the system testing level. (see syllabus, section 1.2.5)\n\nd) Is not correct. Managing defects throughout the test process is a test management activity at the system testing level. (see syllabus, section 1.2.5)"
   },
   {
    "id": 1020,
    "section": "Context of Testing",
    "lo": "TM-1.2.6",
    "k": "K2",
    "pts": 1,
    "q": "Q A3\nTM-1.2.6\n\nAs a test manager you have to align your test management activities with the test types. s Which of the following is a test management activity for white-box testing, but not for functional or nonfunctional testing?\n\nSelect ONE option.",
    "opts": [
     "Define the scope",
     "Determine the test tools and test environments.",
     "Measure the coverage of statements.",
     "Monitor test execution based on prioritization of test cases."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. Define the scope is a test management activity for all types of testing. (see section 1.2.6)\n\nb) Is not correct. Determine the test tools and test environments is a test management activity for all types of testing. (see section 1.2.6)\n\nc) Is correct. Measuring the coverage of statements is a test management activity for white-box testing, but not for functional or non-functional testing, as they do not require understanding the internal code structure of the system under test.\n\nd) Is not correct. Monitor test execution based on prioritization of test cases is a test management activity for all types of testing. (see section 1.2.6)"
   },
   {
    "id": 1006,
    "section": "Context of Testing",
    "lo": "TM-1.2.7",
    "k": "K4",
    "pts": 3,
    "q": "You are joining a long-running project as a test manager, which releases new features and bug fixes for a web shop on a daily basis.\n\nSince your predecessor has already left the company, you are working out which combination of test management activities is BEST suited to the project in the short term in order to continue to ensure stakeholder satisfaction and the success of the project in a stable and continuous manner.\n\nWhich two test management activities do you choose?\n\nSelect TWO options.",
    "opts": [
     "Test planning should include a retrospective after the rollout to identify potential weaknesses and problems so that long-term strategies can be developed to reduce risks.",
     "The efficiency of the testing process is an important factor in test planning. Therefore, especially in the context of short iteration cycles, test automation for regression testing should be expanded so that the time frame can be adhered to.",
     "Test monitoring must continuously record the progress of test execution and the status of error conditions so that test control can align the test sequence appropriately with the risks and prioritized requirements.",
     "Quality gate management is very important for test control, so it is necessary to clarify at short notice what a quality gate is in the software life cycle, who makes the decisions about it, and what consequences it has for testing.",
     "Preparing team communication is an important part of test planning. Especially when teams are working in different locations, the coordination infrastructure must be adapted accordingly."
    ],
    "ans": [
     1,
     2
    ],
    "multi": true,
    "exp": "a) Is not correct. Post-rollout retrospectives and long-term strategy work are valuable, but they don’t most directly stabilize a daily release cadence in the short term.\n\nb) Is correct (choose this). Expanding automated regression testing is a key test-planning decision that boosts efficiency and preserves the tight timelines of daily releases.\n\nc) Is correct (choose this). Continuous test monitoring of execution progress and defect status enables timely test control, risk-aligned sequencing, and stable day-to-day delivery.\n\nd) Is not correct. Defining/clarifying quality gates on short notice adds overhead; in a long-running project they should already be established and are not the most urgent lever.\n\ne) Is not correct. Preparing team communication is helpful, especially for distributed teams, but it is less impactful than automation and continuous monitoring for immediate stability."
   },
   {
    "id": 1007,
    "section": "Context of Testing",
    "lo": "TM-1.2.7",
    "k": "K4",
    "pts": 3,
    "q": "Assume you are in a project that develops safety-critical software for a medical device. The software must comply with standards like the IEC 62304 standard and FDA regulations. The project is following an Agile methodology with two-week sprints. The test team consists of four onsite testers and six offsite testers.\n\nThe organization uses a cloud-based DevOps toolchain as the main tool for CI/CD and test automation. The project is in the maintenance phase and starting now will require frequent regression testing due to defect fixes and feature enhancements. The project has a continuous risk management process in place, which involves identifying, assessing, and mitigating any new or existing risks associated with the software changes.\n\nWhich of the following test management activities BEST emphasizes the specific focus of this project?\n\nSelect ONE option.",
    "opts": [
     "Developing a separate risk management plan to identify, assess, prioritize, and reduce risks.",
     "Developing a communication and coordination concept for cooperation between onsite and offsite testers.",
     "Developing a test automation plan to define the scope of automation, tool/framework selection, and metrics.",
     "Developing a regression test plan with scope definition, risk-based prioritization, traceability (changes and test cases), and exit criteria."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. A separate risk management plan duplicates the existing continuous risk process. Test management should integrate with that process, not recreate it, and this does not address the immediate need for frequent, compliant regressions in maintenance.\n\nb) Is not correct. A communication/coordination concept for on-site and offsite testers is useful, but it does not target the project’s specific focus: systematic, compliant regression testing driven by frequent changes in a safety-critical context.\n\nc) Is not correct. A test automation plan can help CI/CD, but a cloud-based DevOps toolchain is already in place. The key emphasis now is deciding what to regress and in what order with compliance evidence, not primarily selecting/defining automation.\n\nd) Is correct. A regression test plan with scope, risk-based prioritization, bidirectional traceability (changes ↔ tests/requirements), and exit criteria directly supports safety-critical compliance (e.g., IEC 62304/FDA), twoweek sprints, and the maintenance phase’s frequent regression needs."
   },
   {
    "id": 1008,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.1",
    "k": "K2",
    "pts": 1,
    "q": "A project involved the migration of a web application to the cloud. The cloud system provider estimated that a system outage was very unlikely. Based on this statement, the test manager decided not to conduct reliability testing for this item because even though the risk impact would be high, the moderate overall risk level did not justify the additional effort and time needed for this test type. Soon after going live, the website became unavailable for two days causing a substantial loss of revenue and reputation to the company.\n\nHow could the test team improve its use of risk-based testing to avoid such problems in the future?\n\nSelect ONE option.",
    "opts": [
     "Involve additional stakeholders in risk analysis to improve the assessment of risk likelihood",
     "Conduct intensive reliability tests even if the risk level is moderate",
     "Involve experienced testers in risk assessment to evaluate the risk level correctly",
     "Use a risk-based testing strategy to avoid such major failures"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. To be most effective, risk analysis should include stakeholders, in this case especially of independent experts in cloud architecture. Relying on statements of the vendor is not enough. In the scenario, the test team underestimated the risk likelihood of a system outage due to the migration of a web application to the cloud. They relied on the cloud system provider’s estimation, which was not accurate or reliable. This led to insufficient reliability testing, which failed to detect the defects that caused the website to become unavailable for two days. To avoid such problems in the future, the test team should involve additional stakeholders in risk analysis, especially independent experts in cloud architecture. These stakeholders can provide more objective and realistic assessments of the risk likelihood, based on their knowledge and experience.\n\nb) Is not correct. In risk-based testing, a moderate risk level only justifies moderate test intensity.\n\nc) Is not correct. Involving experienced testers is not enough for obtaining a reliable assessment of the risk level. A broad group of stakeholders is needed, including independent experts in cloud architecture.\n\nd) Is not correct. It appears that the test team did follow a risk-based testing strategy. Had the risk been assessed correctly, the test team would have conducted reliability testing and detected the defects."
   },
   {
    "id": 1009,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.2",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager, you create a spreadsheet with rows for the system components and columns for their failure modes, their risk likelihood and risk impact. You invite the system architects and business representatives to jointly fill in the system components and failure modes based on their expertise.\n\nWhich risk identification technique are you applying with this procedure?\n\nSelect ONE option.",
    "opts": [
     "Expert interviews",
     "Checklists",
     "Risk workshop",
     "Brainstorming"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. The question does not mention interviewing the stakeholders, only providing them with a prepared spreadsheet.\n\nb) Is not correct. A checklist would be a list of items to check, not a spreadsheet with multiple columns to fill in.\n\nc) Is correct. You organize a workshop with the stakeholders to jointly identify the failure modes of component integration by filling in the template.\n\nd) Is not correct. Brainstorming is a spontaneous technique to share ideas, but in this case a spreadsheet has been prepared which guides the risk identification."
   },
   {
    "id": 1021,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.3",
    "k": "K2",
    "pts": 1,
    "q": "Q A4\nTM-1.3.3\n\nAn Agile team is developing a new web-based application. Which of the factors below will MOST likely NOT influence the level of quality risks?\n\nSelect ONE option.",
    "opts": [
     "The user acceptance testing (UAT) team is assigned to other several high-priority projects.",
     "A new business analyst joined the Agile team with strong domain knowledge, but little test automation experience.",
     "Most of the development team is in India, but the product owner is located in the USA.",
     "A new defect management process has been introduced within the company which is unfamiliar to the developers."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. The unavailability of the UAT team might lead to time/resource pressures, which is a serious factor that can have an adverse effect on the quality.\n\nb) Is correct. Business analysts usually need no test automation knowledge, and if they do need it, developers and testers might help them out.\n\nc) Is not correct. A geographically distributed development team is a serious factor that can have an adverse effect on the quality.\n\nd) Is not correct. The developers being unfamiliar with the new defect management process is a qualification issue among the teams involved."
   },
   {
    "id": 1010,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.4",
    "k": "K4",
    "pts": 3,
    "q": "Risks have been identified for a project and analyzed using a quantitative method, with the following results for risk likelihood and risk impact.\n\nRisk ID  | Description  | Risk Likelihood | Risk Impact\nA | The application may not suit the functionality expected by the business | 40% | 1,500,000 €\nB | The test environment may not be available in time for testing  | 20% | 500,000 €\nC | Users may not understand system documentation  | 90% | 100,000 €\nD | The test manager may not have enough time for this project  | 10% | 6,000,000 €\n\nWhich set of testing activities would be the best to mitigate these risks?\n\nSelect ONE option.",
    "opts": [
     "Address risk A as a high priority by testing an early prototype with business stakeholders, then address risk C by introducing reviews. No testing is planned to mitigate risks B and D.",
     "Execute tests addressing risk A by documentation review, and risk C with black-box testing. Then, address risks B and D with white-box testing.",
     "Mitigate risks by testing risk B and C first with exploratory testing, then test risk A with confirmation testing. Test Risk D as time allows.",
     "Mitigate risks by testing risk A and risk B by testing with business stakeholders using an early prototype and risk D with non-functional testing. Accept risk C without explicit testing."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct - Risk A gives us an exposure of 40% * 1,500,000 = 600,000 € which is the highest, hence this should be prioritized during testing. As a prototype makes main features of the application testable to the users early, this method is appropriate to mitigate the risk. B and D are project risks, therefore other (non-) testing activities are needed.\n\nb) Is not correct - Risk B is not a product risk – hence cannot be mitigated by testing.\n\nc) Is not correct - Risk C gives us an exposure of 90% * 100,000 = 90,000 € which is less than Risk A, hence this is not the priority during testing. Reviewing can mitigate the risk of non-understandable documentation.\n\nd) Is not correct - Risk D is not a product risk – hence cannot be mitigated by testing."
   },
   {
    "id": 1011,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.4",
    "k": "K4",
    "pts": 3,
    "q": "Assume you are in a project that develops a web application for online banking. The project is following an Agile SDLC and has sprints of two weeks each. The application has several features, such as account management, fund transfer, bill payment, and loan application. Each feature has different levels of security, usability, and performance risks.\n\nYou have a test team of six members with different skills and experience.\n\nBased on this scenario, how would you select appropriate test activities to mitigate risks according to their risk level?\n\nSelect ONE option.",
    "opts": [
     "Use static testing and dynamic testing for all features but allocate more test effort and use more thorough test techniques for the features with higher risk levels. Assign the most qualified testers to the features with the highest risk levels. Use reviews and regression testing to ensure quality assurance.",
     "Use static testing for the features with lower risk levels and dynamic testing for the features with higher risk levels. Assign the testers randomly to the features regardless of their skills and experience. Use reviews and regression testing to ensure quality assurance.",
     "Use dynamic testing only for the features with higher risk levels and skip testing for the features with lower risk levels. Assign the testers based on their availability and preference. Use reviews and regression testing to ensure quality assurance.",
     "Use static testing only for the features with higher risk levels and skip testing for the features with lower risk levels. Assign the testers based on their seniority and rank. Use reviews and regression testing to ensure quality assurance."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. It follows the principles of risk-based testing, which states that the test effort should be proportional to the risk level, and that the most qualified people should test the test items with the highest risk levels. This ensures that the most critical features of the application are tested thoroughly and effectively. It also uses both static testing and dynamic testing, which are complementary and can cover different types of risks.\n\nb) Is not correct. It does not use both static testing and dynamic testing for all features, which may result in missing some risks that can only be detected by one or the other. It also does not assign the testers based on their skills and experience, which may affect the quality of testing.\n\nc) Is not correct. It skips testing for the features with lower risk levels, which may still have some defects that can affect the quality of the product. It also does not assign the testers based on their skills and experience, which may affect the quality of testing.\n\nd) Is not correct. It skips testing for the features with lower risk levels, which may still have some defects that can affect the quality of the product. It also does not use dynamic testing, which is essential for verifying the functionality and performance of the product."
   },
   {
    "id": 1012,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.5",
    "k": "K2",
    "pts": 1,
    "q": "Your team is developing a new major version of a mobile application which graphically displays the timetable of various public transport organizations on a common user interface. Your team is following an Agile SDLC with fast iterations and releases. Requirements are rather informal, often collected from user feedback and development. The organizational test strategy requires riskbased testing. To make the risk analysis proceed quickly, you want to involve the members of the Agile team who are familiar with the main risk areas of usability, compatibility, portability, and performance.\n\nWhich technique would you recommend using in this situation?\n\nSelect ONE option.",
    "opts": [
     "Hazard analysis",
     "Pragmatic Risk Analysis and Management",
     "Systematic Software Testing",
     "Fault tree analysis"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "The situation demands a lightweight technique, since the application is nonsafety-critical and lead time and effort are limited both for the team and for the stakeholders.\n\na) Is not correct. Hazard analysis is a heavy-weight technique.\n\nb) Is correct. Pragmatic Risk Analysis and Management (PRAM) is a lightweight technique that can work based on stakeholder input. PRAM involves defining, assessing, and deciding on the risks that matter for the project, and using direct or indirect measures to mitigate them. PRAM is suitable for Agile projects, as it allows quick and flexible risk analysis and management without requiring formal documentation or specifications.\n\nc) Is not correct. Systematic Software Testing is attest approach that requires requirements specifications which are missing in your situation.\n\nd) Is not correct. Fault tree analysis is a time-consuming heavy-weight technique."
   },
   {
    "id": 1022,
    "section": "Risk-Based Testing",
    "lo": "TM-1.3.6",
    "k": "K2",
    "pts": 1,
    "q": "Q A5\nTM-1.3.6\n\nAs a test manager you want to allocate test efforts effectively and decide to use a risk-based testing approach. Which of the following is the MOST problematic when using risk-based testing?\n\nSelect ONE option.",
    "opts": [
     "The project has ten different stakeholders who all want to contribute to risk analysis.",
     "The test team starts out with risk-based test planning but neglects risk control due to project pressure.",
     "The risk items and risk levels of a project are not reused in other projects.",
     "The stakeholders understand the level of the residual risk and may decide to go live before all tests are executed."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. Having 10 stakeholders is not too many and they can contribute to the risk analysis from their fields. Hence this is not a difficulty.\n\nb) Is correct. Neglecting to implement risk control activities is a major difficulty in risk-based testing (“keen beginnings\").\n\nc) Is not correct. Some of the risk items and their risk levels can be relevant in other projects, so not reusing them might mean time loss to the project. However, this might lead to complacency (“Déjà-vu”) and is not the most relevant difficulty.\n\nd) Is not correct. If stakeholders understood the residual risk and decided based on this, then the risks were not missed. So this is not a difficulty; but the essence of risk-based testing."
   },
   {
    "id": 1013,
    "section": "Project Test Strategy",
    "lo": "TM-1.4.1",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager you have been asked by the project manager to establish the test strategy for a software implementation project.\n\nWhich of the following are the most important factors for you to consider ensuring an efficient and effective test strategy?\n\nSelect one option.",
    "opts": [
     "Test types, test techniques and test metrics.",
     "Test levels, entry/exit criteria and test techniques.",
     "Test levels, test types and test techniques.",
     "Test levels, test techniques, and test deliverables."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. Test types and test techniques are part of a test approach. However, test metrics are – together with the test approach – part of the test strategy.\n\nb) Is not correct. Test levels and test techniques are part of a test approach. However, test entry/exit criteria are – together with the test approach – part of the test strategy.\n\nc) Is correct. Choosing a test approach is about making key decisions concerning test levels, test types and test techniques.\n\nd) Is not correct. Test levels and test techniques are part of a test approach. However, test deliverables are – together with the test approach – part of the test strategy."
   },
   {
    "id": 1014,
    "section": "Project Test Strategy",
    "lo": "TM-1.4.2",
    "k": "K4",
    "pts": 3,
    "q": "Assume you are a member of a project that develops a software product for the banking sector. You are responsible for analyzing the organizational test strategy and the project context to choose the appropriate test approach. You consider the following factors:\n\n• The project has a tight budget and a fixed deadline, which means that you must optimize the test effort and avoid unnecessary costs and delays. • The customer has provided detailed requirements and expects high quality and reliability from the product, which means that you must ensure that the product meets the customer´s expectations and complies with the specifications. • The project uses an Agile SDLC model with frequent releases and feedback cycles, which means that you must adapt to changing requirements and deliver test results in short iterations. • The test team consists of four testers with different levels of experience and skills, which means that you must assign the test tasks according to the testers’ capabilities and provide guidance and support when needed. • The test infrastructure is limited and requires manual configuration and maintenance, which means that you must plan and manage the test environment and resources carefully and efficiently. • The product has several interfaces with other systems that need to be tested, which means that you must coordinate and integrate the test activities with the other stakeholders and ensure the compatibility and interoperability of the products.\nWhich of the following test approaches would be most appropriate for this project?\n\nSelect ONE option.",
    "opts": [
     "Risk-based testing to prioritize the most critical and complex features and scenarios, and to allocate the test resources accordingly.",
     "Model-based testing to generate test cases and test data automatically from the requirements, and to measure the test coverage and quality.",
     "Experience-based testing to leverage the testers' expertise and intuition, and to perform exploratory testing in an Agile context.",
     "Testing based on the acceptance criteria to verify the compliance of the product with the customer's specifications, and to enable acceptance testing."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Risk-based testing helps to focus on the most important aspects of testing in terms of quality, reliability, and customer satisfaction, while also considering the constraints of budget, time, and resources. Risk-based testing also supports Agile testing by allowing frequent adjustments of test priorities based on feedback and changes.\n\nb) Is not correct. Model-based testing requires a high initial investment in creating and maintaining models, which may not be feasible given the budget and time constraints. Model-based testing also assumes that the requirements are stable and complete, which may not be the case in an Agile project.\n\nc) Is not correct. Experience-based testing relies heavily on the testers' skills and knowledge, which may vary among the test team members. Experience-based testing also lacks objective criteria for test coverage and quality, which may not meet the customer's expectations.\n\nd) Is not correct. Acceptance testing most likely does not cover all of the aspects of quality and reliability that are relevant for the banking sector such as security, performance, usability, etc."
   },
   {
    "id": 1015,
    "section": "Project Test Strategy",
    "lo": "TM-1.4.2",
    "k": "K4",
    "pts": 3,
    "q": "Assume you are in a project that develops a web application for online banking. The project is customer specific and has strict requirements on security, performance, and reliability. The project uses an Agile SDLC model with two-week sprints and frequent releases.\n\nThe test team consists of four testers with different levels of experience and skills. The test infrastructure is cloud-based and supports various browsers and devices. The test data is provided by the customer and needs to be anonymized before use.\n\nBased only on the scenario, which of the following test approaches would be most appropriate for your project?\n\nSelect ONE option.",
    "opts": [
     "Testing will be done by the whole team using three test levels: unit testing and integration testing, where test cases are jointly created and performed by the developers and the testers grouped in pairs, and system testing where the test cases will be created and performed by the four testers. In unit and integration testing level, white-box testing is used aiming at 100% automation. In all test levels risk-based testing will be used to create and prioritize test cases. For system testing the testers will use all appropriate test techniques to cover acceptance criteria.",
     "Testing will be done by the whole team using four test levels: unit testing, integration testing, system testing and acceptance testing. In unit and integration testing as well as in system testing level, model-based testing will be used thoroughly with a focus on state transition testing. Code coverage is measured while executing the tests and aimed at 90% branch coverage. For acceptance testing the sprint demo is therefore sufficient.",
     "As the project uses an Agile SDLC model, no explicit test levels are defined, and testing will be performed by the developers automating their unit tests and by the four testers using exploratory testing. For this, several test charters will be created that give guidance on using the test infrastructure so that all available browsers and devices are covered. Additionally, usability testing will be performed using checklist-based testing.",
     "Two test levels will be defined. The first test level is a combined unit/integration test level where the four testers will create test cases based on the functional requirements using equivalence partitioning, boundary value analysis, decision tables and state transition testing. These test cases will then be automated by the developers and used in unit/integration testing. In system testing the testers will use exploratory testing for every item which is set to “done” by the developers."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Risk-based testing helps to prioritize the test objectives and test cases based on the security, performance, and reliability risks, while white-box testing helps to verify the internal structures and logic of the web application. Pairing testers and developers is helpful to cover the customer’s requirements and enable a high degree of automation. This test approach is suitable for Agile SDLC models and requires skilled testers.\n\nb) Is not correct. Model-based testing is more suitable for embedded software development than web application development, but the given scenario provides no sufficient basis for it. The test approach does not check the internal structures and logic of the web application, which are important for security, performance, and reliability. Moreover, the demo is probably insufficient as acceptance testing in the context of online banking.\n\nc) Is not correct. Exploratory testing relies on the testers' intuition and creativity. Although usability is typically an issue concerning web applications, this does not satisfy the demands of the given scenario. Exploratory testing may not be consistent or sufficient for testing the security, performance, and reliability aspects of the web application. Agile SDLCs that have different roles for development and test typically also do have at least two different test levels and most do.\n\nd) Is not correct. The given approach focuses on verifying the functionality and quality of the web application against the specified requirements and criteria, but does not address the security, performance, and reliability risks that may arise from the web application's environment, interfaces, or data."
   },
   {
    "id": 1016,
    "section": "Project Test Strategy",
    "lo": "TM-1.4.3",
    "k": "K3",
    "pts": 2,
    "q": "You are part of a team responsible for testing a complex e-commerce website. The team has been given the following objective from Management: \"The system should be defect-free\". According to the S.M.A.R.T criteria, and taking into account the complexity and limited resources of your project, which of the following modifications to this test objective would be most appropriate?\n\nSelect ONE option.",
    "opts": [
     "Our website should be able to perform all planned functions without serious defects that affect the user experience.",
     "By the end of the current development phase, less than 1% of the site's functions should have defects, as measured by the total number of functional test cases included in the test suite.",
     "We aim to ensure that our e-commerce system does not experience any critical outages that could lead to business interruptions within the next year.",
     "Our goal is to reduce the number of defects found in the beta testing by 50% compared to the previous release."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. This goal is not specific or measurable enough. What are \"serious\" defects and how is the \"user experience\" measured? This is not a S.M.A.R.T. test objective, as it is vague and subjective. It does not define what are “planned functions”, “serious defects”, or “user experience”.\n\nb) Is not correct. This is not a S.M.A.R.T. test objective, as the measurement method is not suitable, as the number of failed test cases does not indicate the number of faulty functions.\n\nc) Is not correct. This is not a S.M.A.R.T. test objective, as it may be unrealistic or unattainable. It does not consider the complexity and limited resources of the project, which may affect the reliability of the ecommerce system.\n\nd) Is correct. It is a S.M.A.R.T test objective because it is specific. It is measurable in terms of defects found during beta testing or how it compares the last release. There are no indicators that suggest that this goal has not been achieved, it fits the management´s target and the time frame is given by the beta test."
   },
   {
    "id": 1017,
    "section": "Project Test Strategy",
    "lo": "TM-1.4.3",
    "k": "K3",
    "pts": 2,
    "q": "You are the test manager of a project that develops a mobile app for online shopping. The project is under development and there are high expectations on usability, functionality, and compatibility.\n\nThe project uses a hybrid SDLC model with four-month releases and monthly iterations.\n\nThe test team consists of six testers with various skills and experience. The test infrastructure is cloud-based and supports various devices and operating systems.\n\nThe test data is generated by a test data management tool and needs to be validated before use.\n\nWhich of the following project test objectives is S.M.A.R.T. according to the syllabus text?\n\nSelect ONE option.",
    "opts": [
     "Checking the usability of the app by measuring the time it takes to complete a purchase with the objective that 90% of users can complete their purchase within 3 minutes within the next two months.",
     "Enhancing the level of automated tests by 50% within the next two weeks with the objective of significantly accelerating regression testing and finding more defects to improve user acceptance.",
     "Complying with the rules and regulations of the e-commerce industry which have recently been published and will soon become the regulatory standard in an EU regulation, and thus binding for all stakeholders.",
     "Proving the functionality and compatibility of the app by testing all features on most real devices as well as with emulators provided by an external service provider, within the next two sprints, as there have been negative comments in the stores."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. The objective is specific, measurable, achievable, relevant, and timely. The objective is specific because the objective is clearly defined – the time it takes to complete a purchase. It is measurable because it has a quantifiable criterion for measuring progress: 90% of users should be able to complete the purchase within 3 minutes. The objective is realistic and achievable because it is feasible within the given resources, time frame and is based on a specific user group. It is relevant because it is aligned with the overall project objectives and expectations and usability is an important aspect of the success of an online shopping app. It is timely because it has a defined deadline and should be achieved within the next 2 months (see section 1.4.3).\n\nb) Is not correct. This is not specific, or relevant. It is not specific because it does not define what level of automated tests means or how to measure it. It is not relevant because it is not aligned with the overall project objectives and expectations.\n\nc) Is not correct. This is not measurable or timely. It is not measurable because it does not have specific criteria for measuring progress or determining whether conformity to the standard has been reached. It is not timely because it does not have a defined deadline, which could be the end of each release or iteration.\n\nd) Is not correct. This not measurable how customer feedback evolves and not defined which acceptance criteria apply and therefore not achievable. It is not achievable e.g. no negative feedback anymore, because it is not measurable how to achieve goal this within the development phase."
   },
   {
    "id": 1047,
    "section": "Improving the Test Process",
    "lo": "TM-1.5.1",
    "k": "K2",
    "pts": 1,
    "q": "Assume that you are a test manager and are working to make your test processes more effective and efficient. You already have a management-approved initial budget in place for these process improvements. Last week, an external consultant completed her assessment on the test process and delivered her findings.\n\nWhich of the following is the next step for this process improvement effort, assuming you are following the IDEAL model for process improvement?\n\nSelect ONE option.",
    "opts": [
     "Create a plan for selecting and implementing the assessment recommendations",
     "Implement the assessment recommendations, including any necessary training and piloting.",
     "Initiate the improvement process across the test organization.",
     "Diagnose the current situation by evaluating the sources of inefficiency."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. It’s the third step of the IDEAL process and should follow the steps that have already been carried out so far\n\nb) Is not correct. It’s the fourth step of the IDEAL process, and thus creating a plan should be carried out before\n\nc) Is not correct. This is the first step of the IDEAL process and has already been carried out.\n\nd) Is not correct. This is the second step of the IDEAL process and has already been carried out."
   },
   {
    "id": 1048,
    "section": "Improving the Test Process",
    "lo": "TM-1.5.2",
    "k": "K2",
    "pts": 1,
    "q": "You, as a test consultant, are now responsible for test improvements in a critical project at a small regional bank. The project deals with digital transformation and will continue for two more years using an Agile approach. Since the Test Maturity Model integration (TMMi) is popular in the finance domain, the bank has asked you to use TMMi during your project test improvement activities.\n\nHow would you go about using TMMi in the described context?\n\nSelect ONE option.",
    "opts": [
     "Make clear that model-based improvement using TMMi is not possible on a project level",
     "Recommend that all TMMi level 2 and level 3 process areas be used for these improvement activities.",
     "Focus on the TMMi process areas that especially relate to the activities at the project level, and in addition use the specific “TMMi and Agile” guideline.",
     "Since the project is using an Agile approach, propose using the scrum guide for test improvement activities."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. The syllabus states that model-based improvement can be performed both at an organizational and project level\n\nb) Is not correct. Rather than taking all TMMi level 2 and level 3 process areas into account it would be much more beneficial to consider the process areas that are especially project related and already applied with the current maturity level (see justification for answer C).\n\nc) Is correct. Per syllabus (see section 1.5.2, “Test Maturity Model integration (TMMi)”). Additionally, the syllabus mentions the specific “TMMi in the Agile world” guideline that would be beneficial here.\n\nd) Is not correct. The scrum guide does not provide details on how to do test improvement."
   },
   {
    "id": 1049,
    "section": "Improving the Test Process",
    "lo": "TM-1.5.4",
    "k": "K3",
    "pts": 2,
    "q": "Assume that you are working for an ambitious start-up that is developing a system which provides customized loyalty and rewards programs for small and medium-sized companies selling to webbased customers. The companies using the system are able to self-enroll on the system’s web store and can then create customized buttons for their websites. These buttons can then be used to allow their customers to enroll in the companies’ loyalty and rewards program. Each subsequent purchase earns points, and both companies and their customers can manage the program; for example, to determine the number of points required to receive a free product or service.\n\nYour employer’s marketing staff is heavily promoting the system by offering aggressive discounts on the first year’s fees to sign up inaugural companies. The marketing materials state that the service will be highly reliable and extremely fast for companies and their customers.\n\nFour months ago, the requirements had been completed and the development of the software was started. When analyzing the quality risks, the adaptation of the buttons was classified as the lowest risk, while registration was classified as the highest risk. As planned in the schedule, the first release was launched a month ago and companies and their customers could start registering.\n\nThe system has now been in use by companies and their customers for a month. Your team has used a mix of risk-based testing, requirements-based testing, and reactive testing. You are now conducting a retrospective for the testing work.\n\nWhich TWO of the following areas should most likely be considered in this retrospective?\n\nSelect TWO options.",
    "opts": [
     "Evaluating whether significant problems have been reported by users in button customization.",
     "Deciding if the project plan included all relevant project risks that affected delivery to earlyadopter companies.",
     "Determining the level of detail required for enrollment, customization and managing the test cases.",
     "Measuring the coverage of the enrollment requirements and reporting the results to project and business stakeholders.",
     "Investigating which tests at which test level could have covered issues reported by customers."
    ],
    "ans": [
     0,
     4
    ],
    "multi": true,
    "exp": "a) Is correct. Defect information should be analyzed to evaluate whether the quality risk analysis was correct in a retrospective (see syllabus, section 1.5.4, list with areas to be considered).\n\nb) Is not correct. While a good issue to consider in a retrospective, it is a project-wide issue, not a test-related issue. This retrospective is focusing on the test (see description of the exam question).\n\nc) Is not correct. This is supposed to happen during the implementation process and is not part of the test improvement process (see syllabus, section 1.5.4).\n\nd) Is not correct. This is part of test control and is not part of the retrospective (see syllabus, section 1.5.4).\n\ne) Is correct. This check is important. The earlier defects are found, almost always the more cost-effective it is (see syllabus, section 1.5.4, list with areas to be considered)."
   },
   {
    "id": 1050,
    "section": "Improving the Test Process",
    "lo": "TM-1.5.4",
    "k": "K3",
    "pts": 2,
    "q": "You are a tester in an Agile software development team that has just completed an iteration. You are preparing for the retrospective meeting with the rest of the team. Which of the following activities is NOT part of a typical retrospective?\n\nSelect ONE option.",
    "opts": [
     "Reviewing the test progress, defect detection, and test effectiveness metrics",
     "Identifying the root causes of the testing problems and generating improvement ideas",
     "Assigning responsibilities and defining goals and metrics for the improvement actions",
     "Evaluating the test processes and tools against the industry best practices"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. Reviewing the test progress, defect detection, and test effectiveness metrics are part of the test evaluation process, which is one of the areas to be considered in a retrospective (see syllabus, section 1.5.4).\n\nb) Is not correct. Identifying the root causes of the testing problems and generating improvement ideas is part of the problem analysis and solution generation process, which is one of the areas to be considered in a retrospective (see syllabus, section 1.5.4).\n\nc) Is not correct. Assigning responsibilities and defining goals and metrics for the improvement actions are part of the action planning and implementation process, which is one of the areas to be considered in a retrospective (see syllabus, section 1.5.4).\n\nd) Is correct. Evaluating the test processes and tools against the industry best practices is NOT part of a typical retrospective, but typically part of test process improvement activities."
   },
   {
    "id": 1051,
    "section": "Test Tools",
    "lo": "TM-1.6.1",
    "k": "K2",
    "pts": 1,
    "q": "You are a test manager and the head of the testing team for a new product line with multiple variants for several customers. One of the first tasks you are assigned is to select and introduce a proper tool for test management, as the current tool by your company does not fit the needs of the upcoming product line.\n\nWhich is NOT a best practice for the selection of the new test management tool?",
    "opts": [
     "Choose the successor of the currently used test management tool without further evaluation",
     "List the criteria needed for the product line that are not met by the test management tool",
     "Evaluate which licensing model will best fit the test management of a product line with multiple variants",
     "Evaluate the tool against clear requirements and objective criteria"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. The successor of the currently used tool might have advantages like licensing but if you have not done a requirements analysis, you might not know if the successor fills all of your requirements. Also there might not be a successor.\n\nb) Is not correct. The answer is being listed as a best practice for tool selection in section 1.6.1.\n\nc) Is not correct. The answer is being listed as a best practice for tool selection in section 1.6.1.\n\nd) Is not correct. The answer is being listed as a best practice for tool selection in section 1.6.1."
   },
   {
    "id": 1052,
    "section": "Test Tools",
    "lo": "TM-1.6.3",
    "k": "K4",
    "pts": 3,
    "q": "You work for an international company producing hardware and software for telecom networks. Hardware and software development are carried out in separate business units. You are the test manager of one product line of network router software.\n\nIn your product line, there is a long tradition of creating tightly integrated products using an incremental product lifecycle. The hardware business unit produces a new version every six months. Your software product line aims to have a new version of the software ready for each new hardware version. The software is developed in two-month increments. The business unit schedules are synchronized during design.\n\nYour team consists of 15 testers, who have been in the company for at least two years, but mostly a lot longer. New tests are developed by the most experienced test analysts. Variations of tests and the regression test sets are run by the rest of the team.\n\nThe company’s management requires monthly progress reports listing the number of severe defects found, as well as the status of test execution. There have also been efforts to measure the efficiency of personnel in all business units. There have been problems keeping up with the hardware development schedule.\n\nYou have heard that another similar software product line within your company is using an opensource tool for their test automation. They use it to automate roughly 50% of the tests and execute the remaining tests manually through the user interface of the software.\n\nYou are requested to investigate if it would be possible to use this tool for your product line as well.\n\nWhat should be your key concern?\n\nSelect one option.",
    "opts": [
     "How good is the support for the open-source tool?",
     "How is the usability of the new tool?",
     "Is the applied test process mature enough for test automation using this tool?",
     "Can all artifacts created by the tool be easily maintained?"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. This is a valid concern, as open-source tools may not have the same level of documentation, training, and technical support as commercial tools. However, this is not the key concern, as you can look for online communities, forums, and tutorials that can help you with the tool. Moreover, the fact that another software product line within your company is using the tool suggests that there is some internal knowledge and experience that you can leverage.\n\nb) Is not correct. This is also a valid concern, as usability can affect the ease of learning, using, and maintaining the tool. However, this is not the key concern, as usability is subjective and depends on the preferences and skills of the users. You can evaluate the usability of the tool by trying it out yourself or asking for feedback from the other software product line that is using it.\n\nc) Is correct. As written in the syllabus, text automation requires a certain level of test process maturity to be effective and efficient. Therefore, you need to assess whether your test process is mature enough to adopt to the next level of test automation using the tool to mitigate residual risks.\n\nd) Is not correct. This is another valid concern, as test automation involves creating and managing various artifacts, such as test scripts, test data, test results, and test reports. However, this is not the key concern, as the maintainability of the artifacts depends on the quality and design of the tool, as well as the best practices and standards followed by the users. You can evaluate the maintainability of the artifacts by reviewing the existing ones created by the other software product line that is using the tool."
   },
   {
    "id": 1053,
    "section": "Test Tools",
    "lo": "TM-1.6.3",
    "k": "K4",
    "pts": 3,
    "q": "You are working on a software development project that is using an Agile development methodology.\n\nYou are considering introducing a test automation tool to improve the quality and efficiency of testing. You have identified three potential tools: Tool A, Tool B, and Tool C. Each tool has different features, costs, and benefits. The annual recurring costs for all three tools are equal to 20% of the acquisition costs. Before the implementation of the tool the annual manual testing effort was $ 60.000. You have performed a cost-benefit analysis and calculated the ROI for each tool based on the following information:\n\n- Tool A costs $10,000 to purchase and $2,000 per year to maintain. It has a high level of usability and maintainability, but it only supports functional testing. It can reduce the manual testing effort by 20% and the test cycle time by 10%. It can also increase the test coverage by 15%.\n\n- Tool B costs $15,000 to purchase and $3,000 per year to maintain. It has a moderate level of usability and maintainability, but it supports both functional and performance testing. It can reduce the manual testing effort by 30% and the test cycle time by 20%. It can also increase the test coverage by 25%.\n\n- Tool C costs $20,000 to purchase and $4,000 per year to maintain. It has a low level of usability and maintainability, but it supports functional, performance, and security testing. It can reduce the manual testing effort by 40% and the test cycle time by 30%. It can also increase the test coverage by 35%.\n\nAssuming that the ROI can be calculated for the given situation, which tool would you choose and why?\n\nSelect ONE option.",
    "opts": [
     "Tool A, because it has the lowest initial costs",
     "Tool B, because it has the best balance between costs and benefits",
     "Tool C, because it has the highest reduction in effort and time and the highest increase in coverage",
     "None of the tools, because they do not provide more benefits."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. Tool A is not the best option, because it has the lowest benefit of all three tools. Although it has the lowest initial cost, it also has the lowest reduction in effort (annually 12,000-2,000=10,000 $, after 1 year a ROI of 100%) and time and the lowest increase in coverage. Tool A only supports functional testing, which is not sufficient for testing an agile software development project.\n\nb) Is not correct. Tool B is not the best option. It has higher initial cost as tool A. Although there has been an average reduction in effort (annually 18,000-3,000=15,000 $, so even after 1 year a ROI of 100%) and time as well as an average increase in overlap and supports both functional and performance testing. However, Tool B does not support security testing, which is also important for testing an agile software development project. Besides that, other offers are still superior.\n\nc) Is correct. Tool C is the best option among the three of them, because it has the highest reduction in effort (annually 24,000-4,000=20,000 $, so even after 1 year a ROI of 100%) and time and the highest improvement in coverage, which are important factors for improving the quality and efficiency increase of testing. Tool C also supports functional, performance, and security testing, which are essential for testing an agile software development project. This means that tool C offers the greatest benefit in relation to its cost and therefore the greatest value for the project.\n\nd) Is not correct. None of the tools is not the best option, because all of the tools provide a positive ROI of 100% after 1 year and provide a reduction in manual testing effort making the investment worthwhile."
   },
   {
    "id": 1054,
    "section": "Test Tools",
    "lo": "TM-1.6.4",
    "k": "K2",
    "pts": 1,
    "q": "For your current project, the available custom-built tool does not meet the requirements of your test automation effort. Within your company, there is an open-source test automation tool successfully being used for identical requirements.\n\nIf you choose the same open-source tool, which of the following activities should happen as a first step when retiring the current custom-built tool in order to show the value of the new tool as quickly as possible?\n\nSelect ONE option.",
    "opts": [
     "The custom-built tool must be maintained and converted to the new environment.",
     "The regression test scripts of the custom-built tool must be converted to the new tool.",
     "The backup and restore functionalities of the custom-built tool must be maintained.",
     "All test scripts of the custom-built tool must be converted to the new tool."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. This activity is not necessary because the old tool will be retired.\n\nb) Is correct. This answer concerns retirement, as there are probably lots of existing scripts, and regression test scripts are the ones used most often. This is because:\n• Regression test scripts are the ones that are used most often to verify the functionality and performance of the software after changes or updates. • Converting the regression test scripts to the new tool will allow you to show the value of the new tool with a pilot phase and proof of concept as quickly as possible, as you can compare the results and efficiency of the new tool with the old one.\nc) Is not correct. This activity is not necessary because the old tool will be retired.\n\nd) Is not correct. Your goal is to demonstrate the value as soon as possible. Even if you would prefer it, it is not realistic to convert all the scripts in one go. Probably you wouldn´t need all the existing regression test scripts, with the old tool over time."
   },
   {
    "id": 1023,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "What is a project risk?",
    "opts": [
     "A risk directly related to the test object",
     "The possibility of a negative or undesirable",
     "The identification, analysis, prioritization, and control of risk",
     "A risk related to management and control of the project"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. A risk related to management and control of the project"
   },
   {
    "id": 1024,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements is true?",
    "opts": [
     "Failure mode and effect analysis is always quantitative risk analysis.",
     "Failure mode and effect analysis can identify propagated errors easily.",
     "Failure mode and effect analysis is the preferred form of quality risk analysis on schedule-driven projects.",
     "Failure mode and effect analysis can focus testing efforts but the documentation effort tends to be very large."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. Failure mode and effect analysis can focus testing efforts but the documentation effort tends to be very large."
   },
   {
    "id": 1025,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Scenario: You work for a company that produces Ground X-ray machines and have just been assigned to work as the Test Manager on a newly-started project developing PC-based software to interpret the output from such machines using complex mathematical formulae. The software will be developed to work with the output from all Ground X-ray machines (including those from other manufacturers), which output the X-ray data to an agreed international standard (note that this standard is currently in the process of being updated). The unique setting point of the new software will be that it provides users with a graphical user interface; while current similar software packages (both from your company and others) do not have this feature.\nIt has been decided that the V life cycle model shall be used, using the following development phases.\n# Analyze and Specify Software Requirements\n# Specify Software Design\n# Detailed Component Design\n# Coding\n\nWhich ONE of the following do you believe is the greatest risk to this software?",
    "opts": [
     "The software will not be compatible with other manufacturer's machines",
     "The complex mathematical formulae will not be implemented correctly",
     "The software will not be compatible with the new international standard",
     "The usability of the graphical user interface is poor"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "The major new functionality provided in the new system is the GUI, and it appears the company hasn't developed one before, hence the greatest risk is associated with this area. Compatibility with other manufacturer's machines is not really relevant as the requirement is to be compatible with the 'standard' data. Compatibility with the ‘standard' data is not especially high risk (given what we have been told) as it is relatively easy to test this as it wall be very well specified (in the standard). The complexity of the mathematical formulae is not high risk as the company has experience in this area, having implemented similar non-GUI systems before."
   },
   {
    "id": 1026,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Scenario: The following figures for the testing on a project (with three main functions) show the number of risks at different levels of risk exposure identified and analyzed and the number subsequently mitigated bar the testing.\nLook \"List&Data\" table\n\nWhich ONE of the following statements most closely reflects the above figures?\n\n[[img:4656993_ZI2YR9Y6.png]]",
    "opts": [
     "Risk-based testing was not used on the project",
     "Risk based testing was used to target the highest risk functions",
     "Risk-based testing was used to target the lowest risk functions",
     "Risk-based testing was used to target the highest level risks"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "The table with remaining risks is shown below. As can be seen the testing has taken out all the high level risks and most of the medium level risks hence the mitigation strategy was to target the highest level risks (irrespective of function)."
   },
   {
    "id": 1027,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Scenario: The following figures for the testing on a project (with three main functions) show the number of risks at different levels of risk exposure identified and analyzed and the number subsequently mitigated bar the testing.\n\nWhich ONE of the following statements most closely reflects the risk in the project before and after the mitigation by testing?\n\n[[img:4656993_ED59JFIL.png]]",
    "opts": [
     "Function C is now the lowest risk function",
     "Only two high level risks have not been mitigated",
     "Function B is now the highest risk function",
     "The most risks were mitigated in Function C"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "The table with remaining risks is shown below. Function A is now the lowest risk function, all high level risks have been mitigated, and 11 risks were mitigated in Function C compared with 13 in the other two functions. Hence that leaves Function B as the highest risk function with more medium and low level risks than the other two functions."
   },
   {
    "id": 1028,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following potential benefits and risks associated with writing a test plan while the requirements specification is being finalized:\n\n1. Arranging support from other project participants\n2. Identifying requirements that create test project risks\n3. Revising the test plan when requirements are finalized\n4. Canceling the project (and the test effort) if sponsors do not approve requirements\n5. Identifying requirements that create product (quality) risks\n\nWhich are potential benefits and which are risks?",
    "opts": [
     "Benefits: 2, 3, 5; Risks: 1 , 4",
     "Benefits: 2, 3; Risks: 1, 4, 5",
     "Benefits: 1, 2, 5; Risks: 3, 4",
     "Benefits: 1; Risks: 2, 3, 4, 5"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Benefits: 1, 2, 5; Risks: 3, 4"
   },
   {
    "id": 1029,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following table, which shows major risk categories, test results, and bugs.\n\nWhich of the following statements is true?\n\n[[img:4656993_STTGD57Z.png]]",
    "opts": [
     "Significant risks remain in the category of functionality",
     "Significant risks remain in the category of usability",
     "No risks remain in the category of maintainability",
     "No risks remain in the category of portability"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Significant risks remain in the category of functionality"
   },
   {
    "id": 1030,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume you are developing a product for mass-market sales. Suppose that a risk analysis identifies potential performance defects as a high-level risk. Which of the\n\nfollowing statements is true?",
    "opts": [
     "You should wait until system test execution to reduce the performance risks.",
     "You should assume that your customers would deal with performance risks.",
     "You should identify actions to take throughout the lifecycle to reduce the performance risks",
     "You should assume that the development manager would deal with performance risks."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. You should identify actions to take throughout the lifecycle to reduce the performance risks"
   },
   {
    "id": 1031,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume that you are the test manager for a large banking application development project. Earlier in the project, you identified 640 product risks which were deemed significant enough to deserve some amount of testing.\n\nDuring test execution, you attend a project management meeting where you are asked to report test status. The following is true of the identified risks:\n\n# Significant product risks identified during project planning: 640\n# Significant product risks identified during test execution: 84\n# Test coverage of significant risks: 100%\n# Risks for which all tests are run and passed: 637\n# Risks for which one or more tests fail: 70\n# Risks for which one or more tests remain to be run: 47\n\nFor some risks, one or more test has failed and one or more test remains to be run. After presenting these facts, you are asked for your opinion on the residual level of risk.\n\nWhich of the following is a reasonable response?",
    "opts": [
     "It is not possible to determine the residual level of risk until all tests have been run.",
     "Most risks are addressed, but some risks remain related to known bugs and untested risk areas.",
     "Since over 85% of risks have been tested without any bugs being found, over 85% of the risk has been removed.",
     "Many new risks have been identified during test execution, and that should not happen."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Most risks are addressed, but some risks remain related to known bugs and untested risk areas."
   },
   {
    "id": 1032,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following activities:\n\nI. Group brainstorming\nII. Bug taxonomy\nIII. Standard templates\nIV. One-on-one interviews\nV. Past bug analysis\nVI. Risk checklist\n\nWhich of the following are techniques for gathering the collective judgment and insight of the stakeholders in risk identification and analysis?",
    "opts": [
     "I and IV",
     "I and II",
     "II and V",
     "III and VI"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. I and IV"
   },
   {
    "id": 1033,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following is a product risk?",
    "opts": [
     "Use of new team members with no experience in the new operating system.",
     "Significant financial loss if the trading environment is negatively impacted by the upgrade.",
     "Some applications may not function properly after the upgrade.",
     "The upgrade project may not be completed on time."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Options A, B and D are not product risks.\n\nOptions A, B and D are not product risks."
   },
   {
    "id": 1034,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following is a product risk?",
    "opts": [
     "The development team may be unfamiliar with the design of the new graphics engine.",
     "The new version of the game may not sell as well as the previous version.",
     "The new graphics engine may not integrate well with the game.",
     "The new version is being produced to a tight deadline."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. The new graphics engine may not integrate well with the game."
   },
   {
    "id": 1035,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "You are planning the testing for an integrated system that will use three off-the-shelf components to manage a bank's accounts-receivable system. You are conducting an informal quality risk analysis session with project and system stakeholders to determine what test conditions should be tested and how much each test condition should be tested. Which of the following is a quality risk item that you might identify in this quality risk analysis session?",
    "opts": [
     "Failure of a component vendor to conduct adequate component testing",
     "Calculation of excessive late-payment penalties for invoices",
     "On-time payment of all invoices for international vendors",
     "Calculation of risk priority using likelihood and impact"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Calculation of excessive late-payment penalties for invoices"
   },
   {
    "id": 1036,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume you are a test manager in charge of integration testing, system testing, and acceptance testing for a bank. You are working on a project to upgrade an existing automated teller machine system to allow customers to obtain cash advances from supported credit cards. The system should allow cash advances from $20 to $500, inclusively, for all supported credit cards. The supported credit cards are American Express, Visa, Japan Credit Bank, Eurocard, and MasterCard.\n\nWhich of the following statements best associates a key stakeholder with the kind of input that stakeholder can provide during a quality risk analysis?",
    "opts": [
     "A tester can provide input on the likelihood of a risk item.",
     "A developer can provide input on the impact of a risk item.",
     "A business analyst can provide input on the likelihood of a risk item.",
     "A help desk staffer can provide input on the impact of a risk item."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. A help desk staffer can provide input on the impact of a risk item."
   },
   {
    "id": 1037,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following is a situation in which you would expect an iterative quality risk analysis to result in the largest number of new or changed risk items and risk levels?",
    "opts": [
     "You perform a risk analysis on the final requirements specification and subsequently receive a draft design specification.",
     "A tester leaves after test design is complete, and you hire a new tester to replace her.",
     "The development manager hires two additional programmers after the quality risk analysis is complete.",
     "You perform a risk analysis on the final requirements specification and then that document is placed under formal configuration management."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. You perform a risk analysis on the final requirements specification and subsequently receive a draft design specification."
   },
   {
    "id": 1038,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume you are a test manager working on a project to create a programmable thermostat for home use to control central heating, ventilation, and air conditioning (HVAC) systems. In addition to the normal HVAC control functions, the thermostat also has the ability to download data to a browser-based application that runs on PCs for further analysis. During quality risk analysis, you identify compatibility problems between the browser-based application and the different PC configurations that can host that application as a quality risk item with a high level of likelihood. You plan to perform compatibility testing to address this risk.\n\nWhich of the following is a way in which you might monitor the effect of testing on the reduction of this risk during test execution?",
    "opts": [
     "Reduce the number of supported PC configurations.",
     "Assign more testers to cover compatibility than testers to cover functionality.",
     "Analyze the number of defects found that relate to this risk item.",
     "Plan to test the most common PC configurations."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Analyze the number of defects found that relate to this risk item."
   },
   {
    "id": 1039,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "You are the manager of a bank's quality assessment group, in charge of independent testing for banking applications. You used quality risk analysis to allocate effort and prioritize\n\nyour tests during test preparation. You are currently executing the system integration test. You have finished running each test case once. You are not certain how much time the project management team will allow for additional test execution because regulatory changes might require the system to be activated ahead of schedule.\n\nBased on the severity and priority of the bugs found by each test case, you have calculated weighted failure for each test case. You also know the risk priority number for each test case based on the quality risk item(s) the test case covers. Considering both the weighted failure and the risk priority number, you have reprioritized your test cases for the final days or weeks of testing.\n\nWhich of the following is a benefit this reprioritization will provide?",
    "opts": [
     "If testing is curtailed, you will have expended the minimum amount of effort possible.",
     "If testing is extended, you will have time to run all of your tests.",
     "If testing is curtailed, you will have run the most important tests.",
     "If testing is extended, you will have covered all of the requirements."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. If testing is curtailed, you will have run the most important tests."
   },
   {
    "id": 1040,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume you are a test manager working on a project to create a programmable thermostat for home use to control central heating, ventilation, and air conditioning (HVAC) systems. In addition to the normal HVAC control functions, the thermostat has the ability to download data to a browser-based application that runs on PCs for further analysis. During quality risk analysis, you identify compatibility problems between the browser-based application and the different PC configurations that can host that application as a quality risk item with a high level of likelihood. Select all of the following actions that should occur in the quality and test plans to best ensure that the project team will minimize this risk upon release?\n\nSelect THREE options",
    "opts": [
     "Carefully select the list of supported configurations.",
     "Review the list of supported configurations with project stakeholders.",
     "Support only a single browser based on technical attributes.",
     "Downgrade the likelihood of the risk based on available test resources.",
     "Test the supported PC configurations early in test execution."
    ],
    "ans": [
     0,
     1,
     4
    ],
    "multi": true,
    "exp": "Correct answer: A. Carefully select the list of supported configurations., B. Review the list of supported configurations with project stakeholders., E. Test the supported PC configurations early in test execution."
   },
   {
    "id": 1041,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "The project situation after 11 months is:\n\n– The first increment was released one week late but contained sufficient functionality to be declared fit for purpose’. However, there were 20 outstanding incidents deferred to increment two.\n\n– The amount of voluntary overtime worked PV the test team has reduced the second Increment slippage to just 3 weeks.\n\n– There is talk of reducing the scope of requirements. The purpose of this is to first deliver the application with support for manual testing and then to provide a delivery * weeks later to resolve any remaining points and provide support for automated testing (i.e. the link to the capture-replay tool).\n\n– Concerns have been expressed by a section of the user community, that in some places the usability is very poor.\n\nWhich of the following is a project risk mitigation step you might take as test manager?",
    "opts": [
     "Testing for performance problems",
     "Hiring a contractor after a test analyst leaves the company",
     "Arranging a back-up test environment in case the existing one fails during testing",
     "Performing a project retrospective meeting using the test results after each increment"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Arranging a back-up test environment in case the existing one fails during testing"
   },
   {
    "id": 1042,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "For the first increment of the new enterprise HR product, you have performed a product risk analysis using the FMEA method. Five risk items have been identified and the likelihood and impact have been scored using scoring tables. This has resulted in the following scores:\n\n[[img:4656993_MWMFU4QH.png]]\n\nWhat would be a test approach regarding the test design techniques to be applied that would fit an item with the highest risk?",
    "opts": [
     "Component testing: decision testing; System testing: exploratory testing",
     "Component testing: decision testing; System testing: decision table testing",
     "Component testing: statement testing; System testing: equivalence partitioning",
     "Component testing: statement testing; System testing: decision table partitioning"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Component testing: decision testing; System testing: decision table testing"
   },
   {
    "id": 1043,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements are examples of different techniques for analyzing the risks to product quality?",
    "opts": [
     "Risk identification, risk assessment, risk mitigation, and risk management.",
     "Expert interviews, independent assessments, use of risk templates, and project retrospectives.",
     "PRAM, PRiSMa, FMEA, and FTA.",
     "Personnel and training issues among the business analysts, designers, and programmers."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Incorrect: these are the four activities in risk-based testing.\nb) Incorrect: these are techniques for risk identification, which is\nonly part of the analysis process.\nc) Correct: as these are four of the eight different techniques\ngiven in the syllabus.\nd) Incorrect: this is one of the factors influencing the likelihood of\na risk item."
   },
   {
    "id": 1044,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Scenario 1:\nAssume that you are working for an ambitious start-up. They are creating a system that will provide customized loyalty and rewards programs for small- and medium-sized companies selling to customers on the Web. These companies enroll themselves on the system’s web store. This allows the companies to create customized buttons, to be placed on their websites, that let customers enroll in the companies’ loyalty and rewards program. Each subsequent purchase earns points, and both companies and their customers can manage the program; for example, to determine the number of points required to receive a free product or service.\n\nYour employer’s marketing staff are heavily promoting the system, offering aggressive discounts on the first year’s fees to sign up inaugural companies. The marketing materials state that the service will be highly reliable and extremely fast for companies and their customers.\n\nAt this time, the requirements are complete, and development of the software has just begun. The\ncurrent schedule will allow companies and their customers to start enrolling in three months.\nYour employer intends to use cloud computing resources to host this service, and to have no hardware resources other than ordinary office computers for its developers, testers, and other engineers and managers. Industry-standard web-based application software components will be used to build the system.\n\nWhich of the following are product quality risks for this system?\n\nSelect TWO options.",
    "opts": [
     "The start-up runs out of money before testing starts.",
     "Cloud computing resources are not available quickly enough to support project schedules.",
     "The loyalty points calculated are incorrect.",
     "Overly aggressive discounts result in a liquidity crisis for the company during the first year.",
     "The system has excessive downtime due to memory leaks."
    ],
    "ans": [
     2,
     4
    ],
    "multi": true,
    "exp": "a) Incorrect: is a project risk (and a very real one for any startup).\nb) Incorrect: is a project risk, not a quality risk, and it’s also of\nvanishingly small likelihood given the amazing range of\noptions available in the cloud computing retail market.\nc) Correct: calculating loyalty points is a function of the system\nand functional accuracy is a quality sub-characteristic.\nd) Incorrect: is definitely a risk, but it’s not related to the quality\nof the system, but rather due to the discounts being offered;\nspecifically, it’s an operational risk that can arise after\nrelease.\ne) Correct: we are promising high reliability and reliability is a\nquality characteristic."
   },
   {
    "id": 1045,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements is the LEAST appropriate description of how identified product quality risks should be mitigated and managed?\n\nSelect ONE option.",
    "opts": [
     "a) The choice of regulatory standard to be followed should be influenced by the perceived level of risk.",
     "b) Tests should be designed, implemented and executed in order to address perceived risks.",
     "c) The effort associated with developing and executing tests should be proportional to the level of perceived risk.",
     "d) The priority of the development and execution of tests should be based on the perceived level of risk."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Correct: we always want test effectiveness (e.g. ability to\ndetect defects) to be high no matter what level of risk is being\nmitigated.\nb) Incorrect: from syllabus.\nc) Incorrect: from syllabus.\nd) Incorrect: from syllabus."
   },
   {
    "id": 1046,
    "section": "Risk-based testing (1.3)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following is NOT a practical technique for test prioritization and effort allocation?\n\nSelect ONE option.",
    "opts": [
     "a) Ambiguity reviews identify and eliminate ambiguities in the requirements.",
     "b) Individual testers decide what to test based on their discovery of defects within the test basis.",
     "c) Test condition analysis involves a close reading of prioritized requirements to identify the test\nconditions to cover.",
     "d) Cause-effect graphing identifies a test set that achieves 100% functional coverage of the test basis."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Incorrect: from syllabus.\nb) Correct: we do not want to leave all prioritization and effort\nallocation to individual testers, and also discovery of defects\ncan only occur after testing (and so some prioritization and\neffort allocation) has already started.\nc) Incorrect: from syllabus.\nd) Incorrect: from syllabus."
   },
   {
    "id": 1083,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements best describes why specifying test conditions at a detailed level might be an advantage?",
    "opts": [
     "Developing detailed test conditions requires much less effort than developing test conditions with less detail",
     "Detailed test conditions are easier to maintain, especially in situations where the test basis changes significantly and frequently",
     "Level of detail of the test basis and level of testing are factors that can influence the level of detail at which to specify test conditions",
     "The test stakeholders are more likely to notice omissions and mistakes when reviewing test conditions"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. The test stakeholders are more likely to notice omissions and mistakes when reviewing test conditions"
   },
   {
    "id": 1084,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume that you are managing system testing of a V-model project. You have decided to adopt a risk-based test strategy and FMEA (Failure Mode and Effect Analysis) technique to identify and assess the product risks (in terms of failure modes). The first four columns of the following table are excerpted from the failure mode analysis table while the fifth column contains the test cases associated with the identified failure modes:\n\n[[img:4656993_Z4S3TI5E.png]]\n\nPriority, severity and detection have all been rated on the following scale: (1 - Very low, 2 - Low, 3 - Medium, 4 - High, 5 - Very High).\nThe following table shows the dependencies between the test cases:\n\n[[img:4656993_TIHVZO7M.png]]\n\nBased only on the given information, which of the following test execution schedules allows testing all the failure modes with a depth-first approach, while considering all the dependencies between the test cases?",
    "opts": [
     "TC-PRS-1, TC-SEC-2, TC-SEC-1, TC-AST-1, TC-AST-2, TC-PCI-1, TC-GAX-1",
     "TC-PRS-1, TC-SEC-1, TC-SEC-2, TC-AST-1, TC-AST-2, TC-GAX-1, TC-PCI-1",
     "TC-PRS-1, TC-SEC-2, TC-SEC-1, TC-AST-1, TC-AST-2, TC-GAX-1, TC-PCI-1",
     "TC-AST-1, TC-AST-2, TC-GAX-1, TC-PCI-1, TC-SEC-2, TC-SEC-1, TC-PRS-1"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. TC-PRS-1, TC-SEC-2, TC-SEC-1, TC-AST-1, TC-AST-2, TC-GAX-1, TC-PCI-1"
   },
   {
    "id": 1085,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume that you are managing system testing of a V-model project. You have decided to adopt a risk-based test strategy:\n- 5 product risks (PR1, PR2, PRS) have been identified and their risk levels have been assessed during the quality risk analysis\n- 10 test cases (TC1, TC2, ..., TC10) have been designed to cover all these product risks during test design\n\nThe following table shows the risk level and the test cases associated with the identified product risks (a higher risk level number means higher risk):\n\n[[img:4656993_W003JVIK.png]]\n\nAfter the first week of system test execution, 7 test cases have been executed in the following order: TC1, TC2, TC3, TC4, TC5, TC6 and TC7. Only TC6 failed because of a defect.\nBased only on the given information, which of the following statements is true in this scenario?",
    "opts": [
     "The execution of the test cases is not compatible with a risk-based test strategy because TC2 has been executed before TC4",
     "The execution of the test cases is compatible with a risk-based test strategy because it follows a breadth-first approach",
     "The initial risk level has been reduced by 60 percent after the first week of test execution",
     "The residual risk level in the software product after the first week of test execution is associated only with PR2, PR4 and PR5"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. The residual risk level in the software product after the first week of test execution is associated only with PR2, PR4 and PR5"
   },
   {
    "id": 1088,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider a project aimed at developing a wiki-style collaboration application that provides interesting communication and information sharing capabilities. This project will follow an iterative lifecycle in which the most important functions and capabilities of the application will be provided in earlier iterations. Subsequent iterations most likely will introduce significant changes in the application leading to a significant amount of new, modified and deleted code. Development, integration, and testing activities will be performed in parallel throughout each iteration with significant overlap. An important goal of the project is to prevent unnecessary costs by finding usability problems with respect to recognized guidelines as soon as possible in the iterative design lifecycle of the user interface of the application.\n\nBased only on the given information, which two of the following activities would you expect to be the most important in this scenario?",
    "opts": [
     "Performing a product risk analysis using FMEA (Failure Mode and Effect Analysis) technique",
     "Conducting usability reviews to evaluate the compliance of the user interface with well-established usability principles early in the lifecycle",
     "Conducting exit phase reviews for design and coding in order to get a high effectiveness in terms of phase containment for those phases",
     "Developing automated tests to manage the regression risk as part of a well-defined and solid test automation strategy",
     "Conducting a usability survey with the involvement of a selected set of real users of the application after its implementation"
    ],
    "ans": [
     0,
     1
    ],
    "multi": true,
    "exp": "Correct answer: A. Performing a product risk analysis using FMEA (Failure Mode and Effect Analysis) technique, B. Conducting usability reviews to evaluate the compliance of the user interface with well-established usability principles early in the lifecycle"
   },
   {
    "id": 1089,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about testing in different software development lifecycles would you expect most likely to be true?",
    "opts": [
     "In sequential lifecycle projects, test execution for a test level usually continues after test execution for the subsequent test level has started",
     "An Agile project prescribes that the implementation of the entire test environment must be complete before starting the first iteration",
     "In Agile projects, the testing tasks are scheduled during release planning, while development tasks are scheduled during iteration planning",
     "In spiral lifecycle projects, testing tends to be more explorative in the initial stages and more formal in subsequent stages"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. In spiral lifecycle projects, testing tends to be more explorative in the initial stages and more formal in subsequent stages"
   },
   {
    "id": 1090,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about managing non-functional testing and experience-based testing are most likely true?",
    "opts": [
     "The Test Managers should consider reproducibility and coverage issues when managing exploratory testing",
     "The Test Managers should collaborate with the technical test analysts on their teams when planning the execution of usability tests",
     "The Test Managers should plan the execution of non-functional testing after the completion of all the functional testing",
     "The Test Managers should avoid distributing exploratory testing work across multiple testers simultaneously"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. The Test Managers should consider reproducibility and coverage issues when managing exploratory testing"
   },
   {
    "id": 1091,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider a risk-based testing approach and the unsuccessful execution (i.e. failing) of a test aimed at covering a specific product risk.\nWhich of the following statements best describes why the failed risk-based test reduces the overall risk level?",
    "opts": [
     "The wrong behavior identified by the risk-based test would have not been found by subsequent exploratory testing sessions",
     "The wrong behavior identified by the risk-based test impedes the execution of the subsequent risk-based tests",
     "The wrong behavior identified by the risk-based test exposes a defect that can now be properly addressed",
     "The wrong behavior identified by the risk-based test could have been prevented with the adoption of reviews"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. The wrong behavior identified by the risk-based test exposes a defect that can now be properly addressed"
   },
   {
    "id": 1092,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume that you are adopting FMEA (Failure Mode and Effect Analysis) technique for performing a quality risk analysis on a project following a V-model. The failure modes have already been identified and you are ranking the following effects of the failure modes depending on severity:\n\nI. The impacted software product/component remains operable but at a reduced level of performance (causing customer dissatisfaction)\n\nIl. The impacted software product/component remains operable but may possess some cosmetic defects noticeable by discriminating customers\n\nlll. The impacted software product/component becomes inoperable with loss of primary function\n\nIV. The impacted software product/component remains operable but may cause slight inconvenience to related operations\n\nWhich of the following answers would you expect to contain the list of the above specified effects in descending severity order (i.e., being the first element of the list the most severe)?",
    "opts": [
     "lll,ll,l,lV",
     "lll, l, ll,lV",
     "lll,l,lV,ll",
     "l,lll,ll,lV"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. lll, l, ll,lV"
   },
   {
    "id": 1093,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume you are performing a risk assessment using the \"Cost of Exposure\" technique for a project aimed at developing a new software application. The following is an excerpt from the quality risk analysis document of this application:\n\n[[img:4656993_KBDC7AYH.png]]\n\nwhere:\n\n- L is expressed as a percentage and it represents the likelihood of a failure related to a product risk item\n\n- ML is the impact and it represents the monetary loss associated with a failure related to a product risk item. It is expressed in Euros\n\n- RE is the Risk Exposure and it is the product L*ML. It is expressed in Euros\n\nWhich of the following statements is true in this scenario?",
    "opts": [
     "RI2 should be tested only if the cost of testing for failures associated with RI2 is lower than 5000 Euros",
     "RI4 should be definitely tested regardless of the cost of testing for failures associated with RI4",
     "RI1 should be tested only if the cost of testing for failures associated with RI1 is higher than 1250 Euros",
     "RI1 and RI3 are the product risks that should be tested, while RI2 and RI4 are the product risks that should not be tested"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. RI2 should be tested only if the cost of testing for failures associated with RI2 is lower than 5000 Euros"
   },
   {
    "id": 1094,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Your organization a few months ago decided to manage one of its applications from the cloud by adopting a SaaS (Software as a Service) delivery model: this application will run on a cloud infrastructure and will be hosted by a supplier that will make the application accessible over the Internet with different types of devices.\nAs a Test Manager you are currently involved in the quality risk analysis process for the project aimed at taking such service into production.\nWhich of the following risks would you expect most likely to be identified primarily as security-related risk during risk identification?",
    "opts": [
     "The documentation provided by the supplier about the service is not updated after changes to the service occur",
     "Limited bandwidth on the supplier side makes uploads and downloads slower than required when working with the application",
     "Data of the application are accessible without restrictions to the administrators on the supplier's side",
     "The service does not meet all the requirements of the business processes supported by the application"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Data of the application are accessible without restrictions to the administrators on the supplier's side"
   },
   {
    "id": 1095,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following measures for mitigating product risks would you expect least likely to be compatible with risk-based testing?",
    "opts": [
     "Assigning more experienced testers to design and execute the tests associated with those areas in the software with the highest risk levels",
     "Performing reviews and static analysis more heavily for those areas in the software with the highest risk levels",
     "Adopting more superficial test design techniques for those areas in the software with the highest risk levels",
     "Performing more thorough confirmation and regression testing for those areas in the software with the highest risk levels"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Adopting more superficial test design techniques for those areas in the software with the highest risk levels"
   },
   {
    "id": 1096,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about the management of product risks in a risk-based testing approach is true?",
    "opts": [
     "Performing exit-phase reviews in sequential lifecycle models cannot reduce the number of risk-based tests needed to mitigate the product risks",
     "Managing product risks is a complex activity that in mature organizations should be limited to test teams and periodic project review meetings",
     "Sequencing of tests in which, the earlier a risk-based test is run for the higher risk levels, leads to the fastest possible reduction in the overall risk level of quality risk",
     "Equivalence partitioning is usually the most recommended test design technique for mitigating product risks with the highest risk levels"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Sequencing of tests in which, the earlier a risk-based test is run for the higher risk levels, leads to the fastest possible reduction in the overall risk level of quality risk"
   },
   {
    "id": 1097,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Your company uses a document referred to as test handbook to describe its test policy and test strategy. The test handbook has been developed because your company works on similar software projects and it specifies that the mission of testing is to contribute to the software product quality by finding defects as early as possible in the development process, and to test software following a structured risk-based test process. This document also specifies that all the four levels of testing are formal levels: component testing and integration testing are performed by an independent test team, system testing is performed by another separated independent test team, and acceptance testing is performed by the customer against the contract's acceptance criteria. As a Test Manager you are currently working on a new project in which the only system testing is a formal level: component and integration testing are performed by the development team, while acceptance testing is performed by the customer with a beta testing program.\n\nWhich of the following statements would you expect to best describe how to manage the test plan documentation with respect to the new project?",
    "opts": [
     "Producing four level test plans and a master level test plan without documenting the variation in terms of formality of the testing levels from the test handbook",
     "Producing a system test plan without documenting the variation in terms of formality of the testing levels from the test handbook",
     "Producing four level test plans and a master test plan that documents the variation in terms of formality of the testing levels from the test handbook",
     "Producing a system test plan that documents the variation in terms of formality of the testing levels from the test handbook"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. Producing a system test plan that documents the variation in terms of formality of the testing levels from the test handbook"
   },
   {
    "id": 1098,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider an Agile project aimed at developing a new software application. The Agile teams working on the project adopt a Cl (Continuous Integration) process implemented through a Cl system that allows automating the build and running automated tests. The Cl process provides that when a developer checks in code, the Cl system checks out all the code and compiles it to generate the new build, runs the unit tests and then installs the build into the test environment making it available for testing. You have identified the following project risk: Agile teams could waste a lot of time in testing unstable builds after their installation into the test environment.\nBased only on the given information, which of the following activities (assuming it is possible to perform all of them) would be the most effective at mitigating this risk?",
    "opts": [
     "Post, on the project wiki, the results of the tests performed by Agile teams on the new build after the installation into the test environment",
     "Assume that the cost associated with the time wasted when testing unstable builds will be low and do not implement any actions",
     "Make sure that the members of the Agile teams will use techniques aimed at testing unstable software when testing the new build",
     "Develop a set of automated tests to validate the stability of each new build and run them after the installation of the build into the test environment"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. Develop a set of automated tests to validate the stability of each new build and run them after the installation of the build into the test environment"
   },
   {
    "id": 1099,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about a regression-averse test strategy is not true?",
    "opts": [
     "A regression-averse test strategy is important in iterative lifecycles because the regression risk tends to be higher than in sequential cycles",
     "A risk associated with a regression-averse test strategy is that the test team could poorly test new features",
     "A regression-averse test strategy should focus on test repetition and test selection for minimizing the risk of breaking something that works in the software",
     "A regression-averse test strategy tends to maximize flexibility and focus more on finding bugs rather than building confidence"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. A regression-averse test strategy tends to maximize flexibility and focus more on finding bugs rather than building confidence"
   },
   {
    "id": 1100,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "The following excerpt from a test strategy document describes the approach to reliability testing adopted by most projects within a software organization:\n\n\"The execution of the same set of functional test cases (test run) is repeated on successive versions of the software under test and the number of failures that occurs in each test run is measured to calculate the MTBF (Mean Time Between Failures) for that test run. Then this MTBF is compared to the levels of acceptable reliability which\nhave been defined in terms of expected MTBF (along with the rate at which the MTBF is expected to improve from test run to test run) before test execution. The set of functional test cases executed in each test run is defined based on identified operational profiles\".\n\nBased only on the given information, which of the following test strategies best refers to the above described excerpt?",
    "opts": [
     "Model-based test strategy",
     "Consultative test strategy",
     "Methodical test strategy",
     "Analytical test strategy"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Model-based test strategy"
   },
   {
    "id": 1101,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider two different organizations: the development department of an avionics company that develops software for safety-critical systems using sequential lifecycles, and the development department of a videogame company that adopts iterative and incremental lifecycles for developing games for both computers and video game consoles.\n\nBased only on the given information, which of the following statements about the adoption of the IEEE 29119-3 (previously 829-2008) would you expect most likely to be true?",
    "opts": [
     "The development department of the game company can adopt the IEEE 29119-3 (previously 829-2008) standard for managing the test documentation while the development department of the avionics company cannot",
     "The development department of the avionics company can adopt the IEEE 29119-3 (previously 829-2008) standard for managing the test documentation while the development department of the videogame company cannot",
     "Both the development departments can adopt the IEEE 29119-3 (previously 829-2008) standard for managing the test documentation without any tailoring effort since all of the documents are expected to be necessary in both cases",
     "Both the development departments can adopt the IEEE 29119-3 (previously 829-2008) standard for managing the test documentation and a tailoring effort is expected to be necessary especially in the case of the videogame company"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. Both the development departments can adopt the IEEE 29119-3 (previously 829-2008) standard for managing the test documentation and a tailoring effort is expected to be necessary especially in the case of the videogame company"
   },
   {
    "id": 1103,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "As a Test Manager you have decided to adopt a risk-based test strategy for the system testing of a V-model project: 100 test cases have been designed and implemented to cover the 5 identified product risks (PR1, PR2, ..., PR5).\n\nThe following table shows the progress of the residual risk in percentage over the ten weeks of system test execution for two different test executions X and Y both following a depth-first approach (the first column shows the residual test cases for the planned test execution assuming no blockages and constant test resources available):\n\n[[img:4656993_L9THZO6C.png]]\n\nBased only on the given information, which of the following statements would you expect least likely to be true?",
    "opts": [
     "At the halfway point of test execution X, the residual risk is 20% of the initial risk",
     "At the end of test execution Y, the decision on whether to release the system will depend on the release criteria",
     "At the end of test execution X, all the tests have been executed but a few defects could be still unresolved",
     "The test execution Y seems to differ significantly from the planned test execution"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. At the end of test execution X, all the tests have been executed but a few defects could be still unresolved"
   },
   {
    "id": 1104,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "As a Test Manager you have decided to adopt a risk-based test strategy for the system testing of a software system. During the quality risk analysis, 6 product risks (PR1, PR2, ..., PR6) have been identified and assessed. The test cases associated with the identified product risks have been designed, implemented and executed, and the following risk score table summarizes the situation in terms of residual risk at the end of system test execution (the higher the score, the higher the residual risk):\n\n[[img:4656993_D24Z664L.png]]\n\nBased only on the given information, which of the following statements is true?",
    "opts": [
     "The only product risk without associated residual risk is PR6",
     "The residual risk associated with PR5 is higher than that associated with PR4",
     "Most of the residual risk is associated with PR1",
     "The residual risk is distributed among the 50% of the product risks"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. The residual risk is distributed among the 50% of the product risks"
   },
   {
    "id": 1105,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements best describes the importance of improving the test process?",
    "opts": [
     "Improving the test process is important because the models for test process improvement specify in which order the improvements should be implemented",
     "Improving the test process is important because this can support an organization to achieve its business goals such as save money and improve efficiency and/or effectiveness",
     "Improving the test process is important because unlike software process improvement it is a one-time activity that does not require to be iterated",
     "Improving the test process is important because it must always be done separately and independently from improving other parts of the development process"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Improving the test process is important because this can support an organization to achieve its business goals such as save money and improve efficiency and/or effectiveness"
   },
   {
    "id": 1106,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following description:\n\n“As a Test Manager you are using the IDEAL model to define a test process improvement plan for your company. Your company is disappointed with the results of testing especially because of its poor effectiveness that is considered among the main causes of the excessive number of failures in production. For this reason your company decides to start a test process improvement using a hypothetical process model named IML (assume that IML implements a staged representation of test process maturity with five maturity levels, being 1 the lower maturity level and 5 the higher one)”\n\nWhich of the following is a possible activity that could be performed during the diagnosing phase of the IDEAL model and is compatible with the above description?",
    "opts": [
     "Identifying and prioritizing the needed test process improvements, and planning for the delivery of such processes.",
     "Performing a pilot project of the test process changes aimed at implementing the assessment recommendations before full-scale deployment",
     "Performing an initial assessment in which the practices of the process model are used as a checklist and evaluated to determine the maturity of the test processes",
     "Analyzing and verifying, after the deployment of the test process improvements, whether the expected benefits have been achieved"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Performing an initial assessment in which the practices of the process model are used as a checklist and evaluated to determine the maturity of the test processes"
   },
   {
    "id": 1107,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about the TMMi test process improvement model is true?",
    "opts": [
     "TMMi consists of five maturity levels and it addresses not only dynamic testing activities but also reviews and static analysis",
     "At the 'Measured' level of TMMi, the test processes defined at the 'Defined' level are integrated into the software development lifecycle",
     "At the ‘Managed ' level of TMIMi, testing is done without any process and is seen as a way to help developers debug their code",
     "TMNi is primarily a content reference model that identifies twelve critical testing processes"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. TMMi consists of five maturity levels and it addresses not only dynamic testing activities but also reviews and static analysis"
   },
   {
    "id": 1108,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about open source test tools is true?",
    "opts": [
     "Open source test tools may not have any support or (in some cases) an informal support by volunteer community members",
     "Open source test tools under the GNU GPL license can be copied, modified and distributed without having to grant access to the modified source code",
     "Open source test tools are often used in safety-critical projects for airborne systems because they are qualified as verification tools under the DO-178B standard",
     "Open source test tools are freely downloadable from the Internet and always require very limited time and effort to be learned, used and maintained"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Open source test tools under the GNU GPL license can be copied, modified and distributed without having to grant access to the modified source code"
   },
   {
    "id": 1109,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following is the most important reason for documenting a custom-built test tool?",
    "opts": [
     "Because this allows reducing long-term maintenance risks and issues",
     "Because the test team has the skills to implement the tool",
     "Because there are not available commercial test tools",
     "Because this tool can meet the test team's needs precisely"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Because this allows reducing long-term maintenance risks and issues"
   },
   {
    "id": 1110,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "As a Test Manager you are devising a plan for selecting a commercial performance testing tool that will be used for managing several projects. The tool shall allow producing the scripts to simulate patterns of usage of web applications, as well as mixing those scripts to generate the desired workloads. The load generation capacity is influenced by the processing power of the machines (load injectors) used to simulate the behavior of the virtual users. The maximum number of virtual users expected for the first project is still unknown and is expected to grow significantly for the next projects.\n\nWhich of the following costs would you expect most likely to include a non-recurring cost to take into account when selecting such tool?",
    "opts": [
     "Cost associated with the support fees of the tool",
     "Cost for the hardware and software required to use of the tool",
     "Cost required for expanding the tool use to new environments",
     "Cost associated with the per-user licensing fees of the tool"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Cost for the hardware and software required to use of the tool"
   },
   {
    "id": 1117,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "As a result of a software project, a software application was released into production a few months ago. This project followed a V-model lifecycle and a code inspection was the only review performed during the project. Consider the following values related to such code inspection:\n\n[[img:4656993_2Q6IYMQQ.png]]\n\nand the following four metrics M1, M2, M3 and M4:\n\n[[img:4656993_JW0I566I.png]]\n\nWhich of the following metrics would you expect to be the most suitable to be used during a retrospective of this project for evaluating the defect detection effectiveness of the code inspection?",
    "opts": [
     "М1",
     "М2",
     "М3",
     "М4"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. М2"
   }
  ]
 },
 {
  "id": "cm-s2",
  "name": "Section 2",
  "title": "Managing the Product",
  "questions": [
   {
    "id": 1055,
    "section": "Test Metrics",
    "lo": "TM-2.1.1",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager, you are required to report on different metrics during various test activities.\nWhich of the following mappings of metrics to test activities is most appropriate?\n\nMetrics:\n1. Product risk coverage\n2. Total number of resolved defects vs. total number of found defects\n3. Percentage of actual automated vs. planned automated test cases\n4. Ratio of actual vs. planned effort (hours) for test activities\n\nTest activities:\nA) Test planning\nB) Test monitoring and test control\nC) Test completion\nD) Test execution\n\nPlease match the test activities and corresponding metrics.\nSelect ONE option.",
    "opts": [
     "1B, 2B, 3C, 4A.",
     "1A, 2B, 3C, 4D.",
     "1B, 2B, 3C, 4B.",
     "1C, 2D, 3A, 4B."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "1. Product risk coverage is a test monitoring and test control metric as well as test completion.\n2. The number of resolved defects vs. total number of defects found is a test monitoring and test control metric.\n3. The percentage of actual automated vs. planned automated test cases is a test completion metric.\n4. The ratio of actual vs. planned effort (in hours) for testing activities is a metric for test monitoring and test control according to the syllabus.\n\nHence the correct answer is c) 1B, 2B, 3C, 4B."
   },
   {
    "id": 1056,
    "section": "Test Metrics",
    "lo": "TM-2.1.2",
    "k": "K2",
    "pts": 1,
    "q": "Your management board is new to test metrics and asks you to explain the primary goal of using test metrics to them. Which of the following statements would you use to explain the benefit of test metrics to your management?\n\nSelect ONE option.",
    "opts": [
     "Test metrics are indicators for test progress and assist to assess whether the test exit criteria or test objectives have been met.",
     "Test metrics are recommending corrective actions to achieve effective and efficient testing.",
     "Test metrics are used to collect data from completed test activities to consolidate lessons learned, testware and other relevant information.",
     "Test metrics are used to reprioritize tests when an identified risk becomes an issue."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Test metrics are used to measure test progress and to assess whether the test exit criteria or the test tasks associated with the exit criteria or test objectives have been met. This statement is true because test metrics can help to track the status and outcome of the testing activities, such as the number of test cases executed, the number of defects found, the defect density, the test coverage, the test effectiveness, and so on. These metrics can help to evaluate whether the testing process has achieved the desired level of quality and completeness, and whether the software product is ready for release or not.\n\nb) Is not correct. This statement describes the role of test control, not test metrics. Test control uses the information from test monitoring, which is based on test metrics, to provide guidance and corrective actions. But metrics by themselves do not provide recommendations for actions.\n\nc) Is not correct. This statement describes the role of test closure, not test metrics. Test closure collects data from completed test activities, which may include test metrics to consolidate lessons learned, testware, and other relevant information.\n\nd) Is not correct. This statement is false because it describes an example of a control directive, not a test metric. Test metrics may be used to support the decision of reprioritizing tests, but they are not the direct cause of it."
   },
   {
    "id": 1057,
    "section": "Test Metrics",
    "lo": "TM-2.1.3",
    "k": "K4",
    "pts": 3,
    "q": "You work for an international company that manufactures hardware and software for telecommunications networks. You are the test manager for a product line of network router software. The hardware development team delivers a new release every six months.\n\nThe software is developed in two-month increments synchronized with the hardware development. The last overall release was delayed because critical interface errors in the software were found and fixed too late. The development management asks you to avoid further delays for upcoming releases or at least communicate them early on.\n\nYou then plan to implement an improved, metrics-based reporting system based on prioritized user stories (P1, P2, P3) and a tiered product risk list (high, medium, low) for the test area.\n\nWhich of the metrics listed are MOST IMPORTANT for your reporting in terms of the requirements of the development management?\n\nSelect TWO options.",
    "opts": [
     "Defect metrics: Evaluation of defect priority and source of the defect to report which user stories are faulty and need to be tested more thoroughly.",
     "Test status/coverage metrics per user story, sorted by story priority (P1 to P3), to show which important user stories will be the focus in the coming cycles or are not yet sufficiently covered.",
     "Effort/capacity metrics to forecast whether the planned remaining effort and available velocity are sufficient to test P1/P2 stories and high product risks in a timely manner.",
     "Product risk metrics (retrospective): Evaluation of defects classified as high/critical at interfaces with high product risk in order to identify incorrectly defined interfaces.",
     "Product risk coverage metrics: passed vs. open test cases in relation to risk level (high, medium, low) to report which high-risk areas need to be prioritized in test management."
    ],
    "ans": [
     2,
     4
    ],
    "multi": true,
    "exp": "a) Is not correct. Defect priority/source metrics are reactive; they don’t forecast schedule risk or surface leading indicators for early delay communication.\n\nb) Is not correct. Story-level status/coverage shows progress and focus, but without capacity and risk-level coverage it cannot predict milestone slippage or expose high-risk gaps.\n\nc) Is correct. Effort/capacity metrics (remaining effort vs. available velocity) provide a forward-looking view of whether P1/P2 stories and high-risk items can be completed within the synchronized cycles, enabling early, credible delay communication and replanning.\n\nd) Is not correct. Retrospective product-risk defect analysis is backwardlooking; it supports root-cause improvement but is weak as a near-term delay predictor.\n\ne) Is correct. Product-risk coverage (passed vs. open by risk level) highlights under-tested high-risk areas—such as critical interfaces that previously caused late defects—so they can be prioritized early and communicated clearly to management."
   },
   {
    "id": 1058,
    "section": "Test Metrics",
    "lo": "TM-2.1.3",
    "k": "K4",
    "pts": 3,
    "q": "You are the test manager of a software project that uses a document-centric sequential development model and involves developing a desktop application for a banking system.\n\nThe project has a large and hierarchical team that works with multiple stakeholders.\n\nThe project has a low level of uncertainty and complexity due to the stable and well-defined requirements and technology. The project also has strict quality and security standards to comply with the legal regulations of the banking industry.\n\nWhat are the MOST suitable metrics that you would use to analyze the test results and create test reports that empower stakeholders to make decisions?\n\nSelect ONE option.",
    "opts": [
     "Metrics related to product risks, defects, test progress, coverage, and costs and test effort.",
     "Metrics related to defects, test progress, coverage, and code coverage.",
     "Metrics related to product risks, defects, test progress, coverage, and environment/configuration coverage.",
     "Metrics related to defects, test progress, coverage, and residual costs for untested components."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. As it covers all the categories of metrics that are relevant for the project context.\n• Metrics related to product risks are needed to assess the quality and reliability of the system and comply with the legal regulations.\n• Metrics related to defects are needed to measure the defect density, severity, removal efficiency, etc.\n• Metrics related to test progress are needed to monitor and control the test activities and resources.\n• Metrics related to coverage are needed to measure the extent to which the test basis and the system under test are exercised by the tests.\n• Metrics related to costs and test effort are needed to evaluate the cost-benefit relationship of testing and optimize the test budget.\n\nb) Is not correct. It does not include metrics related to product risks and costs and test effort, which are important for the project context. Moreover, it includes code coverage metrics, which are not suitable for reporting higher level test results in a document-centric sequential development model.\n\nc) Is not correct. It does not include metrics related to product risks and costs and test effort, which are important for the project context.\n\nd) Is not correct. It does not include metrics related to product risks and costs and test effort, which are important for the project context. Moreover, it includes residual costs for untested components metrics, which are not applicable for a document-centric sequential development model that aims to achieve high levels of coverage."
   },
   {
    "id": 1059,
    "section": "Test Estimation",
    "lo": "TM-2.2.2",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager you have to consider many factors for estimating test efforts. This estimation can be revised as the testing progresses. Which of the following factors is NOT relevant for test estimation during INITIAL TEST PLANNING?\n\nSelect ONE option.",
    "opts": [
     "The complexity and size of the software under test",
     "The availability and skills of the test team members.",
     "The quality and reliability of the test tools and environment.",
     "The number and severity of the defects found during testing."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. The complexity and size of the software under test affect the scope and depth of the testing activities and tasks, which in turn influence the test effort, time and cost.\n\nb) Is not correct. The availability and skills of the test team members determine the productivity and efficiency of the testing process, which in turn influence the test effort, time and cost.\n\nc) Is not correct. The quality and reliability of the test tools and environment affect the feasibility and accuracy of the testing activities and tasks, which in turn influence the test effort, time and cost.\n\nd) Is correct. The number and severity of the defects found during testing are the outcomes of the testing process, not the inputs. They do not directly affect the test estimation, although they may have an impact on the test execution and reporting."
   },
   {
    "id": 1071,
    "section": "Test Estimation",
    "lo": "TM-2.2.2",
    "k": "K2",
    "pts": 1,
    "q": "Q A10a\nTM-2.2.2\n\nAs a test manager you have to control time, effort and quality of your test project. Which of the following will most likely influence the duration, but NOT the effort of the testing activities?\n\nSelect ONE option.",
    "opts": [
     "Time to repair defects found during testing",
     "Maturity of the test process",
     "Required level of detail of test conditions",
     "Required quality of the system"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. This option will most likely influence the duration, but not the effort of the testing activities. The duration of testing depends on how long it takes to find and fix the defects, while the effort depends on how many resources are allocated to the testing process. If the time to repair defects is high, then the testing process will take longer, but it will not necessarily require more effort from the testers.\n\nb) Is not correct. This option will most likely influence both the duration and the effort of the testing activities. The maturity of the test process refers to how well-defined, standardized, and optimized the testing process is. A mature test process will usually result in shorter, more efficient testing. In contract, an immature testing process will likely lead to longer and more costly testing. Therefore, this option affects both the duration and the effort of testing.\n\nc) Is not correct. This option will most likely influence both the duration and the effort of the testing activities. The level of detail of test conditions refers to how specific and comprehensive the test cases are. A higher level of detail will require more time and effort to design, execute, and evaluate the test cases, while a lower level of detail will result in less time and effort for testing. Therefore, this option affects both the duration and the effort of testing.\n\nd) Is not correct. This option will most likely influence both the duration and the effort of the testing activities. The required quality of the system refers to how high or low the quality standards are for the system under test. A higher quality requirement will demand more rigorous and extensive testing, while a lower quality requirement will allow for more relaxed and limited testing. Therefore, this option affects both the duration and the effort of testing."
   },
   {
    "id": 1072,
    "section": "Test Estimation",
    "lo": "TM-2.2.2",
    "k": "K2",
    "pts": 1,
    "q": "Q A10b\nTM-2.2.2\n\nAs a test manager you have to consider many different factors to estimate the effort for your test project.\n\nWhich of the following should NOT be taken into consideration for test estimation in a test project?\n\nSelect ONE option.",
    "opts": [
     "The qualification of the development team members",
     "Human skills and experiences of the developers",
     "Estimated effort in other ongoing projects",
     "The determined hours from the test effort estimation"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. The qualification (skills, experiences and knowledge) of the development team members should be taken into consideration for test estimation.\n\nb) Is not correct. Human skills and experiences of the developers should be taken into consideration for test estimation.\n\nc) Is correct. Future projects cannot not be taken into consideration; only past, completed projects and the historical data from similar projects can be considered.\n\nd) Is not correct. The determined hours measured as a result from test effort estimation could directly derive one part of the costs."
   },
   {
    "id": 1060,
    "section": "Test Estimation",
    "lo": "TM-2.2.3",
    "k": "K4",
    "pts": 3,
    "q": "You are working on an Agile project which takes place in multiple locations, and you are responsible for the test effort at your location. The testing strategy is a blend of risk-based testing, process-compliant test strategy, and reactive testing. Developers are following known Agile best practices, including automated component testing and continuous integration.\n\nYour task is to estimate the system test effort required for a particular iteration by your test team.\n\nWhich TWO of the following statements best describe the appropriate test techniques or approaches you should use and how you should carry out the estimation in this situation?\n\nSelect TWO options.",
    "opts": [
     "Consider the average effort required per identified risk in past iterations.",
     "Allocate time-boxed test sessions for each identified test charter",
     "Estimate that most defects will be found during system test execution.",
     "Include effort to create detailed test documentation.",
     "Assume that system tests can reuse unit test data and environments."
    ],
    "ans": [
     0,
     1
    ],
    "multi": true,
    "exp": "a) Is correct. It is a way of applying risk-based testing, which is part of the testing strategy. By using historical data from past iterations, the test manager can estimate the effort needed to test the most critical and likely risks in the current iteration.\n\nb) Is correct. It is a way of applying reactive testing, which is part of the testing strategy. By using test charters, which are high level descriptions of test objectives, the test manager can allocate a fixed amount of time for each exploratory test session, which allows for flexibility and adaptability in testing.\n\nc) Is not correct. It contradicts the assumption that developers are following known Agile best practices, including automated unit testing and continuous integration. These practices should ensure that most defects are found and fixed at an early stage, reducing the defect density at system test level.\n\nd) Is not correct. This option is incorrect because it contradicts the Agile principle of working software over comprehensive documentation. In an Agile context, detailed test work product documentation is not necessary or desirable, as it adds overhead and reduces agility. Instead, the test manager should focus on creating lightweight and concise test documentation that supports communication and collaboration.\n\ne) Is not correct. It contradicts the principle of independence of testing. System tests should not rely on unit test data and environments, as they may not be representative or realistic enough for system level testing. Instead, the test management role should ensure that system tests have their own dedicated test data and environments that match the intended operational conditions."
   },
   {
    "id": 1061,
    "section": "Test Estimation",
    "lo": "TM-2.2.3",
    "k": "K4",
    "pts": 3,
    "q": "You are the test manager of a software project that follows the sequential model. Historical effort data based on requirements from similar projects, are available. The project requirements and the scope are fixed and well defined. However, the team setup for this project has not been finalized yet.\n\nYou need to estimate the test effort for the entire project based on the requirements specification document.\n\nWhich of the following techniques or approaches would be most suitable for your context?\n\nSelect ONE option.",
    "opts": [
     "Estimation based on ratios.",
     "Planning Poker",
     "Three-point estimation",
     "Wideband Delphi"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. Estimation based on ratios is a metrics-based technique that uses historical data from similar projects to derive standard ratios for test effort. This technique is suitable for waterfall model, where the project requirements and scope are fixed and well-defined. Moreover, this technique can provide a quick and simple estimate for the entire project based on percentages of the overall project effort or staffing levels. (see also syllabus text section 2.2.3)\n\nb) Is not correct. In Planning Poker, the test team members discuss and compare their estimates until they reach a consensus. Moreover, this technique may be too time consuming and impractical for estimating the test effort for the entire project.\n\nc) Is not correct. Three-point estimation is an expert-based technique, here you make the estimation.\n\nd) Is not correct. Wideband Delphi method is more suitable for projects where the test effort is difficult to quantify due to the information and where you are reliant on the experience and different perspectives of the experts. This means that Broadband Delphi cannot be implemented efficiently within the time frame if you can already use the synergies from the existing requirements and historical data. You have to do the estimation yourself."
   },
   {
    "id": 1062,
    "section": "Defect Management",
    "lo": "TM-2.3.1",
    "k": "K3",
    "pts": 2,
    "q": "As a tester you are typically required to create a defect report whenever you observe a defect during testing. However, there may be situations where you might not create a defect report. Which of the following is a reason why a defect report may NOT be created after a defect is detected by a test?\n\nSelect ONE option.",
    "opts": [
     "The failure is caused by a defect that was introduced in the same phase as the test",
     "The failure is caused by a defect that is not to be tracked within the defect workflow.",
     "The failure is caused by an invalid test that does not match the requirements specification.",
     "The failure is caused by an anomaly that is not observed by the tester."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. Because the phase in which a defect was introduced does not affect whether a defect report is created or not. A defect report should be created for any defect that causes a failure, regardless of when it was introduced.\n\nb) Is correct. This is the case in test-driven development, where component tests are used as a form of executable design specification. By the time the development of the component is complete, some or all of the tests will have failed. Therefore, the failure discovered by such a test is not necessarily caused by a defect and is typically not tracked by a defect report according to the defect workflow.\n\nc) Is not correct. Because an invalid test that does not match the requirements specification should be corrected or removed, but it does not prevent the creation of a defect report for the failure it causes. A defect report should be created for any failure that reveals a discrepancy between the actual results and the expected results of a test.\n\nd) Is not correct. A false-negative result occurs when the tester does not observe the anomaly that causes a failure. However, this does not mean that a defect report is not created. A defect report should be created for any anomaly that is observed, either by the tester or by other means (e.g., logs, reports, alerts)"
   },
   {
    "id": 1063,
    "section": "Defect Management",
    "lo": "TM-2.3.1",
    "k": "K3",
    "pts": 2,
    "q": "The diagram shows an incomplete defect workflow, where two states (states X and Y) have yet to be named appropriately.\n\n[[img:4656993_CC5BEQ4N.png]]\n\nWhich of the following would correctly complete the workflow?\n\nSelect ONE option.",
    "opts": [
     "a) STATE X – RETESTED STATE Y – RE-OPENED",
     "b) STATE X – REJECTED STATE Y – CLARIFICATION",
     "c) STATE X – DUPLICATE STATE Y – TERMINATED",
     "STATE X – FIXED STATE Y – REJECTED"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. RETESTED does not make sense after it was in RESOLVED state before. RE-OPENED is entered usually from RESOLVED if the confirmation test indicates that the defect is not fixed.\n\nb) Is correct. From the initial OPEN and the IN PROGRESS the defect report may be rejected (hence transition to REJECTED). If more information is needed from the reporter, the CLARIFICATION state may be used.\n\nc) Is not correct. While DUPLICATE state might fit the situation, the TERMINATED as state Y does not work as the workflow continues after this state back to previous state.\n\nd) Is not correct. REJECTED as state Y does not work the workflow continues after this state back to previous state."
   },
   {
    "id": 1064,
    "section": "Defect Management",
    "lo": "TM-2.3.2",
    "k": "K2",
    "pts": 1,
    "q": "Which of the following represents a complete sequence of states for a defect report that leads to a terminal state? Assume that IN PROGRESS means one or more states where developers or other project stakeholders are addressing the defect.\n\nSelect ONE option.",
    "opts": [
     "OPEN, IN PROGRESS, RESOLVED, CLOSED, DEFERRED.",
     "OPEN, IN PROGRESS, RETURNED, IN PROGRESS, RESOLVED.",
     "OPEN, IN PROGRESS, RESOLVED, CLOSED.",
     "IN PROGRESS, OPEN, RESOLVED, CLOSED."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. It makes no sense to defer a defect that’s already fixed and closed.\n\nb) Is not correct. RESOLVED is not a terminal state.\n\nc) Is correct. It corresponds to the most common path through the defect workflow, where a defect report is opened when it is detected, moved to in progress when it is assigned and fixed, resolved when it is verified and confirmed, and closed when it is accepted and archived.\n\nd) Is not correct. A defect report can’t be in the IN PROGRESS before it’s even reported."
   },
   {
    "id": 1065,
    "section": "Defect Management",
    "lo": "TM-2.3.3",
    "k": "K2",
    "pts": 1,
    "q": "You are a tester in an agile team working on a new product. During the third sprint, while performing exploratory tests, you experienced a failure in the login feature which was developed during the first sprint in cooperation with the team responsible for the Identity Provider (IDP).\n\nWhat is one reason why you would choose NOT to create a defect report in this case?\n\nSelect ONE option.",
    "opts": [
     "The developer will not have time to work on the fix until the following week.",
     "You need to clarify the failure with a developer of your team first.",
     "This failure will require cooperation with the IDP team.",
     "According to the Product Owner, this failure has low severity and should be fixed in the next iteration."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. Defect reports should be created for defects that cannot be resolved with the same iteration.\n\nb) Is correct. It is common practice in Agile teams to informally discuss defects with developers. Depending on the findings during this discussion, a defect report may be created afterward.\n\nc) Is not correct. When cooperation of more teams is needed the syllabus recommends creating a defect report.\n\nd) Is not correct. If the defect is not going to be fixed within the current iteration, it should be stored in the product backlog in the form of a defect report."
   },
   {
    "id": 1066,
    "section": "Defect Management",
    "lo": "TM-2.3.4",
    "k": "K2",
    "pts": 1,
    "q": "Nowadays multiple software development methodologies are used. Different methodologies in the SDLC call for an adapted test approach.\n\nYou are a test manager in a software development project which operates in a hybrid environment. Which of the following is MOST relevant regarding defect management in this context?\n\nSelect ONE option.",
    "opts": [
     "All teams use the same defect management tool, whatever their methodology is.",
     "Frequency of the defect management committee meetings should be determined by the largest team",
     "Agile teams should schedule their defect fixing priorities to align with the overall project plan.",
     "All team members agree on the prioritization of the defects."
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "a) Is not correct. While it is beneficial that all teams use the same tool for defect management, it is not as relevant as the correct option c. (cf. Syllabus section 2.3.4, 1^st bullet point)\n\nb) Is not correct. Frequency of the defect management committee meetings should not be dictated by the size of the team (Syllabus 2.3.2 Cross-functional defect management says nothing about this. Syllabus 2.3.4, 2nd bullet point, “Defect management meetings should be more frequent in agile software development than in sequential development models” means that each team can have its own rhythm”).\n\nc) Is correct. According to the syllabus (Section 2.3.4, 3rd bullet, “All deliverables, including defects, should be aligned with this project plan.”), the plan for new development and defect resolution must be aligned between teams and made transparent. By aligning their defect resolution priorities with the overall project plan, agile teams can coordinate their testing activities with other teams and stakeholders and avoid conflicts or delays in the delivery of the software product.\n\nd) Is not correct. According to the Syllabus text (Section 2.3.4), sometimes it is beneficial for a smaller group of defect management stakeholders to have the final word about prioritization."
   },
   {
    "id": 1067,
    "section": "Defect Management",
    "lo": "TM-2.3.5",
    "k": "K3",
    "pts": 2,
    "q": "Defect ID: [Insert Defect ID here]\n\nStatus: 24.06.2024\n\nEdited by [Max Mustermann]\nComponent: [Insert the specific component here]\nSubsystem: [Insert the specific subsystem here]\n\nWhich of the following data items is NOT mandatory for managing defect reports in most environments?\n\nSelect ONE option.",
    "opts": [
     "A defect title with a short summary of the anomaly",
     "The subsystem or component in which the defect lies",
     "Severity of the impact on the system under test and/or the product stakeholders",
     "Priority to fix the anomaly"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "According to the syllabus text (Section 2.3.5), the data items that are mandatory for managing defect reports in most environments are:\n- A defect title with a short summary of the anomaly\n- A detailed description of the anomaly often including steps to reproduce the failure\n- Severity of the impact on the system under test and/or the product stakeholders\n- Priority to fix the anomaly\n\na) Is not correct. This is a mandatory data item for managing defect reports.\n\nb) Is correct. Option b is not mandatory. Option b is an example of a data item that may be collected depending on context to help defect resolution, but it is not required for managing the defect report.\n\nc) Is not correct. This is a mandatory data item for managing defect reports.\n\nd) Is not correct. This is a mandatory data item for managing defect reports."
   },
   {
    "id": 1068,
    "section": "Defect Management",
    "lo": "TM-2.3.5",
    "k": "K3",
    "pts": 2,
    "q": "You are the test manager on a project where system testing is being performed on software provided by a third party. You have received a complaint from the third party that the completeness of the defect data from your system testing is unacceptable.\n\nWhich of the following options could have been identified as missing from the defect reports sent to the third party?\n\nSelect TWO options.",
    "opts": [
     "The project activity occurring when the problem was detected.",
     "Steps to reproduce the failure, along with the actual and expected results.",
     "The priority to fix the problem.",
     "The technical type of the defect.",
     "The software lifecycle phase in which the defect was detected."
    ],
    "ans": [
     1,
     2
    ],
    "multi": true,
    "exp": "a) Is not correct. The third party already knows that these defect reports are coming from system testing.\n\nb) Is correct. These steps (and actual results) will help them understand the defect and the expected results will confirm that the testers understood what was expected.\n\nc) Is correct. The third party needs this information to aid their prioritization.\n\nd) Is not correct. Technical type of the defect will be determined by the person assigned by the third party to fix the defect.\n\ne) Is not correct. Phase of detection is already available (system test)."
   },
   {
    "id": 1069,
    "section": "Defect Management",
    "lo": "TM-2.3.5",
    "k": "K3",
    "pts": 1,
    "q": "Your organization has decided that it aims to improve its test and development process by reducing the number of defects introduced during development, based on already existing defect reports.\n\nWhich of the following defect report information will be MOST useful in fulfilling this objective?\n\nSelect ONE option.",
    "opts": [
     "The software lifecycle phases of detection, and removal of the defect.",
     "The defect’s root cause information.",
     "The number of defects per component.",
     "The efficiency of the elimination of defects."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. The detection and removal information are not useful for reducing defect introduction.\n\nb) Is correct. This will help to analyze when and why defects are currently introduced, and so we can target activities to prevent future defect introduction.\n\nc) Is not correct. This is used for defect clustering information to target components that need extra testing – but does not directly help prevent defects.\n\nd) Is not correct. This tells us how efficient we are at removing defects – it does not help with reducing the introduction of defects."
   },
   {
    "id": 1070,
    "section": "Defect Management",
    "lo": "TM-2.3.6",
    "k": "K2",
    "pts": 1,
    "q": "Q A9\nTM-2.3.6\n\nYou have to estimate the test effort in an Agile software development project. Which of the following statements is TRUE about test estimation in this context?\n\nSelect ONE option.",
    "opts": [
     "Test estimation is done separately from development estimation and is based on the test levels and activities.",
     "Test estimation is done as part of development estimation and is based on the user stories and acceptance criteria.",
     "Test estimation is not done at all in Agile projects and testing is performed on an ad-hoc basis.",
     "Test estimation is done by the customer or the product owner and is based on the business value and risk of the features."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. Test estimation in Agile projects is not done separately from development estimation, but rather as part of it. Test levels and activities are not the main drivers of test estimation in Agile projects, but rather the user stories and acceptance criteria.\n\nb) Is correct. Test estimation in Agile projects is done as part of development estimation and is based on the user stories and acceptance criteria. User stories are the main units of work in Agile projects and they define the features and functionalities that the customer wants. Acceptance criteria are the conditions that the user stories must meet to be considered done and acceptable. Test estimation in Agile projects is done by estimating the effort and time required to test the user stories and their acceptance criteria.\n\nc) Is not correct. Test estimation is not skipped in Agile projects and testing is not performed on an ad-hoc basis. Testing is an integral part of Agile projects and is done continuously throughout the development cycle. Test estimation is done to plan and allocate the testing resources and activities in an efficient and effective way.\n\nd) Is not correct. Test estimation is not done by the customer or the product owner, but rather by the development team. The customer or the product owner may provide the business value and risk of the features, but they are not responsible for estimating the testing effort and time. The development team, which includes the testers, is responsible for estimating the testing effort and time based on their skills, experience, and knowledge of the system."
   },
   {
    "id": 1086,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following information contained in a test tracking spreadsheet used for test execution: the planned execution date versus the actual execution date per test case. This information can be used by the Test Manager, without using any additional information, to perform one of the following activities, which one?",
    "opts": [
     "Determining when a test project starts to deviate from the test execution schedule",
     "Determining when a test project starts to deviate from the budget during test execution",
     "Determining when the percentage of test cases that have been unsuccessfully executed (failed) exceeds a given threshold",
     "Determining when the lag time from defect reporting to defect resolution exceeds a given threshold"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Determining when a test project starts to deviate from the test execution schedule"
   },
   {
    "id": 1087,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "As result of a software project, a software application was released into production six months ago. This project followed a V-model lifecycle with the following levels of testing: component, integration, system, alpha and beta testing.\n\nAssume you are currently planning a project retrospective for this project. The following table contains a breakdown of the number of defects found for the different phages (including an additional phase named ‘Production’ that refers to the first six months of real-life usage in production; the assumption is that six months is the period after release to find the residual defects on the software application in production):\n\n[[img:4656993_4KXPH17N.png]]\n\nDuring system testing a combined risk-based and reactive test strategy was followed: 39 defects were found with the risk-based tests and 1 defect (in a low-risk area of the software application) during the subsequent exploratory testing sessions. Consider also the following the number of times that the various defect reports were raised) during the system test phase: 38 defect reports were opened once, 1 was opened twice and 1 was opened three times (assume that the cost associated with a failed confirmation test is the same regardless of the defect report).Based only on the given information, which of the following would most likely be targeted as an area for improvement during the retrospective?",
    "opts": [
     "Defect resolution process during system testing",
     "Component and integration testing",
     "Risk-based testing during system testing",
     "Alpha and beta testing"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Defect resolution process during system testing"
   },
   {
    "id": 1102,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following metrics cannot be used to monitor test progress and completion activities?",
    "opts": [
     "Number of approved changes, implemented and tested for the release",
     "Actual test time carried out compared with test time planned",
     "Number of testers deployed against planned size of the test team",
     "Actual dates for testing milestones compared with those planned"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. Number of testers deployed against planned size of the test team"
   },
   {
    "id": 1112,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Based on the historical data of four past and similar projects, you have calculated the following average numbers for system testing:\n\n- for each system requirement, 5 system tests are executed\n\n- for each system test, 1 hour of test execution effort is spent\n\n- for each LOC (Lines Of Code), 5 defects are found\n\nYou want to use this information to create a test estimation for the system test execution of a new project. For this new project, system testing is based on 10 system requirements and 2000 LOC are delivered to system testing (4 developers worked for 2 weeks on this project to deliver these 2000 LOC).\n\nThe test team that will execute the system tests on the new project will consist of 5 team members working 8-hours per workday. Every member of the test team will spend only 50% of its time running the system tests.\n\nAssume that the number of system tests to be executed is proportional to the number of system requirements as in past projects and that each system test requires the same amount of test execution effort as in past projects.\n\nBased only on the given information, how long it will take to execute each system test once for the new project?",
    "opts": [
     "2.5 workdays",
     "10 workdays",
     "20 workdays",
     "5 workdays."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. 2.5 workdays"
   },
   {
    "id": 1113,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider a metric that tracks the number of times each defect report is opened. The count is set to one when the defect report is first opened and eventually incremented each time in case it is reopened because its associated confirmation test fails.\nWhich of the following represents the best classification for this metric?",
    "opts": [
     "Project metric",
     "Process metric",
     "Product metric",
     "People metric"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Process metric"
   },
   {
    "id": 1118,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following state transition diagram that describes the lifecycle of a defect report used within a software organization during system testing:\n\n[[img:4656993_ZKLRBD0R.png]]\n\nwhere only the initial state (\"New\") of the defect report is indicated while the remaining states have yet to be named. The lifecycle contains also a state called ‘More Info’ that is used when important information is missing to understand or reproduce the defect.\n\nBased only on the given information, which of the following assignments would you expect to best complete the defect management process?",
    "opts": [
     "U=Closed, V=Fixed, W=Validated, X=Accepted, Y=Retest Failed, Z=More Info",
     "U=Accepted, V=Closed, W=Validated, X=Fixed, Y=Retest Failed, Z=More Info",
     "U=Accepted, V=Fixed, W=Validated, X=Closed, Y=Retest Failed, Z=More Info",
     "U=Accepted, V=Fixed, W=Validated, X=Closed, Y=More Info, Z=Retest Failed"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. U=Accepted, V=Fixed, W=Validated, X=Closed, Y=Retest Failed, Z=More Info"
   },
   {
    "id": 1119,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Atester of your test team observes the following failure after the execution of a test: the value of a field F stored on the subsystem S2 is different from the correspondent value stored on the subsystem S1. The tester guesses that this failure is due to the fact that the XML file generated by S1 and used for propagating some data to $2 contains a wrong value for the field F. The tester includes this information when creating the defect report and the further analysis confirms the tester's guesses. Subsequently the defect report goes to the \"Correction\" state where a fix for the defect will be produced.\nWhich among the following lists of classification fields would you expect to be the most complete list containing only fields that should already be assigned when the defect report goes to the \"Correction\" state for the first time (i.e., without considering the fields specifically assigned in the \"Correction\" state and in subsequent states)?",
    "opts": [
     "The steps to reproduce the failure, the actual and expected results, the work product in which the defect was introduced, description of the defect resolution, the test environment in which the defect was observed",
     "The name of the tester who discovered the defect, the steps to reproduce the failure, the actual and expected results, the work product in which the defect was introduced, confirmation and regression test recommendations, the suspected cause of the defect, the lifecycle phase in which the defect was detected",
     "The name the tester who discovered the defect, the steps to reproduce the failure, the actual and expected results, the work product in which the defect was introduced, the suspected cause of the defect, the test environment in which the defect was observed",
     "The name the tester who discovered the defect, the steps to reproduce the failure, actual and expected results, the suspected cause of the defect, the test environment in which the defect was observed"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. The name the tester who discovered the defect, the steps to reproduce the failure, actual and expected results, the suspected cause of the defect, the test environment in which the defect was observed"
   },
   {
    "id": 1120,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements about the defect triage committee would you expect most likely to be true?",
    "opts": [
     "The defect triage committee is responsible for opening defect reports with all the information necessary for their analysis and management",
     "The defect triage committee should decide whether to fix or defer valid defects based on associated risks, costs and benefits",
     "The defect triage committee is aimed at limiting as much as possible the use of defect tracking tools during the defect management process",
     "The defect triage committee is a cross-functional team that consists of people who should have no interest in the software under development"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. The defect triage committee should decide whether to fix or defer valid defects based on associated risks, costs and benefits"
   },
   {
    "id": 1121,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider a V-model project with four formal levels of testing: component, integration, system and acceptance testing. The following information is available for this project: the number of defects found during system testing, acceptance testing, and in production after the release.\n\nThis information can be used in a project retrospective to perform which one of the following activities?",
    "opts": [
     "Evaluating the defect repair capability of the software development process during system testing",
     "Evaluating the effectiveness of system testing and acceptance testing in terms of defect detection",
     "Conducting a root cause analysis of the defects found in system testing and afterwards",
     "Conducting a defect clustering analysis of the defects found in system testing and afterwards"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Evaluating the effectiveness of system testing and acceptance testing in terms of defect detection"
   }
  ]
 },
 {
  "id": "cm-s3",
  "name": "Section 3",
  "title": "Managing the Team",
  "questions": [
   {
    "id": 1073,
    "section": "Test Team",
    "lo": "TM-3.1.1",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager you are looking for new team members. You have to write a job posting. In this posting you include the required competences of the new team members. Which of the following skills is an example of methodical competence for a test team member?\n\nSelect ONE option.",
    "opts": [
     "Ability to apply test techniques to design test cases.",
     "Ability to communicate test results to relevant stakeholders.",
     "Ability to manage test activities and resources.",
     "Ability to learn new technologies and tools."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. Ability to apply test techniques to design test cases is an example of professional competence, as it involves specific knowledge and skills to deal with specialist tasks.\n\nb) Is not correct. Ability to communicate test results to stakeholders is an example of social competence, as it involves knowledge, skills, and abilities in relation to communication and cooperation.\n\nc) Is not correct. The ability to manage test tasks and resources is an example of professional competence as it involves specific knowledge and skills to deal with specialized tasks such as project management.\n\nd) Is correct. Ability to learn new technologies and tools is an example of methodical competence, as it involves general knowledge, skills, and abilities that enable the independent completion of complex and new tasks. This shows that the test team member can adapt to changing and emerging situations and challenges, and can acquire new knowledge and skills independently."
   },
   {
    "id": 1074,
    "section": "Test Team",
    "lo": "TM-3.1.2",
    "k": "K4",
    "pts": 3,
    "q": "You are responsible for staffing a test team in a company that develops a brake system for a domestic motor vehicle manufacturer. While the development of the individual software components is carried out by several AGILE teams, the system development (consisting of software and hardware) is carried out according to the V-model in close cooperation with the Agile teams.\n\nThe brake system is classified as safety-critical. The tests must be state of the art in design and documentation.\n\nThe test analyst for the system tests leaves your company while the project is in the critical phase of the system test, and the position must be filled quickly. The main task of the test analyst was the test design of the integration test in cooperation with the AGILE teams and the requirement-based test design for the system tests.\n\nBased on the information above, what is the MINIMUM combination of skills and qualifications required for this position?\n\nSelect ONE option.",
    "opts": [
     "Black-box test techniques; communication skills; resilience; test documentation according to ISO 29119",
     "Black-box test techniques; programming skills; resilience; AGILE certification",
     "Communication skills; ability to delegate work; intercultural competence; test documentation according to ISO 29119",
     "Intercultural competence; communication skills; black-box test techniques; ability to delegate."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. All required skills (Black-box test techniques; communication skills; resilience; test documentation according to CTFL 4.0 Syllabus and ISO 29119) can be determined by the given project situation (see following explanation).\n\nb) Is not correct. Programming skills and AGILE certification knowledge are not needed for the tasks of a test analyst (see following explanation).\n\nc) Is not correct. Ability to delegate work and intercultural competence are not needed for the tasks of a test analyst (see following explanation).\n\nd) Is not correct. Intercultural competence and the ability to delegate are not needed for the tasks of a test analyst (see following explanation).\n\nExplanation\n• CORRECT, black-box test techniques are required because system tests are to be designed systematically and based on requirements. (section 3.1.2, 2nd paragraph, 4th bullet point)\n• FALSE, since the company is specific for domestic customers, it can be assumed that intercultural skills are not necessarily required. (section 3.1.2, 6th paragraph)\n• CORRECT, particularly in time-critical projects, a high degree of reliability and resilience is often required. (section 3.1.2, 7th paragraph)\n• CORRECT, collaboration with different teams requires communication skills for project success. (section 3.1.2, 6th paragraph)\n• FALSE, knowledge of the programming language (technical expertise) is needed for test script programming, (section 3.1.2, 2nd paragraph, 5th bullet point) but this is not a primary task of a test analyst.\n• FALSE ability to delegate work is necessary primarily as a test manager of a hierarchical test team (section 3.1.2, 7th paragraph). There is no evidence that the Test Analyst should be responsible for leading a team.\n• CORRECT, The SDLC requires that the tests must be documented according to the good practices (chapter 3.1.2, 4th paragraph, 3rd bullet point). Working to standards is a professional skill that helps.\n• FALSE, knowledge in AGILE (a professional skill) is an advantage, but an AGILE certification is not required or defined as entry criteria for the Test Analyst."
   },
   {
    "id": 1075,
    "section": "Test Team",
    "lo": "TM-3.1.2",
    "k": "K4",
    "pts": 3,
    "q": "You are in a test management role in a software project that uses an Agile software development lifecycle (SDLC) and involves developing a web application for an online gambling platform. The project has a small cross-functional team that works closely with the customer. The project has a high level of uncertainty and complexity due to the frequent changes in requirements and technology. The project also has strict quality and security standards to comply with the legal regulations of the gambling industry.\n\nBased on the given project context, what are the MOST important skills you would look for when selecting test team members for this project?\n\nSelect one option.",
    "opts": [
     "Business expertise in the gambling industry, technical expertise in web technologies and security vulnerabilities, technical expertise for automating test execution, communication and cooperation skills, self-management and discipline skills.",
     "Conceptual knowledge for developing a test strategy, project management skills for managing all test tasks, analytical skills in analyzing the test basis and the product risks, judgment skills for the selection of tests.",
     "Skills in test techniques and conceptual knowledge for designing the test environments, technical expertise for test script programming and setting up test environments, technical expertise for automating test execution, communication and cooperation skills.",
     "Business expertise in the gambling industry, technical expertise in programming languages and interface technology, knowledge about test levels, testing roles, and specific test techniques, conflict resolution skills."
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "a) Is correct. It matches the context: gambling-domain expertise for regulatory compliance, automation of test execution to keep pace with Agile cadence, web/security vulnerability expertise for a secure web app, plus communication/cooperation and self-management to operate effectively in a small cross-functional team under frequent change.\n\nb) Is not correct. These are largely traditional test-management/analysis skills; they omit the critical domain, web/security, and hands-on automation capabilities needed here.\n\nc) Is not correct. Strong on technical testing and automation, but it lacks gambling-domain expertise and explicit self-management; it also doesn’t highlight security vulnerabilities—key for this web platform.\n\nd) Is not correct. Although it includes gambling-domain expertise, the technical focus (programming/interfaces) is too generic and misses web/security needs; it also omits test-execution automation and broader Agile soft skills beyond conflict resolution."
   },
   {
    "id": 1076,
    "section": "Test Team",
    "lo": "TM-3.1.3",
    "k": "K2",
    "pts": 1,
    "q": "As a test manager, you are responsible for assessing the existing skills of team members in order to compare them with the required technical and methodological skills. Which of the following approaches is NOT suitable for assessing existing technical and methodological skills?\n\nSelect ONE option.",
    "opts": [
     "You can see how knowledgeable the members of the test team are by giving them typical test tasks and evaluating how they solve them.",
     "Team members can be assessed using the Belbin team role model, which can then be used to determine their coverage of technical and methodological competencies.",
     "You can evaluate the skills of individual members of the test team by reviewing and classifying their credentials, certificates, and references.",
     "In agile projects, retrospectives can be used to work with the team to identify existing and missing technical and methodological skills."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a)Is not correct. The technical and methodological competence of the members of the test team CAN VERY WELL be assessed by demonstrating typical test tasks. (see syllabus, Chapter 3.1.3, third paragraph).\n\nb)Is correct. The Belbin Team Roles model characterizes team roles with different personality and role types and thus focuses on social and personal skills; it is NOT suitable for assessing technical and methodological competence. (see syllabus, chapter 3.1.3, second paragraph)\n\nc)Is not correct. Competencies CAN VERY WELL be assessed through external evidence, certifications, professional experience, and degrees (see syllabus, chapter 3.1.3, fourth paragraph).\n\nd)Is not correct. “Especially in agile software development, teams identify the necessary competencies by regularly participating in retrospectives and receiving feedback. Experienced coaches or mentors support them in further developing their competencies and identifying and closing knowledge gaps.” (see syllabus, chapter 3.1.3, last paragraph)."
   },
   {
    "id": 1077,
    "section": "Test Team",
    "lo": "TM-3.1.4",
    "k": "K2",
    "pts": 1,
    "q": "Developing the skills and competences of your team members is important to establish and maintain a high performing test team. As a test manager you have to establish personal development plans for your project team. Which of the following statements about approaches for development of test team member skills is correct?\n\nSelect ONE option.",
    "opts": [
     "Training and coaching both involve predefined content delivered to multiple participants simultaneously.",
     "Self-study is a recommended approach to develop social skills.",
     "In peer learning, an experienced team member provides ongoing guidance to a new team member.",
     "Coaching provides individual guidance to a person new to a role, helping them find solutions to improve their competencies."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. Training and coaching are different approaches. Training typically involves multiple participants and predefined content, while coaching is individual and personalized. Training is often used to impart basic knowledge, whereas coaching focuses more on developing skills and competencies. (section 3.1.4, first and fourth bullet point).\n\nb) Is not correct. For developing social and personal competencies, approaches such as training and coaching are recommended, as they allow for social interaction, feedback, and reflection. (section 3.1.4, last paragraph)\n\nc) Is not correct. Mentoring and coaching are the approaches where an experienced person provides guidance to a less experienced person. (section 3.1.4, fourth bullet point)\n\nd) Is correct. Coaching is an approach where a team member who is new to a role receives individual guidance from an experienced coach. The coach acts as an ongoing resource, providing advice and assistance. (section 3.1.4, fourth bullet point)"
   },
   {
    "id": 1078,
    "section": "Test Team",
    "lo": "TM-3.1.5",
    "k": "K2",
    "pts": 1,
    "q": "Leading a team requires specific skills. Which of the following statements about leading a test team is correct?\n\nSelect ONE option.",
    "opts": [
     "In a test team, willingness to help is more important than the ability to delegate.",
     "When a new test team forms, the ability to act with appreciation is the most important competence.",
     "Throughout the test team’s lifecycle, all skills are equally important.",
     "The ability to resolve conflicts helps to gain consensus around rules and roles in the early stages of group development."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. The syllabus does not make a blanket statement about the relative importance of skills.\n\nb) Is not correct. In the early phases of team formation (Forming and Storming), willingness to help and conflict resolution are more critical than appreciation. The ability to act with appreciation is needed more during the dissolution of a test team or a test team member. (section 3.1.5, third paragraph, bullet lists)\n\nc) Is not correct. Test teams undergo dynamic development processes, requiring varying levels of different skills depending on the team's current situation. (section 3.1.5, third paragraph)\n\nd) Is correct. The ability to resolve conflicts within the test team is especially needed during the storming phase, helping to establish team rules and role. (section 3.1.5, third paragraph, second bullet point)"
   },
   {
    "id": 1082,
    "section": "Test Team",
    "lo": "TM-3.1.6",
    "k": "K2",
    "pts": 1,
    "q": "Q A11\nTM-3.1.6\n\nA key factor of the performance of a test team is their motivation.\n\nWhich of the following is the best example of a motivating factor for a test team?\n\nSelect ONE option.",
    "opts": [
     "Introduction of a labor wage agreement for all employees.",
     "Test activities and work products planned down to the last detail.",
     "A well running test environment.",
     "Recognition and appreciation for the work done."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Is not correct. Remuneration and salary are hygiene factors. They do not automatically lead to greater satisfaction. If missing, they can have a demotivating effect on the team members.\n\nb) Is not correct. Micromanagement and over-regulated work instructions can have a demotivating effect on the team members.\n\nc) Is not correct. Working conditions are hygiene factors. They do not automatically lead to greater satisfaction. If missing, they can have a demotivating effect on the team members.\n\nd) Is correct. Recognition and appreciation for the work done is a factor that can motivate."
   },
   {
    "id": 1079,
    "section": "Stakeholder Relationships",
    "lo": "TM-3.2.1",
    "k": "K2",
    "pts": 1,
    "q": "Consider these categories of quality costs:\n\n1. Prevention costs\n2. Appraisal costs\n3. Internal failure costs\n4. External failure costs\n\nThese are the examples of quality-related activities:\nA. Early acceptance testing for fast feedback\nB. Performing a product risk analysis\nC. Customer complaints about poor performance\nD. Long lag time from defect reporting to resolution during testing causing increased defect management inefficiency\n\nWhich of the following CORRECTLY matches the categories of quality costs with their examples in software development?\n\nSelect ONE option.",
    "opts": [
     "1 – A 2 – B 3 – C 4 – D",
     "1 – B 2 – A 3 – D 4 – C",
     "1 – A 2 – B 3 – D 4 – C",
     "1 – B 2 – A 3 – C 4 – D"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. It does not match the correct categories of quality costs with the examples. Counterexample: Customers complaining about poor performance is an external failure cost, not an internal failure cost. (4D)\n\nb) Is correct. Conducting acceptance tests generates appraisal costs and aims to detect errors (1B) Performing Product risk analysis is an prevention cost as it is planned and proactively carried out to avoid poor quality (2A); Long lag time from defect reporting to resolution during testing causing is an internal failure cost as it extents the project duration (3D) customer complaints are an external failure costs because these customer complaints result in decreased future sales (4C).\n\nc) Is not correct. It does not match the correct categories of quality costs with the examples. Counterexample: Performing a product risk analysis is a prevention cost, not an appraisal cost. (1A)\n\nd) Is not correct. It does not match the correct categories of quality costs with the examples. Counterexample: Customers complaining about poor performance is an external failure cost, not an internal failure cost. (4D)"
   },
   {
    "id": 1080,
    "section": "Stakeholder Relationships",
    "lo": "TM-3.2.2",
    "k": "K3",
    "pts": 2,
    "q": "You are managing the testing of a mature online dating service application. The application allows users to create profiles, match with compatible people, arrange social events, and block unwanted contacts. You need to calculate the cost-benefit of testing for this application.\n\nYou have calculated the following costs of quality per defect:\n• Appraisal costs: $150\n• Internal failure costs: $250\n• External failure costs: $5,000\n\nThe average cost of detection and internal failure are calculated using the number of defects found prior to release, while the average costs of external is calculated using the number of defects found after release.\n\nBased on the above information, which of the following statements is correct for this application?\n\nSelect ONE option.",
    "opts": [
     "The total cost of quality for this dating application is likely to be around $5,500, including prevention costs.",
     "Each defect found by testing offers the organization an average of $4,600 in savings in cost of quality.",
     "While cost of quality is useful in many industries, it has limited applicability in calculating the value of testing for software applications.",
     "Testing provides a potential cost saving of $5,400 per defect by identifying issues before they reach the customer."
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "a) Is not correct. One should not add assumption to calculate the total, and besides, the cost of defect prevention is not mentioned specifically, so you can´t just add an arbitrary sum like EUR 100 here. This statement is speculative and cannot be accurately derived from the given information.\n\nb) Is correct. This accurately applies the formula: Average Savings per Defect = External Failure Costs - (Appraisal Costs + Internal Failure Costs). In this case, $5,000 - ($150 + $250) = $4,600.\n\nc) Is not correct. Cost of quality is widely used across industries, including software development, to calculate the value of quality-related activities such as testing.\n\nd) Is not correct. This calculation incorrectly adds the costs instead of subtracting them. It doesn't account for the costs associated with finding and fixing defects during testing."
   },
   {
    "id": 1081,
    "section": "Stakeholder Relationships",
    "lo": "TM-3.2.2",
    "k": "K3",
    "pts": 2,
    "q": "You are the test manager of a software project with a budget of €100,000 and a deadline of six months. You have estimated that:\n\n• the average defect prevention cost per defect is €150,\n• the average appraisal cost is €400,\n• the average internal defect cost per failure is €250,\n• and the average external defect cost per failure is €3,000.\n\nYou have also determined the following project characteristics:\n• The requirements are unclear and can change frequently.\n• The technology used is new and unfamiliar to the development team.\n• The customer has high expectations in terms of quality and reliability.\n• The project has a tight schedule and scope.\n\nBased on the information, which of the following scenarios do NOT include a correct conclusion?\n\nSelect ONE option.",
    "opts": [
     "Due to the ambiguity of the requirements, the average internal failure cost per defect doubles over the course of the project, resulting in an average saving of only €2100 per defect.",
     "Becoming familiar with the technology in use triples the cost of defect prevention, but these costs are not included in the average savings per defect. Therefore, the savings remain unaffected at €2,350.",
     "In order to meet the customer's tight deadline, the reactive measures of repeating the tests before delivery are omitted. This leads to fewer issues found pre-release and external defect costs decrease to €2,000 per defect escaped. As a result, the average savings per defect are reduced to €1,350.",
     "To meet the client’s tight deadline, the test team is expanded at short notice, causing the appraisal costs to rise to €500. As a result, the average savings per defect increase by €100 each."
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "a) Includes a correct conclusion. Baseline savings per defect found by testing = €3,000 − (€400+€250) = €2,350. If internal failure cost doubles to €500, savings = €3,000 − (€400+€500) = €2,100.\n\nb) Includes a correct conclusion. Prevention cost isn’t part of the savings-per-defect-found-by-testing formula, so savings remain €2,350.\n\nc) Includes a correct conclusion. With external cost €2,000, savings = €2,000 − (€400+€250) = €1,350 (reduced).\n\nd) Is incorrect. If appraisal rises to €500, savings become €3,000 − (€500+€250) = €2,250, i.e., €100 less, not more."
   },
   {
    "id": 1111,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 3,
    "q": "The following skills assessment spreadsheet rates some skills of four members of your test team (Peter, Nora, Billy and Rob) on a six-point (0 to 5) ascending scale (0 - 'No skill’; 1 - \"Very low’; 2 - ‘Low’; 3 - ‘Medium’; 4 - 'High’; 5 - \"Very high’):\n\n[[img:4656993_JIAGBJWC.png]]\n\nYou are using this skills assessment spreadsheet to define a training development plan for your test team. There is a gap for a given skill when no one is rated at least as ‘High’ for that skill. Your goal is to fill the skill gaps by having at least one team member rated at least as ‘High’ for each skill.\n\nThe above spreadsheet contains also a column named \"G.I.\" that is used to indicate, for each skill, the impact on effectiveness and efficiency in case of a gap for that skill, on a three-value scale (L - Low impact; M - Medium impact; H - High impact).\n\nAssume also that:\n- sending a person to a training course for a given skill will increment (+1) his/her rating in that skill (regardless of the person and his/her initial rating)\n- due to budget constraints only one person can be sent to a training course\n\nBased only on the given information, which of the following would you expect to be the best choice in this scenario?",
    "opts": [
     "Sending Peter to a specification-based test design techniques training course",
     "Sending Billy to a usability testing training course",
     "Sending Rob to a mobile application testing training course",
     "Sending Nora to an exploratory testing training course"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. Sending Nora to an exploratory testing training course"
   },
   {
    "id": 1115,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider the following categories of quality costs:\n\n|. Costs of prevention\n\nIl. Costs of detection\n\nIll. Costs of internal failures\n\nIV. Costs of external failures\n\nConsider also the following examples of costs:\n\n1. Costs associated with product downtime due to failure’s occurrence in operations\n\n2. Costs for training developers at being more effective and efficient in fixing defects\n\n3. Costs for designing and implementing test cases in a risk-based testing approach\n\n4. Costs for recording failure reports and tracking them to resolution during system integration testing\n\nWhich of the following best matches each category of quality costs with an appropriate example?",
    "opts": [
     "I-4; II-3; III-1; IV-2",
     "I-2, II-4: III-3; 1V-1",
     "I-2; II-3; III-1; IV-4",
     "I-2, II-3, III-4, IV-1"
    ],
    "ans": [
     3
    ],
    "multi": false,
    "exp": "Correct answer: D. I-2, II-3, III-4, IV-1"
   },
   {
    "id": 1116,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Consider a software application released into production six months ago. The project for developing this application followed a V-model lifecycle. The following table contains a breakdown of the number of defects found for the different phases (including an additional phase named ‘Production’ that refers to the first six months  of real-life usage in production) and the average cost per defect (in person-hours) estimated for the different phases (regardless of how many times the associated defect report has been opened):\n\n[[img:4656993_2Q3JDCPI.png]]\n\nThe sum of the costs of prevention and detection for this project is 400 person-hours. Based on the data for this project, you are estimating the cost of quality for a new similar project. Assume that sum of the costs of prevention and detection for the new project will be the same as the previous project and that the adoption of reviews in the new project will allow halving the number of defects found in each of the above specified phases.\n\nBased only on the given information, what is the estimated cost of quality for the new project?",
    "opts": [
     "790",
     "730",
     "700",
     "750"
    ],
    "ans": [
     2
    ],
    "multi": false,
    "exp": "Correct answer: C. 700"
   },
   {
    "id": 1122,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "The following skills assessment spreadsheet is used to decide who is the most suitable person to work as an Agile tester on a new project among Sean, Anne, John and Nate:\n\n[[img:4656993_OFTCTXCQ.png]]\n\nThe above spreadsheet rates specific skills of the four people on a seven-point (0 to 6) ascending scale (the higher the score, the better the skill; 0 indicates that the person knows nothing about the skill), and contains also two additional columns named \"Request\" and \"Minimum Rating\" having the following meanings:\n\n- \"Request\" can take three different values: 'R' (indicates that the skill is required), 'D' (indicates that the skill is desirable but not required) and '-' (don't care, indicates that the skill is not relevant)\n\n- \"Minimum rating\" is valued only when the skill is required and contains the minimum rating to hold the position (otherwise it contains 'N/A')\n\nBased only on the given testing skills assessment spreadsheet, which of the following people would likely be the most suitable to work specifically as an Agile tester?",
    "opts": [
     "Nate",
     "John",
     "Sean",
     "Anne"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. John"
   },
   {
    "id": 1123,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Assume that you are managing a self-directing test team that consists of five experienced members during the system test execution of a V-model project.\nYou have decided to adopt a risk-based test strategy for system testing and a depth-first approach for system test execution. At the beginning of system test execution the project the manager just communicated to you that the period available for system test execution will be reduced by 50%, putting a lot of pressure on your test team.\n\nBased only on the given information, which of the following actions would you expect most likely to positively affect your test team in such a high-pressure situation?",
    "opts": [
     "Make sure that the test team members feel valued and important based on the number of found defects",
     "Suspend your management activities and help the members of your test team executing the remaining system tests",
     "Focus on managing escalations and external obstacles from the team's path and let the team focusing on its work",
     "Recommend to the test team the execution of the risk-based tests without tracking test case completion and defects"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. Make sure that the test team members feel valued and important based on the number of found defects"
   },
   {
    "id": 1124,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following actions performed by the Test Manager would you expect most likely to be demotivating for testers?",
    "opts": [
     "Criticizing privately testers when they did not a good job in designing and/or executing test cases",
     "Prescribing constant overtime to testers so that they will be accustomed to perform extra-hours when necessary",
     "Sharing with testers the management approval for their positive contribution to the project's success",
     "Assessing the testers based on the frequency with which they find significant and critical failures"
    ],
    "ans": [
     1
    ],
    "multi": false,
    "exp": "Correct answer: B. Prescribing constant overtime to testers so that they will be accustomed to perform extra-hours when necessary"
   },
   {
    "id": 1125,
    "section": "Additional (old syllabus v2.0)",
    "lo": "",
    "k": "",
    "pts": 1,
    "q": "Which of the following statements would you expect most likely to be true?",
    "opts": [
     "The Test Manager should try to resolve events that are demotivating for testers even if he/she cannot impede these events from occurring",
     "The Test Manager should avoid using test metrics because this is demotivating for testers and useless for promoting their work",
     "The Test Manager should assign clear but unachievable goals to testers because this motivates them in overcoming difficulties",
     "The Test Manager should assign the execution of the same manual regression tests to the same testers because this motivates testers"
    ],
    "ans": [
     0
    ],
    "multi": false,
    "exp": "Correct answer: A. The Test Manager should try to resolve events that are demotivating for testers even if he/she cannot impede these events from occurring"
   }
  ]
 }
];
