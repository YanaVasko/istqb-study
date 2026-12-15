export const SYLLABUS_SECTIONS = [
  {
    "ch": 1,
    "chTitle": "Managing the Test Activities",
    "time": "750 min",
    "color": "#7F77DD",
    "lightColor": "#EEEDFE",
    "keywords": "experience-based testing, functional testing, hybrid software development model, incremental development model, iterative development model, non-functional testing, product risk, quality risk, retrospective, risk analysis, risk assessment, risk identification, risk impact, risk level, risk likelihood, risk management, risk mitigation, risk monitoring, risk-based testing, sequential development model, S.M.A.R.T. goal methodology, software development lifecycle, test completion, test control, test level, Test Maturity Model integration, test monitoring, test objective, test plan, test planning, test process improvement, test strategy, test type, TPI NEXT",
    "domainKeywords": "goal question metric (GQM), IDEAL, indicator, measure, metric",
    "sections": [
      {
        "id": "1.1",
        "title": "The Test Process",
        "los": [
          "TM-1.1.1 (K2) Summarize test planning",
          "TM-1.1.2 (K2) Summarize test monitoring and test control",
          "TM-1.1.3 (K2) Summarize test completion"
        ],
        "loAnswers": [
          {
            "id": "TM-1.1.1",
            "q": "Summarize test planning",
            "a": "Test planning is an activity that involves identifying the activities and resources required to achieve the test objectives. It should be initiated **as early as possible**, preferably before requirements are identified, and updated iteratively.\n\nKey tasks:\n**Understand the context and organize test planning** - understand the test policy, organizational test strategy, scope, and test item; obtain stakeholder approval.\n**Identify and analyze product risks** - assess likelihood and impact.\n**Identify risk treatment approaches** - preventive, corrective, or mitigating actions.\n**Define test approach and estimate and allocate test resources** - staff, tools, environments, test data.\n**Establish the test plan** - must be accepted by **ALL stakeholders**; disagreements must be settled."
          },
          {
            "id": "TM-1.1.2",
            "q": "Summarize test monitoring and test control",
            "a": "**Test monitoring and control are ONGOING activities.**\n\nTest control compares actual progress against the test plan and implements corrective actions. Activities include:\n**Implementing the test plan and control directives**\n**Managing deviations from planned testing**\n**Treating newly identified and changed risks**\n**Establishing readiness to begin testing**\n**Granting and obtaining approval for test completion** based on exit criteria\n\nTest monitoring involves collecting and recording test results, identifying deviations, analyzing new risks, and monitoring changes for identified risks."
          },
          {
            "id": "TM-1.1.3",
            "q": "Summarize test completion",
            "a": "Test completion usually occurs at **project milestones** (release, end of iteration, test level completion). Required tasks:\n\n**Create and approve the test completion report**\n**Archive testware** - test cases reusable in future; logs/reports archived in configuration management.\n**Handover testware** - deliver valuable work products; communicate known deferred defects.\n**Clean the test environment** and restore it to a pre-defined state.\n**Perform/collect/document lessons learned** - performed in retrospectives."
          }
        ],
        "subsections": [
          {
            "id": "1.1 Intro",
            "title": "Introduction",
            "content": "The ISTQB® Foundation Level Syllabus V.4 describes a test process with these activities: **test planning, test monitoring and control, test analysis, test design, test implementation, test execution, and test completion.** These activities are often implemented **iteratively or in parallel**, depending on the SDLC model and project context, and usually need tailoring.\n\nIn this syllabus, the focus is on the following key test management activities:\n\n**Test planning:** defining the test objectives, test approach, test scope, test resources, test schedule, test deliverables and test participants (test stakeholders).\n\n**Test monitoring and control:** tracking the test progress, test results and test deviations; taking corrective actions when necessary; reporting the test status and outcomes to relevant stakeholders.\n\n**Test completion:** finalizing and archiving the test artifacts, evaluating the test process and the test product, identifying the test process improvement actions, and communicating the test closure to relevant stakeholders.\n\nThe ISO/IEC/IEEE 29119-2 standard defines the test management processes that cover these activities. These processes can be applied at different levels such as **project, program, or portfolio**; each level can have its own test plan aligned with the higher-level test plan."
          },
          {
            "id": "1.1.1",
            "title": "Test Planning Activities",
            "content": "Test planning can cover different scopes: the entire project, a test level, a test type, or a release/iteration/sprint. It involves identifying the activities and resources required to achieve the test objectives identified in the test policy. Test planning should be initiated **as early as possible** in the development process, preferably before requirements are identified, and updated iteratively.\n\nThe following tasks are part of test planning:\n\n**Understand the context and organize test planning**\nUnderstanding the context of the organization (the test policy and the organizational test strategy), the scope of the test, and the test item. This involves all activities needed to organize the test plan development and to obtain approval of those activities and the schedule by the stakeholders.\n\n**Identify and analyze product risks**\nRisk analysis involves identifying and assessing the potential impact and likelihood of product risks as part of test planning.\n\n**Identify risk treatment approaches**\nBased on the risk analysis, appropriate risk treatment approaches are selected and documented in the test plan. These may include preventive, corrective, or mitigating actions.\n\n**Define test approach and estimate and allocate test resources**\nBased on the organizational test strategy, regulatory standards, project constraints, and risk treatment approaches, the test approach is defined. Estimate the required test resources (staff, tools, environments, test data) and allocate them to test activities.\n\n**Establish the test plan**\n**The test plan must be accepted by all stakeholders**, and therefore, disagreements between them should be settled."
          },
          {
            "id": "1.1.2",
            "title": "Test Monitoring and Control Activities",
            "content": "For efficient test control, a **testing schedule and monitoring framework** must be established, including the detailed measures and targets that relate the status of test work products and resources to the plan and strategic objectives, in a way that is understandable for project and business stakeholders.\n\n**Test monitoring and control are ongoing activities.**\n\n**Test control** compares actual progress against the test plan and implements corrective actions as needed. It guides testing to meet the test strategies and objectives and revisits test planning when necessary. This activity involves:\n**Implementing the test plan and control directives**\n**Managing deviations from planned testing**\n**Treating newly identified and changed risks**\n**Establishing readiness to begin testing**\n**Granting and obtaining approval for test completion** based on the exit criteria\n\n**Test monitoring** involves collecting and recording test results, identifying deviations from planned testing, identifying and analyzing new risks that require testing, and monitoring changes for identified risks."
          },
          {
            "id": "1.1.3",
            "title": "Test Completion Activities",
            "content": "Test completion usually occurs at **project milestones** (e.g., a release, the end of an iteration, or at test level completion). For any unresolved defects, change requests or product backlog items are created. Once exit criteria are met, the key outputs should be captured, archived and provided to the relevant stakeholders. Test completion requires the following tasks:\n\n**Create and approve the test completion report**\nEnsures that all testing has been accomplished and all test objectives have been met. Information is collected from testware (test plans, test results, progress reports, defect reports), evaluated and summarized. The report is approved and communicated to relevant stakeholders.\n\n**Archive testware**\nTestware that can be useful in the future (typically test cases) is made accessible for reuse. Test results, test logs, test reports, and other testware should **temporarily** be archived in the configuration management system.\n\n**Handover testware**\nDelivers valuable work products to those who need them. Known defects deferred or accepted should be communicated to those who will support the system.\n\n**Perform all necessary tasks to clean the test environment and restore it to a pre-defined state**\nRemove any test data, test tools, drivers, stubs, and scripts. Restore the test environment to its original or desired state.\n\n**Perform/collect/document lessons learned**\nPerformed in retrospectives. Important lessons learned are discussed and documented; findings may cover the entire SDLC and are used for test process improvement."
          }
        ]
      },
      {
        "id": "1.2",
        "title": "The Context of Testing",
        "los": [
          "TM-1.2.1 (K2) Compare why different stakeholders are interested in testing",
          "TM-1.2.2 (K2) Explain why stakeholders' knowledge is important in test management",
          "TM-1.2.3 (K2) Explain testing in a hybrid software development model",
          "TM-1.2.4 (K2) Summarize test management activities for various software development lifecycles",
          "TM-1.2.5 (K2) Compare test management activities at various test levels",
          "TM-1.2.6 (K2) Compare test management activities for various test types",
          "TM-1.2.7 (K4) Analyze a given project and determine test management activities that emphasize test planning, test monitoring, and test control"
        ],
        "loAnswers": [
          {
            "id": "TM-1.2.1",
            "q": "Compare why different stakeholders are interested in testing",
            "a": "Test stakeholders are individuals or groups with a direct or indirect interest in the product quality:\n\n**Developers, Development Leads, and Development Managers:** implement system, act on test results, involved in unit testing.\n**Testers, Test Leads, and Test Managers:** prepare testware, test design, execution, defect tracking, automation, reporting.\n**Project Managers, Product Owners, and Business Users:** specify requirements, define quality level, participate in UAT, make decisions based on test results.\n**Operations Team:** operational acceptance testing, non-functional requirements.\n**Customers and Users:** define requirements, validate in UAT.\n\nTest managers must conduct a stakeholder analysis as part of creating the test strategy and test plan."
          },
          {
            "id": "TM-1.2.2",
            "q": "Explain why stakeholders' knowledge is important in test management",
            "a": "The **stakeholder matrix (power-interest matrix)** guides test managers in prioritizing stakeholder engagement:\n\n**Promoters (High Influence, High Interest):** key collaborators vital for shaping the test strategy and plan.\n**Latents (High Influence, Low Interest):** decisions critical for resource allocation and high-level project direction.\n**Defenders (Low Influence, High Interest):** provide qualitative feedback; kept engaged through regular updates.\n**Apathetics (Low Influence, Low Interest):** updating them on significant milestones can yield unique insights.\n\nThe test manager compiles a detailed stakeholder list and understands each one connection to the testing activities."
          },
          {
            "id": "TM-1.2.3",
            "q": "Explain testing in a hybrid software development model",
            "a": "Hybrid models integrate elements from both traditional sequential approaches and Agile practices. Common reasons:\n\n**Hybrid as a transition to Agile:** transitioning can be challenging due to fundamental changes in workflow, culture, and team dynamics.\n**Hybrid as fit for purpose:** some projects may require sequential tasks for some things and Agile practices for others.\n\nIn a hybrid setting, test management activities include:\nEvaluating team capability to transition between methodologies\nEnsuring the team combines structured processes with Agile flexibility\nParticipating in coordinated efforts such as **scrum-of-scrums for testers**\nTracking and reviewing test efforts within sprints"
          },
          {
            "id": "TM-1.2.4",
            "q": "Summarize test management activities for various software development lifecycles",
            "a": "**Sequential (V-Model) vs Iterative (Scrum):**\n\n**Estimation:** Sequential = early detailed estimation per test level. Iterative = iterative estimation, part of story planning per iteration.\n\n**Testware:** Sequential = strategy, plan, cases, schedule, reports. Iterative = acceptance criteria, definition of done; minimal documentation.\n\n**Roles:** Sequential = dedicated test manager. Iterative = roles are integrated; facilitator/coach.\n\n**Tools:** Sequential = test management tools. Iterative = CI/CD and automation tools, continuous testing.\n\n**Monitoring:** Sequential = **milestone-based reporting**. Iterative = **continuous reporting with real-time dashboards** and daily status updates.\n\n**Metrics:** Sequential = traditional defect metrics. Iterative = Agile metrics including **team velocity and burndown charts**."
          },
          {
            "id": "TM-1.2.5",
            "q": "Compare test management activities at various test levels",
            "a": "**Component testing:** define scope/objectives/completion criteria; involve testers in code reviews.\n\n**Component integration testing:** determine integration sequences with dev team; oversee progress vs system/acceptance strategies.\n\n**System integration testing:** ensure scope and objectives are clear and attuned to risk assessment and quality targets.\n\n**System testing:** tailor to SDLC. Agile = integrate with iterative story testing, continuous/integrated. Sequential = planned stages.\n\n**Acceptance testing:** collaborate with stakeholders for UAT; coordinate logistics at the **customer site**; facilitate product sign-off upon meeting acceptance criteria."
          },
          {
            "id": "TM-1.2.6",
            "q": "Compare test management activities for various test types",
            "a": "**Functional Testing Management:**\n**Strategic Planning and Progress Tracking:** crafting a detailed test strategy aligned with functional requirements.\n**Resource Coordination:** allocating resources to cover all functional aspects.\n\n**Non-Functional Testing Management:**\n**Performance Benchmarking:** establishing performance benchmarks.\n**Compliance Verification:** overseeing tests for security, usability, and reliability.\n\n**Black-Box Testing Management:**\n**Test Coverage Analysis:** ensuring tests cover all user scenarios.\n**Feedback Incorporation:** gathering stakeholder feedback.\n\n**White-Box Testing Management:**\n**Code Coverage Optimization:** using code coverage tools to identify gaps.\n**Technical Insight Integration:** incorporating technical insights into test planning."
          },
          {
            "id": "TM-1.2.7",
            "q": "Analyze a given project and determine test management activities that emphasize test planning, test monitoring, and test control",
            "a": "**Test Planning:**\n**Comprehensive Scope Definition:** identify all functional and non-functional requirements; consider black-box and white-box methodologies.\n**Risk Assessment and Mitigation Plan:** detailed risk analysis; develop mitigation strategies.\n**Resource Allocation Strategy:** define team structure, roles, and communication protocols.\n\n**Test Monitoring:**\n**Execution Oversight:** continual review of test execution vs plan; track progress; manage defects.\n**Tool and Environment Optimization:** ensure CI/CD integration; continuous testing.\n**Development Collaboration:** close working relationship with the development team.\n\n**Test Control:**\n**Adaptive Process Management:** dynamically adjusting testing in response to new insights.\n**Quality Gate Management:** structured approach to defining quality gates and making progression decisions."
          }
        ],
        "subsections": [
          {
            "id": "1.2 Intro",
            "title": "Introduction",
            "content": "The **context of testing** encompasses the unique conditions and constraints that influence the test process and shape decisions for planning, designing, and executing tests. It may differ by product type, industry, regulatory requirements, and crucially, the **SDLC** being used.\n\nTest managers are tasked with **applying established test strategies and choosing test techniques rather than developing them.** They formulate test plans tailored to the project's context so that testing is pertinent, effective, and efficient."
          },
          {
            "id": "1.2.1",
            "title": "Test Stakeholders",
            "content": "Test stakeholders are individuals or groups with a direct or indirect interest in the product quality:\n\n**Developers, Development Leads, and Development Managers:** In addition to implementing the system, these stakeholders are involved in unit testing and contributing to the testing process.\n\n**Testers, Test Leads, and Test Managers:** These individuals prepare testware through activities such as requirements analysis, test design, test execution, defect tracking and reporting, test automation, and test progress reporting.\n\n**Project Managers, Product Owners, and Business Users:** They specify requirements, define the requested level of quality, recommend required coverage based on perceived risks, review work products, participate in UAT, and make decisions based on test results.\n\n**Operations Team:** Engaged in operational acceptance testing, they ensure the system readiness for production and contribute to defining non-functional requirements.\n\n**Customers and Users:** Customers purchase the product, while users directly use it. Both are key in defining requirements and should be involved in UAT to validate that the product meets their needs.\n\nThis list is not exhaustive. **Test managers must conduct a stakeholder analysis** as part of creating the test strategy and test plan, considering the test scope."
          },
          {
            "id": "1.2.2",
            "title": "Importance of Stakeholders’ Knowledge in Test Management",
            "content": "The **stakeholder matrix (power-interest matrix)** guides test managers in prioritizing stakeholder engagement and managing expectations efficiently.\n\nAs a strategic tool, the stakeholder matrix:\n• Utilizes stakeholders' expertise (e.g., end-users and technical teams giving feedback on performance and security)\n• Supports risk management by highlighting stakeholder interests and influence\n• Values diverse perspectives\n\nThe stakeholder matrix is composed of four quadrants:\n**Promoters (High Influence, High Interest):** key collaborators with high influence and interest, vital for shaping the test strategy and plan.\n**Latents (High Influence, Low Interest):** their decisions are critical for resource allocation and high-level project direction.\n**Defenders (Low Influence, High Interest):** they often provide qualitative feedback and can be kept engaged through regular updates.\n**Apathetics (Low Influence, Low Interest):** updating them on significant milestones and seeking their input can yield unique insights.\n\nThe test manager role includes compiling a detailed stakeholder list and understanding each one connection to the testing activities."
          },
          {
            "id": "1.2.3",
            "title": "Test Management in a Hybrid Software Development Model",
            "content": "Hybrid software development models integrate elements from both traditional **sequential** approaches and **Agile** practices to suit specific project needs or organizational transitions.\n\n**Common reasons to use a hybrid model:**\n**Hybrid as a transition to Agile:** Moving from traditional to Agile is challenging due to fundamental changes in workflow, culture, and team dynamics. Hybrid models ease this by combining the structure of traditional methods with Agile flexibility.\n**Hybrid as fit for purpose:** Some organizations or projects may not be able to move to Agile. High-risk projects may require sequential tasks for some things and Agile practices for others.\n\n**In a hybrid setting, test management activities may include:**\n• Evaluating the team's understanding and capability to transition between traditional and Agile methodologies\n• Identifying strengths and weaknesses in adapting to a hybrid approach\n• Ensuring the team is adept at combining structured processes with Agile flexibility\n• Enhancing collaboration between the test team and stakeholders to manage testing within sprints and traditional test phases\n• Participating in coordinated efforts, such as **scrum-of-scrums for testers**\n• Tracking and reviewing test efforts and cases within sprints to ensure they align with Agile practices\n\nReference: Fowler, 2010."
          },
          {
            "id": "1.2.4",
            "title": "Test Management Activities for Various Software Development Lifecycle Models",
            "content": "A test manager must understand the SDLC models used in the organization to properly align testing with development activities.\n\nTable 1: Test Management Activities for Various SDLC Models\n(Sequential, e.g., V-Model vs Iterative, e.g., Scrum)\n\n**Estimation:**\nSequential: Early detailed estimation for each test level.\nIterative: Iterative estimation, part of story planning per iteration.\n\n**Testware:**\nSequential: Includes strategy, plan, cases, schedule, and reports.\nIterative: Focuses on acceptance criteria and definition of done; minimal documentation.\n\n**Roles:**\nSequential: Test manager oversees decisions and team management.\nIterative: Roles are integrated; facilitator or coach replaces traditional test manager.\n\n**Tools:**\nSequential: Predominantly test management tools suited for phase-based testing.\nIterative: Tools for CI/CD and automation are central, supporting continuous testing.\n\n**Testing approach:**\nSequential: Scheduled in advance, corresponding to project phases.\nIterative: Embedded within iterations, with a focus on adaptability and feedback.\n\n**Test automation:**\nSequential: Implemented strategically, can occur at various stages.\nIterative: Built-in from inception, with emphasis on **automated regression in CI/CD.**\n\n**Monitoring and reporting:**\nSequential: **Milestone-based reporting**, with optional automated dashboards.\nIterative: **Continuous reporting with real-time dashboards** and daily status updates.\n\n**Metrics:**\nSequential: Traditional test metrics and defect management (e.g., test execution, defect rates).\nIterative: Agile metrics for iteration tracking in addition to traditional metrics (e.g., **team velocity, burndown charts**)."
          },
          {
            "id": "1.2.5",
            "title": "Test Management Activities at Various Test Levels",
            "content": "**Component testing:**\n• Define the scope, objectives, and completion criteria for component (unit) testing.\n• Involve testers in activities beyond traditional roles, such as **code reviews**.\n• Coordinate with the development team for issue resolution and unit test contribution.\n\n**Component integration testing:**\n• Determine integration sequences and test combinations with the development team, considering the SDLC model, tools, and processes.\n• Oversee progress to ensure it aligns with system and acceptance testing strategies.\n• Manage this phase cooperatively with developers.\n\n**System integration testing:**\n• Ensure the scope and objectives are clear and attuned to risk assessment and quality targets.\n• Maintain oversight of progress, outcomes, and issue management.\n\n**System testing:**\n• Tailor planning to the SDLC model, with careful allocation of resources, tool selection, and scheduling.\n• Agile: integrate system testing with iterative story testing, **avoiding distinct test phases**; testing is continuous and integrated. Sequential: testing may follow planned stages.\n\n**Acceptance testing:**\n• Collaborate with stakeholders to review and confirm fulfillment of acceptance criteria and plan testing activities, including managing user testing in **UAT**.\n• Coordinate acceptance testing logistics, **facilitating tests at the customer's site**.\n• Facilitate resolution of UAT issues and guide stakeholders through **product sign-off** upon meeting acceptance criteria."
          },
          {
            "id": "1.2.6",
            "title": "Test Management Activities for Different Test Types",
            "content": "Functional testing management focuses on all functionalities being thoroughly tested against requirements; non-functional on system attributes like performance and security; black-box on user-focused tests covering all external interactions; white-box on understanding code structure and covering internal logic.\n\n**Functional Testing Management:**\n**Strategic Planning and Progress Tracking:** crafting a detailed test strategy that aligns with functional requirements.\n**Resource Coordination:** allocating resources efficiently to cover all functional aspects.\n\n**Non-Functional Testing Management:**\n**Performance Benchmarking:** establishing performance benchmarks and managing testing against these criteria.\n**Compliance Verification:** overseeing tests for security, usability, and reliability.\n\n**Black-Box Testing Management:**\n**Test Coverage Analysis:** ensuring black-box tests cover all user scenarios and business requirements.\n**Feedback Incorporation:** managing the process of gathering feedback from stakeholders.\n\n**White-Box Testing Management:**\n**Code Coverage Optimization:** overseeing use of code coverage tools to identify gaps.\n**Technical Insight Integration:** managing the incorporation of technical insights into test planning."
          },
          {
            "id": "1.2.7",
            "title": "Test Management Activities to Plan, Monitor, and Control",
            "content": "**Test Planning:**\n**Comprehensive Scope Definition:** identify all functional and non-functional requirements; consider both black-box and white-box testing methodologies.\n**Risk Assessment and Mitigation Plan:** undertake a detailed risk analysis; develop mitigation strategies.\n**Resource Allocation Strategy:** define the structure of the team, roles, and communication protocols (especially important for distributed onsite/offsite teams).\n\n**Test Monitoring:**\n**Execution Oversight:** continual review of test execution against the established plan; track test case progress; manage defects; **adjust test priorities based on risk assessments.**\n**Tool and Environment Optimization:** ensure tools are effectively integrated within the CI/CD pipeline.\n**Development Collaboration:** maintaining a close working relationship with the development team.\n\n**Test Control:**\n**Adaptive Process Management:** dynamically adjusting the testing process in response to new insights.\n**Quality Gate Management:** defining what constitutes a quality gate within the testing lifecycle and making informed decisions about progression."
          }
        ]
      },
      {
        "id": "1.3",
        "title": "Risk-Based Testing",
        "los": [
          "TM-1.3.1 (K2) Explain the various measures that risk-based testing takes in order to respond to risks",
          "TM-1.3.2 (K2) Give examples of different techniques a test manager can use for identifying risks related to product quality",
          "TM-1.3.3 (K2) Summarize the factors that determine the risk levels related to product quality",
          "TM-1.3.4 (K4) Select appropriate test activities to mitigate risks according to their risk level in a given context",
          "TM-1.3.5 (K2) Differentiate between heavyweight and lightweight examples of risk-based testing techniques",
          "TM-1.3.6 (K2) Give examples of success metrics and difficulties associated with risk-based testing"
        ],
        "loAnswers": [
          {
            "id": "TM-1.3.1",
            "q": "Explain the various measures that risk-based testing takes in order to respond to risks",
            "a": "**Risk-based testing focuses testing on the quality risks.** It follows the generic risk management process:\n**Risk analysis** = risk identification + risk assessment\n**Risk control** = risk monitoring + risk mitigation\n\nTo be most effective, **risk analysis should include diverse stakeholders.**\n\nTest monitoring should include **risk monitoring** — monitoring evolution of known quality risks and analyzing any new quality risks.\n\nRisk mitigation is distributed over several test activities: quality risk analysis results are used in test planning (focus on correct areas using correct techniques); in test analysis, risk levels guide selection of test conditions; in test execution, **risk-based prioritization** governs the sequence of test execution."
          },
          {
            "id": "TM-1.3.2",
            "q": "Give examples of different techniques a test manager can use for identifying risks related to product quality",
            "a": "The task of the test manager is to gather risks from the stakeholders using:\n\n**Expert interviews**\n**Independent assessments**\n**Retrospectives**\n**Risk workshops**\n**Brainstorming**\n**Checklists**\n**Referring to past experience**\n\nBy involving the broadest possible sample of stakeholders, the risk identification process often identifies most significant product risks. **Missing key stakeholders can be very problematic.**\n\nRisk identification often produces **by-products** (issues that are not product risks). **Project risks are often identified as a by-product but are NOT the focus of risk-based testing.**"
          },
          {
            "id": "TM-1.3.3",
            "q": "Summarize the factors that determine the risk levels related to product quality",
            "a": "**Risk level = likelihood x impact**\n\n**Factors influencing risk likelihood:**\n**Complexity of technology, tools, or system architecture**\n**Maturity of the organization**\n**Personnel issues** with skills, availability, motivation\n**Conflict within the team**\n**Contractual problems with suppliers**\n**Geographically distributed teams**\n**Weak managerial or technical leadership**\n**Time, resource, budget, and management pressure**\n**Lack of early quality assurance activities**\n**High change rates** of the test basis, product, or personnel\n\n**Factors influencing risk impact:**\n**Frequency of use** of the affected feature\n**Criticality** of the affected feature or business goal\n**Damage to reputation**\n**Loss of business income**\n**Potential financial, ecological or social losses, or liability**\n**Civil or criminal legal sanctions**\n**Interfacing and integration issues**\n**Lack of reasonable workarounds**\n**Safety needs**"
          },
          {
            "id": "TM-1.3.4",
            "q": "Select appropriate test activities to mitigate risks according to their risk level in a given context",
            "a": "**Testing is the most important quality risk mitigation activity.**\n\n**Test effort must be proportional to the risk level.** Higher risk = start early + use more rigorous techniques.\n\nContextual factors:\n**The test items:** different test items may have different risk levels.\n**The quality characteristics:** risks affecting specific characteristics should be mitigated by associated test types.\n**The test levels and test types:** certain risks may only be tested dynamically; others by static testing.\n**The SDLC:** test activities have their own specific entry criteria.\n**The test team:** **the most qualified people should test the items with the highest risk levels.**\n**The regulatory requirements:** some safety standards prescribe the test techniques and required coverage.\n\nPrioritization strategies:\n**Depth-first** - tests in strict descending order of risk level (mitigate highest risks first).\n**Breadth-first** - at least one test per risk, then prioritize by level (stakeholders want overall quality view early)."
          },
          {
            "id": "TM-1.3.5",
            "q": "Differentiate between heavyweight and lightweight examples of risk-based testing techniques",
            "a": "**Heavyweight techniques** (safety-critical, formal, detailed documentation):\n**Hazard analysis:** extends analysis upstream to identify the hazards underlying each risk.\n**Cost of exposure:** determines likelihood of failure, cost of a loss, and cost of testing for each risk item.\n**Failure mode and effect analysis (FMEA)** and its variants: identifies quality risks, potential causes, and likely effects; assigns severity, priority, and detection rates.\n**Fault tree analysis:** relates potential failures to defects to root causes.\n\n**Lightweight techniques** (non-safety-critical, less formal, based on stakeholder involvement):\n**Systematic Software Testing (SST):** can only be used when **requirements specifications are provided**.\n**Pragmatic Risk Analysis and Management (PRAM):** can function **entirely based on stakeholder input** (no specs needed).\n**Product Risk Management (PRISMA):** uses requirements/specs as input OR can function entirely on stakeholder input."
          },
          {
            "id": "TM-1.3.6",
            "q": "Give examples of success metrics and difficulties associated with risk-based testing",
            "a": "**Success metrics (retrospective questions):**\nWere the relevant stakeholders involved or represented in the risk analysis?\nWas the involvement of the stakeholders in risk analysis appropriate?\nIf critical incidents in production showed escaped critical defects, have they been resolved?\nWere most high-priority defects found early in test execution?\nWas the test team able to explain results to stakeholders in terms of risk?\nDid the skipped tests have a lower level of associated risk than those executed?\n\n**Difficulties:**\n**Difficulty in assessing the risk level:** estimating risk impact and likelihood can be very difficult. Solution: use historical data and ask key stakeholders.\n**Keen beginnings:** setting up and maintaining RBT is often neglected under high short-term pressure. Solution: regular monitoring and reporting of risk.\n**Deja vu:** the same set of risks raised for each project leads to complacency. Solution: involve the right people and mitigate only risks deemed important.\n**Key risks are being missed:** usually due to involvement of inexperienced people. Solution: involve appropriate people and train them.\n**Stakeholder churn:** stakeholders change over time and new risks may pop up. Risk analysis is an **ongoing, iterative activity**."
          }
        ],
        "subsections": [
          {
            "id": "1.3 Intro",
            "title": "Introduction",
            "content": "**Risk-based testing** involves the identification, assessment, monitoring and mitigation of risks to drive testing. These risks are identified by diverse stakeholders and can be used to select and prioritize tests. **The higher the risk level, the earlier the testing should begin**, and the more intense and prolonged the test effort should be."
          },
          {
            "id": "1.3.1",
            "title": "Testing as a Risk Mitigation Activity",
            "content": "A **product risk** is a potential situation where quality problems may exist in a product. When tests reveal defects, testing has helped mitigate product risk. The test manager is also actively involved in **project risk management**, focusing on project risks related to quality assurance (e.g., ambiguous requirements, insufficient test environments).\n\nWhen tests do not find defects, testing indicates that the product risk level is lower than expected.\n\nRisk-based testing follows the generic risk management process:\n**Risk analysis** = risk identification + risk assessment\n**Risk control** = risk monitoring + risk mitigation\n\nThese main activities are logically organized in sequential order, but they can overlap.\n\n**To be most effective, risk analysis should include diverse stakeholders.** As a principal stakeholder, the test manager should understand and monitor these activities and be able to moderate them.\n\n**Test monitoring should include risk monitoring.** In addition to monitoring the evolution of known quality risks, it should include analyzing any new quality risks and adjusting the risk register.\n\nRisk mitigation is distributed over several test activities: quality risk analysis results are used in **test planning** to focus testing on correct areas; in **test analysis**, risk levels guide selection of test conditions; in **test execution**, risks-based prioritization governs the sequence."
          },
          {
            "id": "1.3.2",
            "title": "Identification of Quality Risks",
            "content": "The task of the test manager is to gather the risks from the stakeholders. Stakeholders can identify quality risks through one or more of the following techniques:\n**Expert interviews**\n**Independent assessments**\n**Retrospectives**\n**Risk workshops**\n**Brainstorming**\n**Checklists**\n**Referring to past experience**\n\nBy involving the broadest possible sample of stakeholders, the risk identification process often identifies most of the significant product risks. The list of participating stakeholders should be comprehensive and **agreed with the project manager**. **Risk identification that misses key stakeholders can be very problematic.** Stakeholders who cannot participate should at least be able to delegate; a **kick-off meeting** can reveal missing stakeholders.\n\n**Risk is not uniformly distributed** within the test objects - customer-facing components may have very different risks from the administration components.\n\nRisk identification often produces **by-products** (issues that are not product risks), e.g., questions about the product or project, or problems in requirements and design documents. **Project risks are often identified as a by-product but are NOT the focus of risk-based testing.**"
          },
          {
            "id": "1.3.3",
            "title": "Quality Risk Assessment",
            "content": "**Quality risk assessment** includes categorization of risks by type (product risk or project risk) and by quality characteristics impacted. Determining the risk level involves assessing both **risk likelihood** and **risk impact**.\n\n**Factors influencing risk likelihood:**\n**Complexity of technology, tools, or system architecture**\n**Maturity of the organization**\n**Personnel issues** (skills, availability, motivation or autonomous working, incl. knowledge of the SDLC in use)\n**Conflict within the team**\n**Contractual problems with suppliers**\n**Geographically distributed teams**\n**Weak managerial or technical leadership**\n**Time, resource, budget, and management pressure**\n**Lack of early quality assurance activities**\n**High change rates** of the test basis, product, or personnel\n\n**Factors influencing risk impact:**\n**Frequency of use** of the affected feature\n**Criticality of the affected feature**\n**Criticality of the affected business goal**\n**Damage to reputation**\n**Loss of business income**\n**Potential financial, ecological or social losses, or liability**\n**Civil or criminal legal sanctions**\n**Interfacing and integration issues**\n**Lack of reasonable workarounds**\n**Safety needs**\n\nThe test manager combines risk likelihood and risk impact to determine the **risk level**.\n\nIf based on extensive, statistically valid risk data: **quantitative assessment** (e.g., likelihood as a percentage × impact as an amount). Typically: **qualitative assessment** on ordinal scales (very high … very low), combined through a **risk matrix** into an aggregate risk level that is a qualitative, relative rating."
          },
          {
            "id": "1.3.4",
            "title": "Quality Risk Mitigation Through Appropriate Testing",
            "content": "In software development, **testing is the most important quality risk mitigation activity**. Other possible measures include: contingency plan (workarounds), risk transfer to a third party, or risk acceptance.\n\n**The time and effort associated with developing and executing a test should be proportional to the risk level.** Testing for higher risk levels should start early and use more rigorous test techniques.\n\nContextual factors to analyze:\n**The test items:** different test items may have different levels of the same risk type.\n**The quality characteristics:** risks affecting specific quality characteristics should be mitigated by associated test types.\n**The test levels and test types:** certain risks may only be tested dynamically; others by static testing.\n**The SDLC:** test activities have their own specific entry criteria.\n**The test team:** **the most qualified people should test the test items with the highest risk levels.**\n**The regulatory requirements:** some safety standards prescribe the test techniques and required coverage.\n\nTesting every test item as early as possible mitigates the risk of finding critical defects late (higher internal failure costs and delays).\n\nThe risk level should also influence quality control decisions: **reviews of work products** (e.g., test cases), the **level of independence** of testing, and the **extent of regression testing**.\n\nDuring test monitoring and control, RBT allows reporting test progress in terms of **residual risk level**, supporting release decisions.\n\n**Prioritization strategies (during test implementation/execution):**\n**Depth-first:** tests prioritized in strict descending order of risk levels - mitigates highest level risks as early as possible.\n**Breadth-first:** at least one test for each risk assigned highest priority - appropriate when stakeholders want an overall quality view as early as possible.\n\nIn practice, testing often **starts depth-first** and, as time becomes limited, **switches to breadth-first**. If time runs out before all planned tests are run, RBT supports a justified recommendation to **extend testing or accept the remaining risk.**"
          },
          {
            "id": "1.3.5",
            "title": "Techniques for Risk-Based Testing",
            "content": "The suitability of a technique depends on project, process, and product considerations.\n\n**Heavyweight techniques** (very often used for safety-critical systems; formal, defined procedures, detailed documentation, broad stakeholder groups, detailed likelihood/impact factors and mathematical formulas):\n**Hazard analysis:** identifies the hazards that underlie each risk.\n**Cost of exposure:** determines for each quality risk item the likelihood of failure, cost of a loss, and cost of testing.\n**Failure mode and effect analysis (FMEA)** and its variants: identifies quality risks, their potential causes and likely effects; assigns severity, priority, and detection rates.\n**Fault tree analysis:** relates potential failures to defects to root causes.\n\n**Lightweight techniques** (usually for non-safety-critical applications; less thorough, less effort, narrower stakeholder group, risk factors usually reduced to impact and likelihood on an ordinal scale):\n**Systematic Software Testing (SST)** (Craig and Jaskiel, 2002): **can only be used when requirements specifications are provided.**\n**Pragmatic Risk Analysis and Management (PRAM)** (Black, 2009): **can function entirely based on stakeholder input.** No specs needed.\n**Product Risk Management (PRISMA)** (van Veenendaal, 2012): uses requirements/specs as input but **can function entirely based on stakeholder input.**"
          },
          {
            "id": "1.3.6",
            "title": "Success Metrics and Difficulties Associated with Risk-Based Testing",
            "content": "In a retrospective, the test team should measure the extent to which they realized the benefits of risk-based testing:\n\nWere the relevant stakeholders involved or represented in the risk analysis?\nWas the involvement of the stakeholders in risk analysis appropriate?\nIf there have been critical incidents in production indicating escaped critical defects, have they been resolved?\nWere most high-priority defects found early in test execution?\nWas the test team able to explain the test results to stakeholders in terms of risk?\nDid the skipped tests have a lower level of associated risk than those executed?\n\nSuccessful RBT results in an affirmative answer to all these questions. In the long term, process improvement goals for success metrics should be set.\n\n**Managing risk often encounters unexpected difficulties:**\n**Difficulty in assessing the risk level:** estimating risk impact and likelihood can be very difficult. Solution: use historical data and ask key stakeholders.\n**Keen beginnings:** setting up and maintaining RBT is often neglected under high short-term pressure. Solution: regular monitoring and reporting of risk.\n**Deja vu:** the same set of risks raised for each project leads to complacency. Solution: involve the right people; mitigate only risks deemed important.\n**Key risks are being missed:** usually due to involvement of inexperienced or inappropriate people. Solution: involve appropriate people and train them.\n**Stakeholder churn:** stakeholders may change over time and new risks may pop up. **Risk analysis is an ongoing, iterative activity** - not performed only once at the beginning."
          }
        ]
      },
      {
        "id": "1.4",
        "title": "The Project Test Strategy",
        "los": [
          "TM-1.4.1 (K2) Explain typical choices for a test approach",
          "TM-1.4.2 (K4) Analyze an organizational test strategy and the project context to select the appropriate test approach",
          "TM-1.4.3 (K3) Use the S.M.A.R.T. goal methodology to define measurable test objectives and exit criteria"
        ],
        "loAnswers": [
          {
            "id": "TM-1.4.1",
            "q": "Explain typical choices for a test approach",
            "a": "The **project test strategy** guides all testing activities within a project. Key decisions include the selection of:\n**Test levels** (component, integration, system, acceptance)\n**Test types** (functional, non-functional, black-box, white-box)\n**Test techniques** (equivalence partitioning, boundary value analysis, etc.)\n\n**Selecting and combining test levels, test types and test techniques is critical** to an effective project testing strategy.\n\nIn theory any test type can be performed at any test level with any technique; in practice the selection and combination strongly affects **effectiveness and efficiency** (e.g., maintainability via static analysis/code review; performance efficiency via scripted system tests; usefulness via collaboratively developed manual acceptance tests)."
          },
          {
            "id": "TM-1.4.2",
            "q": "Analyze an organizational test strategy and the project context to select the appropriate test approach",
            "a": "To choose the appropriate test approach, the following factors must be analyzed:\n\n**Domain:** domain-specific regulations and standards may change the rigor of testing and documentation required.\n**Organizational goals and overarching quality characteristics:** goals such as demonstrating value of testing or increasing test automation degree.\n**The project goals and type of project:** budget, time, quality constraints, and risks.\n**Test resources:** constraints regarding tools, infrastructure, technology, and available staff.\n**The software development lifecycle model:** continuous integration requires more automated testing than waterfall.\n**Interfaces with other systems:** aligning testing with other teams for system integration testing.\n**Availability of test data:** constraints on anonymized test data or difficult-to-provide test data."
          },
          {
            "id": "TM-1.4.3",
            "q": "Use the S.M.A.R.T. goal methodology to define measurable test objectives and exit criteria",
            "a": "Test objectives must be **S.M.A.R.T.**:\n**S = specific:** A project test objective should be clear and unambiguous.\n**M = measurable:** It should be quantifiable with specific criteria for measuring progress.\n**A = achievable:** It should be feasible considering the available resources, timeframe and capabilities.\n**R = relevant:** It should be aligned with the overall project objectives.\n**T = timely:** It should have a specific timeframe and a defined deadline for completion.\n\n**Syllabus examples of project test objectives:** reaching the specified exit criteria within the timeframe; meeting the organization's quality goals; complying with industry rules and regulations; data available to authorized users only; checking functional completeness/correctness, performance, efficiency, portability and security of data migration; increasing test automation by a defined percentage; refactoring code without introducing new defects; proving security of interfaces; checking usability of a UI."
          }
        ],
        "subsections": [
          {
            "id": "1.4 Intro",
            "title": "Introduction",
            "content": "The **organizational test strategy is taken as given** in this syllabus (its development is covered by ISO/IEC/IEEE 29119-3, the Expert Level Test Management and Agile Test Leadership at Scale syllabi). If it does not exist or is incomplete, test management must clarify the missing details with relevant stakeholders.\n\nA **project test strategy** (called \"test strategy\" in ISO/IEC/IEEE 29119-3) describes the approach to testing in a specific context so that the organization's objectives can be met. A test strategy may also exist for a single test level or test type.\n\nThe project test strategy is the **main outcome of test planning** and is typically documented in a test plan or other documents. Documentation is recommended but not necessarily as a formal test plan. In sequential models it is usually documented, preferably in the test plan; documentation is also often required by contracts, regulators, or laws."
          },
          {
            "id": "1.4.1",
            "title": "Choosing a Test Approach",
            "content": "The **project test strategy** guides all testing activities within a project and details objectives, resources, schedules, and responsibilities. It must be tailored to the project. Key decisions include the selection of **test levels, test types, and test techniques** for static and dynamic testing and other test practices (e.g., scripted testing, manual testing, back-to-back testing).\n\nIn theory, all test types can be performed at any test level, and any test technique can be applied to any test type at any test level. In practice, the appropriate selection and combination of these choices have a significant impact on the effectiveness and efficiency of testing.\n\nExamples: code maintainability is often evaluated more effectively by **static analysis or code review**; performance efficiency by **scripted system tests**; usefulness of functionality by **collaboratively developed manual acceptance tests** with users.\n\n**Selecting and combining test levels, test types and test techniques is therefore critical to an effective project testing strategy.**"
          },
          {
            "id": "1.4.2",
            "title": "Analyzing the Organizational Test Strategy, Project Context and Other Aspects",
            "content": "To choose the appropriate test approach, the following factors typically must be analyzed:\n\n**Domain:** Any domain-specific regulations, standards and practices may change the rigor of testing, the documentation required, as well as its level of detail.\n\n**Organizational goals and overarching quality characteristics:** Goals can include demonstrating value of testing, increasing test automation degree, or improving test process maturity.\n\n**The project goals and type of project:** Project goals concerning budget, time, and quality, and whether it is customer-specific versus market-oriented product development.\n\n**Test resources:** Any constraints regarding the availability of test tools, test infrastructure, technology, and available testing staff and their skills.\n\n**The software development lifecycle model:** A software lifecycle with continuous integration requires more automated testing than one-off waterfall development.\n\n**Interfaces with other systems:** Aligning testing with other teams or projects and selecting appropriate test levels especially for system integration testing.\n\n**Availability of test data:** Constraints on anonymized test data from production, or creation of specific test data that may be difficult to provide.\n\nThe test manager determines which combination of test techniques, test levels and test types best satisfies the organizational test strategy, the project context, and additional factors or constraints."
          },
          {
            "id": "1.4.3",
            "title": "Definition of Test Objectives",
            "content": "A test plan should be defined for each test project and contain, among other aspects, the **test scope, the test objectives, and the exit criteria.** Test plans can exist at release level (project/master test plan), per test level, per quality characteristic (e.g., security or performance test plan), and, in Agile and hybrid projects, per **iteration**.\n\nProject test objectives and exit criteria can be defined using the **S.M.A.R.T.** goal methodology:\n\n**S = specific:** A project test objective and exit criterion should be clear and unambiguous.\n**M = measurable:** It should be quantifiable and have specific criteria for measuring progress to determine whether it has been reached.\n**A = achievable:** It should be feasible considering the available resources, timeframe and capabilities.\n**R = relevant:** It should be aligned with the overall project objectives.\n**T = timely:** It should have a specific timeframe and a defined deadline for completion.\n\n**Examples of project test objectives:**\n• Reaching the **specified exit criteria** within the defined timeframe\n• Meeting the **quality goals** of the organization (e.g., KPI for the number of customer claims)\n• Complying with **rules and regulations** of the specific industry\n• Ensuring the **availability of data to authorized users only** (e.g., by access rights)\n• Checking the **functional completeness, functional correctness, performance, efficiency, portability and security of data migration**\n• Enhancing the level of **test automation** (e.g., for regression or performance tests) by a defined percentage\n• **Refactoring code** successfully and showing it has not introduced new defects (proven by a regression test)\n• Proving the **security of interfaces** (e.g., validating XML messages against their XML Schema Definition)\n• Checking the **usability of a user interface** (e.g., time to complete a task in an online shop)\n\nBesides counting and measuring, **assessment of the quality level by domain experts and stakeholders** should be considered. Multiple test environments may be needed and may not all be available at the same time — consider this when formulating **achievable** objectives and exit criteria."
          }
        ]
      },
      {
        "id": "1.5",
        "title": "Improving the Test Process",
        "los": [
          "TM-1.5.1 (K2) Explain how to use the IDEAL model for test process improvement on a given project",
          "TM-1.5.2 (K2) Summarize the model-based improvement approach to test process improvement and understand how to apply it on a project context",
          "TM-1.5.3 (K2) Summarize the analytical-based improvement approach to test process improvement and understand how to apply it on a project context",
          "TM-1.5.4 (K3) Implement a project or iteration retrospective to evaluate test processes and discover testing areas to improve"
        ],
        "loAnswers": [
          {
            "id": "TM-1.5.1",
            "q": "Explain how to use the IDEAL model for test process improvement on a given project",
            "a": "**IDEAL** stands for **Initiating, Diagnosing, Establishing, Acting and Learning**. Based on similar ideas as the PDCA cycle.\n\nAlthough IDEAL was originally defined for organizational-level improvement, **it can also be applied at a project or Agile team level.**\n\n**Initiating:** objectives and scope of the process improvements are agreed upon by the stakeholders.\n**Diagnosing:** the current test process is assessed to identify possible improvements (model-based or analytical-based).\n**Establishing:** a **test process improvement plan** is created. Improvements should be **prioritized** based on ROI, risks, alignment with strategies.\n**Acting:** the test process improvement plan is implemented. Includes training and piloting of changed processes and their full deployment.\n**Learning:** having fully deployed improvements, verify which benefits were received. Act on this information. Only thereafter start the next improvement cycle."
          },
          {
            "id": "TM-1.5.2",
            "q": "Summarize the model-based improvement approach to test process improvement and understand how to apply it on a project context",
            "a": "Model-based improvement uses a **test improvement model** based on best practices in testing, organizing improvement in a stepwise manner.\n\n**Test Maturity Model integration (TMMi):**\nComposed of **five maturity levels**. Each level (except TMMi level 1) contains test process areas and improvement goals.\nCan be applied at BOTH **organizational AND project level.**\nA specific guideline exists: **TMMi in the Agile world** for Agile software development.\n\n**TPI NEXT:**\nDefines **16 key areas**, each covering a specific aspect of the test process.\n**Four maturity levels** defined for each key area.\nSpecific checkpoints to assess each key area at each maturity level.\nAssessment results visualized by means of a **maturity matrix.**\n\n**Key point: Model-based improvement CAN be applied at project level**, not just organizational level."
          },
          {
            "id": "TM-1.5.3",
            "q": "Summarize the analytical-based improvement approach to test process improvement and understand how to apply it on a project context",
            "a": "Analytical approaches **identify problems based on data from the project or team itself.** Appropriate improvements are derived from an analysis of these problems.\n\n**Root cause analysis:** studies problems to identify their root causes. Use **cause-effect diagrams (Ishikawa/fishbone)** to identify root causes.\n\n**Analysis using measures, metrics, and indicators:** used quantitatively to assess how well the test process is performed. Key attributes: **effectiveness, efficiency, and predictability.**\n\n**The GQM (Goal-Question-Metric) approach:** provides a framework to define and analyze metrics.\n**Goal:** defines a quality aspect of an object that needs to be measured.\n**Questions:** define the quality aspect from the stakeholders viewpoint.\n**Metrics:** provide the necessary information to answer the questions."
          },
          {
            "id": "TM-1.5.4",
            "q": "Implement a project or iteration retrospective to evaluate test processes and discover testing areas to improve",
            "a": "**Retrospectives** are meetings in which a team reviews its methods and collaboration, captures lessons learned, and decides on changes and actions to achieve improvements.\n\nA typical retrospective consists of the following steps:\n\n**1. Introduction:** goal and agenda reviewed; atmosphere of mutual trust created.\n\n**2. Collect data:** Qualitative data (timeline of key events). Quantitative data: **test progress, defect detection, test effectiveness, test efficiency, and predictability.**\n\n**3. Derive improvements:** collected data is analyzed to understand the current situation and generate improvement ideas. **Root cause analysis** can be applied.\n\n**4. Decide on improvement actions:** actions are derived and prioritized. An improvement plan and responsibilities are defined.\n\n**5. Close retrospective:** the retrospective itself is reviewed.\n\nIt is important to **appropriately document the results.** In sequential models, retrospectives are part of test completion; in Agile, they are held at the end of each iteration."
          }
        ],
        "subsections": [
          {
            "id": "1.5 Intro",
            "title": "Introduction",
            "content": "Testing is an important part of software development and often accounts for at least **30-40% of the total project costs.** There is a need to optimize the **effectiveness and efficiency** of testing as well as a need to improve test processes accordingly.\n\nLearning from best practices and one's own errors makes it possible to improve the test process.\n\n**An improvement process at an organizational level is typically more useful** than an improvement process at a project or team level. However, it is also possible and beneficial to apply process improvement at a project or team level, **tailored to the needs of the project or team.**\n\nA test improvement can be initiated, for example, by:\nDissatisfaction with the results of current tests\nUnexpected defects\nChanging circumstances\nA benchmark result\nLack of communication\n\nThe techniques described apply to both sequential and Agile/incremental development models."
          },
          {
            "id": "1.5.1",
            "title": "The Test Improvement Process (IDEAL)",
            "content": "The **IDEAL model** is based on similar ideas as the well-known plan-do-check-act (PDCA) cycle. IDEAL stands for **Initiating, Diagnosing, Establishing, Acting and Learning.**\n\nAlthough IDEAL was originally defined for organizational-level improvement, **it can also be applied at a project or Agile team level.** The main difference is the **initiating** phase, which is much smaller at project/team level; diagnosing (e.g., through a retrospective) and establishing a plan are also smaller.\n\n**Initiating the Improvement Process**\nAt the start of the improvement process, the objectives and scope of the process improvements are agreed upon by the stakeholders.\n\n**Diagnosing the Current Situation**\nThe current test process is assessed to identify possible improvements (model-based or analytical-based).\n\n**Establishing a Test Process Improvement Plan**\nA test process improvement plan is created (formal, or highly informal and lightweight depending on context). The list of improvements should be **prioritized** based on ROI, risks, alignment with strategies, and measurable benefits.\n\n**Acting to Implement Test Process Improvement**\nThe test process improvement plan is implemented. Includes training and piloting of changed processes and their full deployment.\n\n**Learning from the Improvement Program**\nHaving fully deployed improvements, verify which benefits were received. Act on this information. Only thereafter start the next improvement cycle."
          },
          {
            "id": "1.5.2",
            "title": "Model-Based Test Process Improvement",
            "content": "One premise for model-based improvement is that **the product quality is highly influenced by the quality of the processes being used** (a premise of both model-based and analytical-based improvement). Test improvement models are based on best practices and organize improvement in a **stepwise** manner.\n\n**Test Maturity Model integration (TMMi)**\nComposed of **five maturity levels.** Each maturity level (except level 1) contains test process areas and improvement goals, plus practices, sub-practices and examples. Initially developed to complement CMMI®, today widely used independently.\n\n**Key points:**\n**Model-based improvement CAN be applied on a project level** — focusing on project-level process areas (e.g., test planning, test design) and largely omitting organizational ones (e.g., test policy, test organization), or tailoring them.\nFor Agile projects: use TMMi with the **TMMi in the Agile world guideline** for project-relevant process areas.\n\n**TPI NEXT**\nDefines **16 key areas**, each covering a specific aspect of the test process (e.g., test strategy, test metrics, test tools and test environment). **Four maturity levels** are defined for each of the 16 key areas. Specific checkpoints are defined to assess each key area. Assessment results are visualized by means of a **maturity matrix.**"
          },
          {
            "id": "1.5.3",
            "title": "Analytical-Based Test Process Improvement Approach",
            "content": "Analytical approaches **identify problems based on data from the project or team itself.** Appropriate improvements can be derived from an analysis of these problems. (Model-based approaches compare against **external best practices**.) Analytical approaches can be combined with model-based ones to verify results and provide diversity.\n\n**Examples of analytical approaches:** root cause analysis; analysis using measures, metrics and indicators; the GQM approach.\n\n**Root cause analysis:** Studies problems to identify their root causes. A possible procedure: select an appropriate set of defects, identify clusters, and use **cause-effect diagrams (Ishikawa or fishbone diagrams)** to identify root causes of important defect clusters.\n\n**Analysis using measures, metrics, and indicators:** Used quantitatively to assess how well the test process is performed. Key attributes: **effectiveness, efficiency, and predictability.**\n\n**The GQM (Goal-Question-Metric) approach:** Provides a framework to define and analyze metrics tailored to stakeholder information needs.\n**Measurement goals** define a quality aspect of an object that needs to be measured.\n**Questions** define the quality aspect from the stakeholders viewpoint.\n**Metrics** provide the necessary information to answer the questions."
          },
          {
            "id": "1.5.4",
            "title": "Retrospectives",
            "content": "**Retrospectives** are meetings in which a team reviews its methods and collaboration, captures lessons learned (good and bad), and decides on changes and actions to achieve improvements.\n\nRetrospectives are used in both sequential development models and **Agile software development.** In sequential models they are **part of test completion**; in Agile they are generally held at the **end of each iteration.** Retrospectives are performed by the **entire team** (whole-team approach); dedicated retrospectives are sometimes needed for testing issues.\n\n**A typical retrospective consists of the following steps:**\n\n**Introduction:** The goal and agenda are reviewed; an atmosphere of **mutual trust** is created so that problems can be discussed without placing blame.\n\n**Collect data:** Qualitative data (timeline of key events). Quantitative data: **test progress, defect detection, test effectiveness, test efficiency, and predictability.**\n\n**Derive improvements:** The collected data is analyzed to understand the current situation and generate improvement ideas. **Root cause analysis** can be applied; brainstorming sessions held to generate ideas.\n\n**Decide on improvement actions:** Actions are derived and prioritized. An improvement plan and responsibilities are defined. Goals and **metrics to evaluate the impact** are defined. Implementing **too many improvements at once** is difficult to manage.\n\n**Close retrospective:** The retrospective itself is reviewed to identify strengths and improvements; continuous improvement applies to the retrospective too.\n\n**Important:** It is important to **appropriately document the results** of a retrospective."
          }
        ]
      },
      {
        "id": "1.6",
        "title": "Test Tools",
        "los": [
          "TM-1.6.1 (K2) Summarize the best practices for tool introduction",
          "TM-1.6.2 (K2) Explain the impact of different technical and business aspects when deciding on a tool type",
          "TM-1.6.3 (K4) Analyze a given situation to create a plan for tool selection, covering risks, costs, and benefits",
          "TM-1.6.4 (K2) Differentiate among the stages of the tool lifecycle",
          "TM-1.6.5 (K2) Give examples for metric collection and evaluation by using tools"
        ],
        "loAnswers": [
          {
            "id": "TM-1.6.1",
            "q": "Summarize the best practices for tool introduction",
            "a": "**Generic good practices when evaluating and selecting a test tool:**\nIdentify opportunities for process improvement with the support of appropriate tools\nUnderstand the technologies used and select a compatible tool\nEvaluate the tool against **clear requirements and objective criteria**\nEvaluate the vendor (commercial) or evaluate support (open-source)\nIdentify internal requirements for **coaching, mentoring, or training**\nConsider pros and cons of various **licensing models**\n**As a final step, perform a proof-of-concept evaluation**\n\n**Generic good practices in adoption and roll out:**\nRun a **pilot project** to validate selection criteria\nAdapt processes to fit with the use of the tool\n**Define guidelines** for the use of the tool\nProvide **training, coaching, and mentoring** for tool users\nRoll out the tool to the organization **in increments**\nImplement a way to gather information from actual use of the tool\nDefine the **ownership of the tool**"
          },
          {
            "id": "TM-1.6.2",
            "q": "Explain the impact of different technical and business aspects when deciding on a tool type",
            "a": "Multiple factors impact the decision regarding implementation and usage of a tool:\n\n**Regulations and security:** Organizations developing safety-critical or mission-critical software may prefer commercial tools as they more often meet required standards.\n\n**Financial aspects:** Open-source tools usually come at **lower initial cost.** Commercial tools may have a one-time purchase price plus **recurring license costs.** **All tools may have high maintenance and support costs.**\n\n**Stakeholder requirements:** Important to gather requirements from all stakeholders. **Custom tools can be the best choice to meet all individual requirements.**\n\n**Existing software landscape and tool strategy:** The existing composition of tools must be evaluated as there may be **preferred or locked vendors**, integrated systems with dependencies, or a special full-service support model."
          },
          {
            "id": "TM-1.6.3",
            "q": "Analyze a given situation to create a plan for tool selection, covering risks, costs, and benefits",
            "a": "A prospective tool must be considered from different viewpoints:\n**For senior management:** a **positive ROI is required.**\n**For the support and operations team:** a limited, but necessary number of tools preferred.\n**For the project leads:** the tool must add **measurable value** to the project or organization.\n**For the people who use the tool:** **usability is very important** (support for tasks, learnability, operability).\n**For the operational staff:** **maintainability is important.**\n\n**ROI = (Benefits - Costs) / Costs x 100%**\n\nNon-recurring costs: defining requirements, evaluating and selecting tool, proof of concept, purchasing/developing, initial training, integrating the tool.\nRecurring costs: **recurring licensing and support fees, maintenance costs, ongoing training costs.**\n\n**Opportunity costs** must also be considered.\n\n**ROI risks:** immaturity of the organization can lead to inefficient use of the tool; changes in the vendor's maintenance policy; higher costs or lower benefit than expected."
          },
          {
            "id": "TM-1.6.4",
            "q": "Differentiate among the stages of the tool lifecycle",
            "a": "There are **four different stages** in the lifecycle of a tool. **A tool administrator must be appointed**:\n\n**Acquisition:** A decision has been made to select a tool. A **tool owner** needs to be assigned. Making naming convention and storage decisions up front can make a significant difference in the **eventual ROI of the tool.**\n\n**Support and maintenance:** The tool owner is accountable for maintaining the tool. Decisions on **backup and restoration** of artifacts are required.\n\n**Evolution:** The environment, business needs, or vendor decisions can require changes to the tool. The more complex an operating environment, the easier a change can disrupt its use.\n\n**Retirement:** At the end of its lifetime, the tool should be retired. Data must be **preserved and/or archived.**"
          },
          {
            "id": "TM-1.6.5",
            "q": "Give examples for metric collection and evaluation by using tools",
            "a": "Objective metrics from tools are designed and collected based on the needs of the test team. Test tools mostly capture **valuable real-time data** and reduce data collection efforts.\n\n**Examples of metrics from different tools:**\n**Test management tools:** metrics related to available test items, tests, planned tests, and current/passed test execution status (passed, failed, skipped, blocked, planned).\n**Requirements management tools:** traceability regarding **requirements coverage** by passed and failed test cases.\n**Defect management tools:** defect information such as **status, severity, priority and defect density.** Also: defect detection percentage, **test levels at which defects are introduced and detected**, defect lead time.\n**Static analysis tools:** metrics related to **code complexity.**\n**Performance testing tools:** **response times and failure rates** under peak loads.\n**Code coverage tools:** which parts of the test object have been **exercised by testing.**"
          }
        ],
        "subsections": [
          {
            "id": "1.6 Intro",
            "title": "Introduction",
            "content": "There are **three types of business tools:**\n• **Commercial tools**\n• **Open-source tools**\n• **Custom tools**\n\nWhen selecting a business tool, all organizational and stakeholder requirements and regulations must be considered. There are also technical tools such as test automation tools and test management tools.\n\nA test manager may be involved in, foster, or facilitate tool introduction, and is typically responsible for a dedicated test tool or any testing-related tool (e.g., requirements management, defect management, or monitoring tool)."
          },
          {
            "id": "1.6.1",
            "title": "Good Practices for Tool Introduction",
            "content": "**Generic good practices when evaluating and selecting a test tool:**\nIdentify opportunities for process improvement with the support of appropriate tools\nUnderstand the technologies used and select a compatible tool\nUnderstand how a tool is technically and organizationally integrated into the SDLC\nEvaluate the tool against **clear requirements and objective criteria**\nEvaluate the vendor (commercial) or evaluate support (open-source)\nIdentify internal requirements for **coaching, mentoring, or training**\nConsider pros and cons of various **licensing models**\n**As a final step, perform a proof-of-concept evaluation**\n\n**Generic good practices in adoption and roll out:**\nRun a **pilot project** to validate selection criteria\nAdapt and improve processes to fit with the use of the tool (and adapt the tool to existing processes, if necessary)\n**Define guidelines** for the use of the tool\nProvide **training, coaching, and mentoring** for tool users\nRoll out the tool **in increments**\nImplement a way to **gather information from actual use** of the tool for further improvements\nDefine the **ownership of the tool**"
          },
          {
            "id": "1.6.2",
            "title": "Technical and Business Aspects for Tool Decisions",
            "content": "Multiple factors impact the decision regarding implementation and usage of a tool:\n\n**Regulations and security:** Organizations developing safety-critical or mission-critical software, or subject to regulatory compliance, may prefer commercial tools as they more often meet required standards and often possess appropriate **certification.**\n\n**Financial aspects:** Open-source tools usually come at **lower initial cost.** Commercial tools may have a one-time purchase price plus **recurring license costs.** The initial cost of a custom tool is difficult to determine. Costs for **training and maintenance over the tool's lifetime** must also be considered. **All tools may have high maintenance and support costs.**\n\n**Stakeholder requirements:** Important to gather requirements from all stakeholders. **Custom tools can be the best choice to meet all individual requirements** and in instances where no other tool provides the required functionality.\n\n**Existing software landscape and tool strategy:** The existing composition of tools must be evaluated as there may be **preferred or locked vendors**, integrated systems with dependencies, or a special full-service support model."
          },
          {
            "id": "1.6.3",
            "title": "Selection Process Considerations and Return on Investment Evaluation",
            "content": "Test tools can be a **long-term investment**. A prospective tool must be considered from different viewpoints:\n\n**For the senior management:** a **positive ROI is required.**\n**For the support and operations team:** a limited, but necessary number of tools is preferred.\n**For the project leads:** the tool must add **measurable value** to the project or organization.\n**For the people who use the tool:** **usability is very important.** Usability includes support for given tasks, **learnability, and operability.**\n**For the operational staff:** **maintainability is important.**\n\nAll tools should ensure a **positive ROI**; the **test manager** is responsible for calculating and evaluating it (in Agile, possibly the whole team). A **cost-benefit analysis** should be done before acquiring or building a tool.\n\n**ROI formula: ROI = (Benefits - Costs) / Costs x 100%**\n\n**Non-recurring costs:** defining tool requirements, evaluating and selecting tool and vendor, proof of concept, purchasing/adapting/developing the tool, **defining guidelines for tool usage**, initial training, integrating the tool, procuring hardware/software.\n\n**Recurring costs:** recurring licensing and support fees, maintenance costs, ongoing training costs, porting the tool to different environments.\n\n**Opportunity costs:** time spent evaluating, administering, training and using the tool could have been spent on actual test tasks.\n\n**ROI risks:** immaturity of the organization can lead to inefficient use; changes in vendor maintenance policy; higher costs or lower benefit than expected.\n\n**Benefits:** reduction of manual repetitive work, speed-up of test cycle-time, saving test execution costs, **increased coverage, reduction in human error, quicker access to information.**\n\nA test organization rarely uses a single tool: total ROI is a mix of all tools. A **long-term tool strategy** covering risks, costs, and benefits is advisable."
          },
          {
            "id": "1.6.4",
            "title": "Tool Lifecycle",
            "content": "There are **four different stages** in the lifecycle of a tool. A **tool administrator must be appointed** to ensure activities are defined, carried out and managed:\n\n**Acquisition:** A decision has been made to select a tool. A **tool owner** needs to be assigned. This person makes decisions on naming conventions and storage of work products. Making these decisions up front can make a significant difference in the **eventual ROI of the tool.**\n\n**Support and maintenance:** The tool owner is accountable for maintaining the tool; maintenance activities lie with the tool administrator or a dedicated tools group. Interoperability (data interchange, cooperation) must be considered. Decisions on **backup and restoration** of artifacts related to the tool are required.\n\n**Evolution:** As time goes on, the environment, business needs, or vendor decisions can require changes to the tool. The more complex an operating environment becomes for a tool, the easier a change can **disrupt its use.**\n\n**Retirement:** At the end of its lifetime, the tool should be retired. In most cases the functionality supplied by the tool will be replaced and **data must be preserved and/or archived.** Retirement may be a vendor decision or because the benefits of a new tool exceed its costs and risks."
          },
          {
            "id": "1.6.5",
            "title": "Tool Metrics",
            "content": "Objective metrics from tools are designed and collected based on the needs of the test team and stakeholders. Test tools mostly capture **valuable real-time data** and reduce data collection efforts.\n\n**Examples of metrics from different tools:**\n**Test management tools:** metrics related to available test items, tests, planned tests, and current/passed test execution status (e.g., passed, failed, skipped, blocked or planned).\n**Requirements management tools:** traceability regarding **requirements coverage** by passed and failed test cases.\n**Defect management tools:** defect information such as **status, severity, priority and defect density** of test items. Also: defect detection percentage, **test levels at which defects are introduced and detected**, defect lead time.\n**Static analysis tools:** metrics related to **code complexity.**\n**Performance testing tools:** **response times and failure rates** under peak loads.\n**Code coverage tools:** which parts of the test object have been **exercised by testing.**\n**Tools monitoring themselves:** the quality of the test process can be measured (e.g., number of defects found with and without tools, requirements coverage).\n**Test efficiency:** e.g., duration of test execution and number of executed tests."
          }
        ]
      }
    ]
  },
  {
    "ch": 2,
    "chTitle": "Managing the Product",
    "time": "390 min",
    "color": "#1D9E75",
    "lightColor": "#E1F5EE",
    "keywords": "anomaly, defect, defect report, defect workflow, failure, metric, test estimation, test objective, test progress",
    "domainKeywords": "planning poker, three-point estimation, Wideband Delphi",
    "sections": [
      {
        "id": "2.1",
        "title": "Test Metrics",
        "los": [
          "TM-2.1.1 (K2) Give examples of metrics to achieve the test objectives",
          "TM-2.1.2 (K2) Explain how to control test progress using test metrics",
          "TM-2.1.3 (K4) Analyze test results to create test reports that empower stakeholders to make decisions"
        ],
        "loAnswers": [
          {
            "id": "TM-2.1.1",
            "q": "Give examples of metrics to achieve the test objectives",
            "a": "**Categories:** project metrics (progress vs exit criteria, e.g., % tests executed/passed/failed), product metrics (product attributes vs user quality expectations), process metrics (capability and effectiveness of the testing process).\n\nMetrics are defined during **test planning** to match the test objectives, and each must be **defined, measured, monitored and reported.**\n\n**Examples (Table 2):**\n• Requirements coverage — monitoring/control and completion\n• Product risk coverage — monitoring/control and completion\n• Code coverage — completion\n• Actual vs planned estimation (hours) — monitoring/control\n• % executed test cases per status vs planned — both\n• Accumulated resolved vs accumulated defects — monitoring/control\n• Actual vs planned automated test cases — completion\n• Actual vs planned cost of testing — completion\n\nTest effectiveness: e.g., **defect detection percentage (DDP).**"
          },
          {
            "id": "TM-2.1.2",
            "q": "Explain how to control test progress using test metrics",
            "a": "Test metrics show **how far testing has progressed** and whether exit criteria have been met. **Exit criteria are derived from the test objectives.**\n\n**Test monitoring** collects and evaluates data to assess progress and exit criteria fulfillment.\n\n**Test control** uses that information for **guidance and corrective actions**, e.g.:\n• Re-prioritizing tests when an identified risk becomes an issue\n• Re-evaluating entry/exit criteria for a test item due to rework\n• Adjusting the schedule for a delayed test environment\n• Adding resources where needed\n\nTypical metrics: project progress, schedule and budget, current test item quality, effectiveness against test/iteration objectives."
          },
          {
            "id": "TM-2.1.3",
            "q": "Analyze test results to create test reports that empower stakeholders to make decisions",
            "a": "Reports should give an **immediate understanding** for management — as snapshots or trends over time — tailored to context and level. **Structural coverage** suits lower levels; higher levels report against requirements, user stories and **product risks**. 100% structural coverage at lower levels does not remove the need to address quality risks at higher levels.\n\n**Five metric groups:**\n1. **Product risks:** % risks with all tests passed / some or all failed / not yet completely tested\n2. **Defects:** resolved vs total; breakdown by component, source, release, level/iteration, priority/severity, root cause, status\n3. **Test progress:** execution status (planned, implemented, executed, passed, failed, blocked, skipped); actual vs planned hours\n4. **Coverage:** requirements, product risk, code coverage\n5. **Costs and test effort:** residual risks for untested components; actual vs planned test cost\n\n**Combine metrics** (e.g., open defects trend vs executed tests). The decision to stop testing is based on reported metrics and agreed **exit criteria.**"
          }
        ],
        "subsections": [
          {
            "id": "2.1 Intro",
            "title": "Introduction – Why Have Test Metrics?",
            "content": "There is a saying in management: **\"What gets measured, gets done.\"** What is not measured is easy to ignore, so a proper set of metrics is needed for testing too.\n\nTest objectives answer **why we test**; test metrics are the indicators that show whether the test objectives have been met.\n\n**Test metrics can be categorized as:**\n**Project metrics** measure progress against existing project exit criteria (e.g., percentage of tests executed, passed, and failed).\n**Product metrics** measure product attributes (e.g., degree to which the product meets the quality expectations of intended users).\n**Process metrics** measure the capability of the testing process and the effectiveness of testing (process-related effectiveness and efficiency).\n\nThe four main management activities related to metrics: **test planning, test monitoring, test control, and test completion.**"
          },
          {
            "id": "2.1.1",
            "title": "Metrics for Test Management Activities",
            "content": "Test management must define a set of test metrics for **test monitoring, test control and test completion as part of test planning.** Each metric needs to be **defined, measured, monitored and reported.** During test planning, metrics are defined that match the test objectives from the project test strategy.\n\nMonitoring/control metrics are about the **progress** of test activities; completion metrics show whether the **test objectives** were achieved. One or more metrics can be combined to measure exit criteria.\n\n**Table 2: Examples of metrics** (Monitoring & control / Completion)\n• Requirements coverage — **both**\n• Product risk coverage — **both**\n• Code coverage — completion\n• Actual vs. planned estimation (hours) for testing activities — monitoring & control\n• Percentage of executed test cases per status (e.g., failed, blocked) vs. planned — **both**\n• Accumulated number of resolved defects vs. accumulated number of defects — monitoring & control\n• Actual automated test cases vs. planned automated test cases — completion\n• Actual vs. planned cost of testing — completion\n\nMonitoring/control metrics are reported in **test progress reports**; completion metrics in the **test completion report**; metrics in both columns can be used for either.\n\nTest effectiveness can be monitored, e.g., with **defect detection percentage (DDP)** (covered in the Expert Level Improving the Test Process syllabus)."
          },
          {
            "id": "2.1.2",
            "title": "Monitoring, Control and Completion",
            "content": "**Test metrics are indicators that show how far the test has progressed and whether the exit criteria or related test tasks have been achieved.**\n\n**Test monitoring** collects data about the test and evaluates it, to assess testing progress and check fulfillment of the exit criteria. **Exit criteria are derived from the test objectives.**\n\n**Test control** uses the information from test monitoring to provide **guidance and corrective actions.** Examples of test control directives:\n• **Re-prioritizing tests** when an identified risk becomes an issue\n• Re-evaluating whether a test item meets entry or exit criteria due to rework\n• **Adjusting the test schedule** for a delayed test environment delivery\n• **Adding new resources** when and where needed\n\n**Test completion** collects data from completed test activities to consolidate lessons learned, testware, and other information. It occurs at milestones: completion of a test level or iteration, completion (or cancellation) of a test project, product release, or a maintenance release.\n\nCommon metrics: project progress, progress against planned **schedule and budget**, **current test item quality**, and effectiveness against test or iteration objectives."
          },
          {
            "id": "2.1.3",
            "title": "Test Reporting",
            "content": "Test management must interpret metrics to understand and report test status.\n\n**Higher test levels** (system, system integration, acceptance, security testing): the test basis is typically requirement specifications, use cases, user stories and product risks. **Structural coverage** fits lower levels (component: e.g., statement coverage; component integration: e.g., interface coverage). **Even 100% structural coverage at lower levels leaves defects and quality risks** to be addressed at higher levels.\n\nReporting should give an **immediate understanding** for management — as a **snapshot** at a point in time or as **evolution over time** (trends).\n\n**Metrics related to product risks:**\n• Percentage of risks of which all tests passed\n• Percentage of risks of which some or all tests failed\n• Percentage of risks not yet completely tested\n\n**Metrics related to defects:**\n• Accumulated resolved defects vs accumulated number of defects\n• Breakdown by: test items/components; source (requirement spec, new feature, regression); test releases; test level/iteration introduced, detected, removed; priority/severity; root cause; status (rejected, duplicated, open, closed)\n\n**Metrics related to test progress:**\n• **Test execution status:** planned, implemented, executed, passed, failed, blocked, skipped\n• **Test effort:** actual vs planned resource hours\n\n**Metrics related to coverage:**\n• **Requirements coverage**, **product risk coverage**, **code coverage** (statements, branches, paths, or conditions)\n\n**Metrics related to costs and test effort:**\n• **Residual risks for untested components**\n• **Test cost:** actual vs planned cost of testing\n\nCombining metrics is useful (e.g., trend of open defects vs executed tests). When fewer and fewer defects are found, a decision to **terminate testing** should be based on the reported metrics and the agreed **exit criteria**."
          }
        ]
      },
      {
        "id": "2.2",
        "title": "Test Estimation",
        "los": [
          "TM-2.2.1 (K2) Explain the factors that need to be considered in test estimation",
          "TM-2.2.2 (K2) Give examples of factors which may influence test estimates",
          "TM-2.2.3 (K4) Select an appropriate technique or approach for test estimation for a given context"
        ],
        "loAnswers": [
          {
            "id": "TM-2.2.1",
            "q": "Explain the factors that need to be considered in test estimation",
            "a": "Test estimation predicts **effort, time, and cost:**\n• **Effort** in person hours or story points (effort ≠ duration)\n• **Time** in calendar and working days, against milestones and deadlines\n• **Cost** for test resources, tools, and infrastructure\n\n**Approach:** identify test levels, activities and tasks → divide into main test activities → estimate effort and costs. In **Agile**, testing is often estimated **within development work.**\n\nTesting is constrained by the **time-cost-quality triangle** (three interdependent values)."
          },
          {
            "id": "TM-2.2.2",
            "q": "Give examples of factors which may influence test estimates",
            "a": "**Product:** quality of the test basis; size; complexity of the product domain; quality characteristic requirements (e.g., security, reliability).\n\n**Development process:** stability/maturity of processes; development model (Agile, hybrid); material factors (automation, tools, environments).\n\n**People:** people satisfaction (holidays, vacations, benefits); skills and experience (domain knowledge).\n\n**Test results:** **number and severity of defects found**; amount of **rework**. Historical statistics improve accuracy.\n\n**Test context:** distribution across subsidiaries, team composition/location, project complexity; type of work (virtual or on-site)."
          },
          {
            "id": "TM-2.2.3",
            "q": "Select an appropriate technique or approach for test estimation for a given context",
            "a": "Techniques are **metric-based** or **expert-based.** Document **assumptions**, deliver the estimate **with a justification**, and **update** it as information changes.\n\n**Selection factors:**\n• **Estimation error** — three-point estimation gives expected value and standard deviation\n• **Data availability** — ratios and extrapolation need historical data\n• **Expert availability** — Delphi and planning poker need experts/team\n• **Knowledge in modeling** — extrapolation, three-point use formulas\n• **Time constraints** — planning poker is easy; extrapolation harder\n\n**Example logic:** low complexity → metric-based; high complexity → expert-based; sequential → **Wideband Delphi**; Agile → **planning poker.**"
          }
        ],
        "subsections": [
          {
            "id": "2.2 Intro",
            "title": "Introduction",
            "content": "Project management best practices for estimating resources (cost, people, time) exist for system and software engineering. **Test estimation** is the application of these best practices to testing associated with a project or operation."
          },
          {
            "id": "2.2.1",
            "title": "Estimating What Activities Testing Will Involve",
            "content": "**Test estimation** estimates how much **time, effort, and cost** a task will take. It is one of the major tasks in test management.\n\n**Main characteristics of estimation:**\n**Effort:** usually in **person hours or story points**. Effort and duration (elapsed time) can differ. *How many person hours will it take?*\n**Time:** test planning estimates in **calendar days and working days**; every project has milestones and a deadline. *How long will it take?*\n**Cost:** the budget — test resources, tools, and infrastructure. *What will it cost?*\n\n**Steps:**\n1. Identify the test levels, test activities and test tasks.\n2. Divide the testing project into its main test activities (e.g., test planning, test execution).\n3. Estimate the test effort required to finish the tasks/work products and the expected costs.\n\nIn **Agile** projects, testing is often estimated **within the development work**, not as separate values.\n\nTesting is a sub-activity of a project, so natural project constraints apply: the **time-cost-quality triangle** — three interdependent values that influence each other."
          },
          {
            "id": "2.2.2",
            "title": "Factors Which May Influence Test Effort",
            "content": "Factors influencing test effort may include characteristics of the:\n\n**Product:**\n• The **quality of the test basis**\n• The **size** of the product (test object)\n• The **complexity of the product domain** (environment, infrastructure, history)\n• The requirements for testing **quality characteristics** (e.g., security, reliability)\n\n**Development process:**\n• **Stability and maturity** of the organization's development processes\n• The **development model** in use (e.g., Agile/iterative, hybrid)\n• **Material factors** (availability of test automation, tools and test environments)\n\n**People:**\n• **People satisfaction** (e.g., public holidays, vacation times, other benefits)\n• **Skills and experience** of the people involved, especially with similar projects and products (domain knowledge)\nPeople are the most necessary resource, so any instability must be taken into account.\n\n**Test results:**\n• **The number and severity of defects found** during test execution\n• **The amount of rework** required\nHistorical statistics support more accurate estimates.\n\n**Test context:**\n• Distribution of testing across **subsidiaries**, team composition and location, project complexity (e.g., multiple sub-systems)\n• **Type of work** (virtual or on-site)\nContext-related factors affect the entire test estimation."
          },
          {
            "id": "2.2.3",
            "title": "Selection of Test Estimation Techniques",
            "content": "Test estimation should cover **all activities** in the test process. Cost, effort and especially **duration of test execution** matter most, but are hard to estimate when software quality is low or unknown. A common practice is estimating the **number of test cases** derived from the test basis. **Assumptions must always be documented** with the estimate.\n\nTechniques are categorized as **metric-based** or **expert-based** (details in the Foundation Level Syllabus V.4).\n\nThe estimate is delivered to project management **with a justification**; changed inputs (e.g., scope) lead to adjusted estimates. The final estimate should balance quality, schedule, budget, and features. Estimates are based on information available at the time and **should be updated** as information changes.\n\n**Selection of the estimation technique depends on:**\n**Estimation error:** some techniques calculate the standard deviation (e.g., **three-point estimation** uses optimistic, pessimistic, and most likely estimates).\n**Data availability:** some need historical data (e.g., **ratios** and **extrapolation**).\n**Expert availability:** some rely on experts/team (e.g., **Delphi** and **planning poker**).\n**Knowledge in modeling:** some need formulas (e.g., extrapolation, three-point estimation).\n**Time constraints:** e.g., **planning poker is easy**, while extrapolation may be more difficult.\n\nSelection is highly dependent on the **context of testing** (SDLC, stakeholders, test levels/types).\n\n**Example decision logic:**\n• Low complexity → **metric-based** techniques\n• High complexity → **expert-based** techniques\n• Sequential model → **Wideband Delphi**\n• Agile model → **planning poker**"
          }
        ]
      },
      {
        "id": "2.3",
        "title": "Defect Management",
        "los": [
          "TM-2.3.1 (K3) Implement a defect management process, including the defect workflow, that can be used to monitor and control defects",
          "TM-2.3.2 (K2) Explain the process and participants required for effective defect management",
          "TM-2.3.3 (K2) Explain the specifics of defect management in Agile software development",
          "TM-2.3.4 (K2) Explain the challenges of defect management in hybrid software development",
          "TM-2.3.5 (K3) Use the data and classification information that should be gathered during defect management",
          "TM-2.3.6 (K2) Explain how defect report statistics can be used to devise process improvement"
        ],
        "loAnswers": [
          {
            "id": "TM-2.3.1",
            "q": "Implement a defect management process, including the defect workflow, that can be used to monitor and control defects",
            "a": "**Simple defect workflow:** OPEN (NEW) → IN PROGRESS → RESOLVED (FIXED / READY FOR RETEST) → CLOSED, with REJECTED as an alternative outcome (→ CLOSED when the tester acknowledges it). Often extended with RE-OPENED, ACCEPTED, CLARIFICATION, DEFERRED.\n\n• **RESOLVED:** tester runs a **confirmation test**\n• **CLOSED:** terminal state after successful confirmation test or acknowledged rejection\n\n**Good practices:** organization-wide workflow; duplicates/false positives as a separate state or REJECTED + reason; **one terminal state**; same state names as other entities; consecutive states owned by **different roles**; non-terminal states have **more than one outgoing transition**; limit required attributes.\n\nCost of quality is lowest with **perfect phase containment.** A failed test does not always produce a defect report (e.g., TDD)."
          },
          {
            "id": "TM-2.3.2",
            "q": "Explain the process and participants required for effective defect management",
            "a": "A **cross-functional defect management committee** (test manager, development, suppliers, project management, product management/owner, other stakeholders) manages defects.\n\nIt decides if a report is a **valid defect** and whether to **fix (and by whom), reject, or defer** — weighing **benefits, risks and costs**, often in a **triage meeting** — and sets the fix priority. Testers provide **objective information.**\n\nVery large projects may justify a **full-time defect manager.**\n\nTool ≠ substitute for communication; committee ≠ substitute for a good tool. Needed: communication, tool support, a well-defined workflow, an engaged team."
          },
          {
            "id": "TM-2.3.3",
            "q": "Explain the specifics of defect management in Agile software development",
            "a": "Agile defect management is **lightweight/less formal**; co-located teams often exchange information **without formal reports.**\n\n**Create a defect report when the defect:** blocks current sprint activities and can't be fixed immediately; can't be resolved in the same iteration; needs other teams; needs a supplier; or a report is explicitly requested.\n\nUnresolved defects go to the **product backlog.**\n\nFormality depends on co-location, time zones, number of teams, maturity, team size, product risks, and regulatory/contractual requirements. The team's decision must be **documented.**"
          },
          {
            "id": "TM-2.3.4",
            "q": "Explain the challenges of defect management in hybrid software development",
            "a": "In multi-team setups mixing Agile and sequential teams (e.g., Agile customer with sequential supplier):\n\n**1. Alignment on defect attributes and tools:** often one tool per team → **synchronize tools** (preferably automatically).\n\n**2. Prioritization of defects:** include **product owner(s)**; hold meetings **more often but shorter** with Agile teams; a smaller group may have the final word.\n\n**3. Alignment and transparency of the test plan for new development and defect fixes:** all teams follow **one project plan**; participate in each other's planning; share plans via **dashboards or the Product Backlog.**"
          },
          {
            "id": "TM-2.3.5",
            "q": "Use the data and classification information that should be gathered during defect management",
            "a": "**Purposes:** manage the report through the lifecycle; assess project status; assess product increment quality; assess process capability. Keep core data **consistent** and collect **only what is needed.**\n\n**Mandatory:** defect **title/summary**, **detailed description with steps to reproduce**, **severity**, **priority.**\n\n**Tool-generated:** ID, creation date/time, reporter, project and SDLC phase, current state, current owner, change history, references.\n\n**By purpose:**\n• Resolution: component, test item + release, test environment\n• Project status: risks/costs/benefits of fixing or not, workaround, affected requirements\n• Product increment quality: defect type (taxonomy), work product where introduced, affected quality characteristic\n• Process capability: phase of introduction/detection/removal, root cause"
          },
          {
            "id": "TM-2.3.6",
            "q": "Explain how defect report statistics can be used to devise process improvement",
            "a": "Defect data supports **process improvement** (e.g., in retrospectives):\n• Phases of introduction/detection/removal → **phase containment**, **cost of quality**\n• Phase of introduction → targeted **defect prevention**\n• **Root cause** → reduce total defects\n• **Defect location** → **cluster analysis** (technical risks, refactoring)\n• **Re-opened** defects → quality of debugging\n• **Duplicate/rejected** defects → quality of defect reporting\n• Pro-active measures to avoid errors upfront\n\n**Not tracking defects** reduces visibility into process capability."
          }
        ],
        "subsections": [
          {
            "id": "2.3 Intro",
            "title": "Introduction",
            "content": "The Foundation Level calls the activities after observing an actual result that differs from the expected result **defect management**. Other standards say **\"incident management\"** (ISO/IEC/IEEE 29119-3) or **\"anomaly management\"** (TMAP), because at first we may not know whether the discrepancy is a defect or something else (e.g., automation failure, misunderstood requirement).\n\nEffective defect management gives insight into project state throughout the SDLC, helps decide **which defects will be fixed**, and defect data over time helps locate improvement areas (e.g., better defect prevention). The test manager must be an **advocate** of the proper use of the defect management process and tool."
          },
          {
            "id": "2.3.1",
            "title": "Defect Lifecycle",
            "content": "Each SDLC phase should include activities to detect and remove defects (e.g., **static testing** of requirements, designs and code). **The earlier a defect is removed, the lower the cost of quality.** Cost of quality is minimized with **perfect phase containment** (each defect removed in the phase it was introduced).\n\nIn dynamic testing, a defect is revealed when it causes a **failure** — a discrepancy between actual and expected results (an **anomaly**). A **false-negative** occurs when the tester does not observe the anomaly. An observed anomaly usually leads to a defect report. **A failed test does not always result in a defect report** (e.g., in TDD, tests initially fail until the component is complete).\n\n**A simple defect workflow (Figure 2):**\n**OPEN** (may be called NEW): the initial state when the report is created.\n**IN PROGRESS:** the team is working on analysis and/or fix.\n**REJECTED:** rejected by the person who processed it (usually a developer or analyst), e.g., invalid information, incorrect test, duplicate; the reason is added.\n**RESOLVED** (may be called FIXED or READY FOR RETEST): a tester runs a **confirmation test**, often following the steps to reproduce.\n**CLOSED:** the terminal state; set by the tester after a successful confirmation test or to acknowledge rejection.\n\nSimple workflows are often extended with states such as **RE-OPENED, ACCEPTED, CLARIFICATION, or DEFERRED.** In most states one person owns the report. Agile workflows are often simpler.\n\n**Good practices for designing a defect workflow:**\n• Define it **organization-wide** if possible\n• Represent **duplicates and false positives** by a separate state or REJECTED with a reason\n• Use **only one terminal state** (e.g., CLOSED), often with a reason for closure\n• Use the **same state names** as for similar entities (user stories, test tasks)\n• **Consecutive states should belong to different roles** (unless there is a good reason)\n• Each non-terminal state should have **more than one outgoing transition**\n• Limit required attributes per transition to those giving **substantial value**"
          },
          {
            "id": "2.3.2",
            "title": "Cross-functional Defect Management",
            "content": "Although the test organization often owns the process and tool, a **cross-functional team** — sometimes called the **defect management committee** — is generally responsible for managing defects. It may include the **test manager, development representatives, suppliers, project management, product management/product owner,** and other interested stakeholders.\n\nThe committee decides whether each report is a **valid defect** and whether it should be **fixed** (and by which party), **rejected, or deferred**, considering the **benefits, risks and costs** of fixing. This is often discussed in a **triage meeting.** For defects to be fixed, the team sets the **priority** relative to other tasks. The test manager and test team provide available **objective information** about a defect's importance.\n\nOn very large projects a **full-time defect manager** may be justified; several large projects may share one.\n\n**A defect management tool is no substitute for good communication, and a committee is no substitute for effective use of a good tool.** Effective defect management needs communication, adequate tool support, a well-defined defect workflow (incl. report properties), and an engaged defect management team."
          },
          {
            "id": "2.3.3",
            "title": "Specifics of Defect Management in Agile Teams",
            "content": "Defect management in Agile is often **lightweight and/or less formal.** In co-located teams with good communication, defect information is often exchanged **without a formal defect report.**\n\n**Defect reports should, however, be created for defects that:**\n• **Block other current sprint activities** and could not be fixed immediately within the team\n• **Cannot be resolved within the same iteration** (some teams: if not resolved the same day)\n• Must be resolved by or with **other teams** (multi-team organizations)\n• Must be solved by a **supplier**\n• Where a report is **explicitly requested** (e.g., a developer cannot work on the fix immediately)\n\nCommon practice: add defects that cannot be resolved in the iteration to the **product backlog**, prioritized among other defects and user stories.\n\nFoundations are set in the organization's test strategy, but formality, triggers for reports, and attributes may be **agreed within the Agile team**. Formality should reflect:\n• **Co-location** of team members\n• **Distribution across time zones**\n• **Number of cooperating teams**\n• **Maturity** of the team(s)\n• **Size** of the team(s)\n• **Risks** associated with the product\n• **Regulatory, contractual, or other requirements**\n\nThe team's final decision on defect management details should always be **documented** (e.g., guidelines in a knowledge management tool)."
          },
          {
            "id": "2.3.4",
            "title": "Defect Management Challenges in Hybrid Software Development",
            "content": "Multiple teams often collaborate on a system or system of systems — e.g., a customer using **Agile** with a supplier using a **sequential** model, or vice versa. Challenges:\n\n**Alignment on defect attributes and tools:** Ideally one defect management tool for all teams; in practice each team (especially suppliers) often uses its own. Establish **synchronization between the tools** (preferably automatic).\n\n**Prioritization of defects:** **Product owner(s)** should join defect management meetings and seek information on consequences and risks. Meetings should be held **more often (but may be shorter)** with Agile teams to match their faster delivery. Sometimes a **smaller group** should have the final word on prioritization.\n\n**Alignment and transparency of the test plan for new development and defect fixes:** All teams align to the **same project plan**, including defect fixes. Improve alignment by active participation of all teams in planning (e.g., sequential teams joining Agile meetings where defects are prioritized); improve transparency by sharing plans (e.g., **dashboards** or the **Product Backlog**)."
          },
          {
            "id": "2.3.5",
            "title": "Defect Report Information",
            "content": "Defect report information should suffice for:\n• Managing the report through the **defect lifecycle**\n• Assessing **overall project status** (product quality and test progress)\n• Assessing the **status of a product increment** (product quality)\n• Assessing **process capability**\n\nCore information should be **consistent across the SDLC and across projects** to allow comparison. Each extra attribute costs time and may confuse — **collect only data needed** for defect management or process improvement. Non-functional defects may need more information (e.g., **load conditions** for performance issues).\n\n**Mandatory in most environments:**\n• **Defect title** with a short summary of the anomaly\n• **Detailed description**, preferably with **steps to reproduce** the failure\n• **Severity** of the impact on the system and/or stakeholders\n• **Priority** to fix the anomaly\n\n**Often created by the defect management tool:**\n• Unique identifier\n• Date/time of creation\n• Name of the person who discovered/reported it\n• Project and SDLC phase in which it was discovered\n• Current state\n• Current owner\n• Change history (actions to isolate, repair and confirm the fix)\n• References (e.g., to test case, connected defects)\n\n**Information grouped by purpose:**\n**To help defect resolution:** subsystem/component, specific test item and release number, test environment.\n**To assess overall project status:** risks, costs, opportunities and benefits of fixing or not, available workaround, affected requirements.\n**To assess product increment quality:** type of defect (taxonomy), work product where introduced, affected quality characteristic/sub-characteristic.\n**To assess process capability:** SDLC phase of introduction, detection and removal; defect root cause."
          },
          {
            "id": "2.3.6",
            "title": "Defining Process Improvement Actions Using Defect Report Information",
            "content": "Defect reports support project status monitoring, and test managers should understand what they mean for assessing **development and testing process capability.** Defect information should support improvement initiatives discussed in **retrospectives**:\n\n• **Phases of introduction, detection, and removal** → assess **phase containment** and/or **cost of quality** to improve detection effectiveness per phase\n• **Phase of introduction** → find phases where most defects are introduced, for targeted **defect prevention**\n• **Root cause** information → process improvements that reduce the total number of defects\n• **Defect location** → **defect cluster analysis** to understand technical risks (for RBT) and enable **re-factoring** of troublesome components\n• **Re-opened defects** → assess the **quality of debugging** implementations\n• **Duplicate and rejected defects** → assess the **quality of defect report creation**\n• **Pro-active measures** to avoid errors upfront\n\n**Not tracking defects** in some SDLC phases (for \"efficiency\") greatly reduces visibility into process capability and makes these improvements difficult due to a lack of reliable data."
          }
        ]
      }
    ]
  },
  {
    "ch": 3,
    "chTitle": "Managing the Team",
    "time": "225 min",
    "color": "#BA7517",
    "lightColor": "#FAEEDA",
    "keywords": "appraisal, cost of quality, defect, defect prevention, external failure, failure, internal failure",
    "domainKeywords": "",
    "sections": [
      {
        "id": "3.1",
        "title": "The Test Team",
        "los": [
          "TM-3.1.1 (K2) Give examples of typical skills needed by test team members within four areas of competence",
          "TM-3.1.2 (K4) Analyze a given project context to determine required skills for test team members",
          "TM-3.1.3 (K2) Explain typical techniques for skill assessments for test team members",
          "TM-3.1.4 (K2) Differentiate between the typical approaches for developing skills of test team members",
          "TM-3.1.5 (K2) Explain skills required to manage a test team",
          "TM-3.1.6 (K2) Give examples of motivating and hygiene factors for test team members"
        ],
        "loAnswers": [
          {
            "id": "TM-3.1.1",
            "q": "Give examples of typical skills needed by test team members within four areas of competence",
            "a": "**Four areas of competence:**\n1. **Professional:** specialized tasks — test techniques, technological and business domain expertise, project management.\n2. **Methodological:** analytical, conceptual, judgmental skills for complex/novel tasks.\n3. **Social:** communication, cooperation, conflict resolution, teamwork, adaptability, assertiveness.\n4. **Personal:** self-management, personal responsibility, receiving criticism, reliability, resilience, discipline, openness to change, willingness to learn, delegating.\n\nISTQB focuses on **professional competence**, since the other three are not specific to testing."
          },
          {
            "id": "TM-3.1.2",
            "q": "Analyze a given project context to determine required skills for test team members",
            "a": "Staffing is part of **test planning**; required skills come from a **context analysis.**\n\n• Per activity: planning → conceptual; monitoring/control → project management; analysis → analytical; design → test techniques; implementation → judgment + technical; execution → technical (automation, exploratory); completion → communication + responsibility.\n• Per context: **system domain** (business expertise), **architecture/technologies** (programming, interfaces, security), **SDLC** (levels, roles, techniques).\n• **Social:** Agile needs more than document-centric sequential or offsite testing.\n• **Personal:** Agile → self-management/discipline; hierarchical → delegation; time-critical → reliability/resilience."
          },
          {
            "id": "TM-3.1.3",
            "q": "Explain typical techniques for skill assessments for test team members",
            "a": "Compare existing vs required skills, e.g., in a **skills matrix.** Team models: **Belbin Team Roles, DISG®, PCM®.**\n\n**Assess professional/methodological competence by typical tasks:** outlining a test strategy; reviewing the test basis; choosing test techniques; applying techniques; writing a test completion report.\n\nAlso: **credentials, certifications, work experience, degrees.**\nIn Agile: **retrospectives and feedback**, with coaches/mentors."
          },
          {
            "id": "TM-3.1.4",
            "q": "Differentiate between the typical approaches for developing skills of test team members",
            "a": "**Approaches:** training and education; self-study; peer learning; mentoring or coaching; training on the job (mix of self-study, peer learning, mentoring/coaching).\n\n**Effectiveness differs:**\n• Self-study and training → **professional and methodological** competence.\n• Training and coaching (more than self-study) → **social and personal** competence; key factors are **social exchange, feedback and reflection.**"
          },
          {
            "id": "TM-3.1.5",
            "q": "Explain skills required to manage a test team",
            "a": "**Management skills:** planning, monitoring, controlling, reporting + test-specific knowledge (approaches, strategies, techniques, SDLC).\n**Social/personal:** resilience, delegation, acceptance by the team, asserting test interests, promoting testing, resolving conflicts with stakeholders.\n\n**Tuckman phases:**\n• **Forming** → help members join\n• **Storming** → resolve conflicts\n• **Norming** → discipline and target-oriented leadership\n• **Performing** → delegate\n• **Adjourning** → appreciation towards departing members"
          },
          {
            "id": "TM-3.1.6",
            "q": "Give examples of motivating and hygiene factors for test team members",
            "a": "**Herzberg's motivation-hygiene theory:**\n\n**Motivators:** recognition and appreciation; increased responsibility and autonomy; interesting, meaningful, challenging tasks; professional advancement.\n\n**Hygiene factors** (demotivate if missing): appropriate remuneration; appreciative personnel policy and management style; pleasant working conditions (clear specs, mature test objects, stable environment); safety; good interpersonal relationships.\n\nEliminate demotivators and strengthen motivators **continuously.**"
          }
        ],
        "subsections": [
          {
            "id": "3.1 Intro",
            "title": "Introduction",
            "content": "Any test team is made up of individuals with different competencies; the **right mix of skills** is critical. (\"Skill\" is an umbrella term for skills, knowledge, and ability.)\n\nRequired skills change over time — select the right people and provide **training and growth opportunities.** People outside the team may provide specific skills; **external experts** can be brought in for tasks beyond the team's capabilities. Depending on the project context, some skills matter more than others."
          },
          {
            "id": "3.1.1",
            "title": "Typical Skills within Four Areas of Competence",
            "content": "Skills can be classified into **four areas of competence** (Sonntag & Schmidt-Rathjens; Erpenbeck & von Rosenstiel):\n\n**1. Professional competence:** skills to perform **specialized tasks** — e.g., test techniques, technological and business expertise in the application domain, project management skills.\n\n**2. Methodological competence:** general skills usable independently in a domain, enabling complex or novel tasks — e.g., **analytical, conceptual, and judgmental skills.**\n\n**3. Social competence:** communication, cooperation, and **conflict management** in intra- and intercultural contexts — e.g., communication, conflict resolution, teamwork, adaptability, assertiveness.\n\n**4. Personal competence:** ability and willingness to develop oneself, motivation, attitudes — e.g., **self-management, personal responsibility, ability to receive criticism, reliability, resilience,** confidence, discipline, openness to change, willingness to help and learn, ability to delegate.\n\nAll areas are important. Because methodological, social and personal competence are **not specific to testing**, ISTQB focuses on developing **professional competence**: managing test tasks, analyzing the test basis, designing tests, identifying and analyzing risks, and developing/configuring/maintaining test data, environments and scripts."
          },
          {
            "id": "3.1.2",
            "title": "Analyze Required Test Team Member Skills",
            "content": "**Staffing is an activity within test planning:** identify the roles and skills needed to implement the test strategy. A **detailed context analysis** is required.\n\n**Professional and methodological competence by test activity:**\n• **Test planning** → conceptual knowledge for developing a test strategy\n• **Test monitoring and control** → project management skills\n• **Test analysis** → analytical skills (test basis, product risks)\n• **Test design** → test technique skills; conceptual knowledge for test environments\n• **Test implementation** → judgment for selecting tests; technical expertise for scripting and environments\n• **Test execution** → technical expertise for automated tests, exploratory testing, evaluating results\n• **Test completion** → communicating outcomes; personal responsibility for decisions\n\nDifferent test types and levels need different skills (e.g., **business expertise** for functional suitability; **technical expertise** for code maintainability).\n\n**Project context also drives professional competence:**\n• **System domain** → business expertise (e.g., IT, automotive, gambling)\n• **Architecture and technologies** → e.g., programming languages, interface technology, security vulnerabilities\n• **SDLC** → knowledge of test levels, testing roles, specific techniques\n\n**Social competence:** communication, cooperation, conflict resolution (e.g., coping with sub-optimal test conditions, reporting defects to developers). **Agile** may demand more social skills than document-centric sequential models or offsite testing.\n\n**Personal competence:** self-organized Agile teams need more **self-management and discipline**; a manager of a hierarchical team must **delegate**; time-critical projects need **reliability and resilience**; change processes need willingness to help, learn, and openness to change."
          },
          {
            "id": "3.1.3",
            "title": "Assessing Test Team Member Skills",
            "content": "Teams are often formed with existing staff, so test management **assesses existing skills against required skills**, which may be documented in a **skills matrix.**\n\n**Team models** (e.g., **Belbin's Team Roles**, **DISG®**, **PCM®**) help teams see which skills they have and which are missing. According to Belbin, teams work effectively when made up of **different personality and role types.**\n\n**Professional and methodological competence can be assessed by demonstrating typical test tasks:**\n• **Outlining a test strategy** and discussing feedback with colleagues\n• **Reviewing the test basis** and communicating findings (also reveals communication skills)\n• **Determining test techniques** for specific objectives in a given context\n• **Applying various test techniques** appropriately\n• **Writing a test completion report** including an assessment of the results\n\nSkills can also be assessed through **external credentials, certifications, work experience, and degrees.**\n\nIn **Agile**, teams identify needed skills through regular **retrospectives** and **feedback**; experienced **coaches or mentors** help close knowledge gaps."
          },
          {
            "id": "3.1.4",
            "title": "Developing Test Team Member Skills",
            "content": "A team may not have all skills at the start, but a strong team **balances individual strengths and weaknesses.** Development needs are identified by comparing required vs available skills in a **skills matrix.**\n\n**Approaches to competence development:**\n• **Training and education:** predefined knowledge and practices, usually in a (virtual) classroom (external courses, in-house sessions, custom training, live e-learning)\n• **Self-study:** learning alone (books, recorded videos, internet research)\n• **Peer learning:** colleagues share knowledge, ideas and experiences\n• **Mentoring or coaching:** individual guidance by a coach, or knowledge/experience from an experienced mentor as an ongoing resource\n• **Training on the job:** a mixture of self-study, peer learning, and mentoring/coaching\n\n**Not all approaches are equally effective:**\n• **Self-study and training** suit **professional and methodological** competence (e.g., ISTQB training or self-study of the syllabi).\n• For **social and personal** competence, approaches such as **training and coaching** are more promising than self-study. **Social exchange, feedback and reflection** are key success factors."
          },
          {
            "id": "3.1.5",
            "title": "Management Skills Required to Manage a Test Team",
            "content": "Leading a test team requires **management skills**: professional and methodological competence in planning, monitoring progress, controlling, and reporting, plus **test-specific knowledge** (test approaches, test strategies, test techniques, the applied SDLC).\n\n**Social and personal competence are essential:** resilience, the **ability to delegate**, being **accepted by the team**, asserting test interests in the project, promoting the benefits of testing, and communicating and resolving conflicts with all stakeholders.\n\nSkills in analyzing **social, team and working conditions** help ensure the team fits the working conditions (or the conditions are adapted).\n\n**Situational skills by Tuckman phase:**\n• **Forming:** willingness to **help members join** the team\n• **Storming:** ability to **resolve conflicts** within the team\n• **Norming:** **discipline and target-oriented leadership** to ensure agreed values and rules\n• **Performing:** ability to **delegate**, giving the team personal responsibility\n• **Adjourning:** acting with **appreciation and confidence** towards departing members"
          },
          {
            "id": "3.1.6",
            "title": "Motivating or Demotivating Factors for a Test Team in Certain Situations",
            "content": "Satisfied, motivated team members increase **productivity and performance**; cross-training happens informally, members manage their own workload, and test management has more time for external issues.\n\n**Herzberg's motivation-hygiene theory:**\n\n**Motivators** (perceived consciously, lead to growth and satisfaction):\n• **Recognition and appreciation** for work done (e.g., incentives)\n• **Increased responsibility and autonomy** (e.g., defining the team's test processes)\n• **Interesting, meaningful, challenging tasks** that are attainable (e.g., selecting and introducing a new automation tool)\n• **Professional advancement and development** (e.g., experienced tester → test manager or test process owner)\n\n**Hygiene factors** (taken for granted; fulfilling them does not automatically increase satisfaction, but **if missing they demotivate**):\n• **Appropriate remuneration** (market salary, paid overtime, social benefits)\n• **Appreciative personnel policy and management style** (lean management, realistic targets, protection from external access and overload)\n• **Pleasant working conditions** (unambiguous specifications, mature test objects, adequately fixed defects, a stable test environment)\n• **Safety** as an existential need (safe workplace, adhered-to agreements)\n• **Good interpersonal relationships** (co-workers, supervisors)\n\nTest management should **continuously eliminate demotivating factors** while creating and strengthening motivators."
          }
        ]
      },
      {
        "id": "3.2",
        "title": "Stakeholder Relationships",
        "los": [
          "TM-3.2.1 (K2) Give examples for each of the four categories determining the cost of quality",
          "TM-3.2.2 (K3) Apply a cost-benefit calculation to estimate the added value of testing for stakeholders"
        ],
        "loAnswers": [
          {
            "id": "TM-3.2.1",
            "q": "Give examples for each of the four categories determining the cost of quality",
            "a": "**Four cost of quality categories:**\n1. **Defect prevention:** e.g., developer training, early review of the test basis, good team communication.\n2. **Appraisal:** e.g., static and dynamic testing, reviews.\n3. **Internal failure:** e.g., fixing defects found in testing, workarounds.\n4. **External failure:** e.g., lost revenue, legal costs, post-release fixing/support, field defects.\n\nAppraisal + internal failure costs are usually **much lower** than external failure costs → strong business case for testing."
          },
          {
            "id": "TM-3.2.2",
            "q": "Apply a cost-benefit calculation to estimate the added value of testing for stakeholders",
            "a": "**Average Savings per Defect = Avg External Failure − (Avg Appraisal + Avg Internal Failure)**\n\n**Total CoQ = (Prevention + Appraisal × defects before release) + (Internal × defects before release + External × defects after release)**\n\n**Syllabus example:** $4,000 − ($500 + $200) = **$3,300** saved per defect.\n\nAlso communicate **qualitative** (reputation, predictability, confidence, liability protection) and **quantitative** benefits (defects found/prevented, risk reduction, status information). Use **Boehm's curve** (later = costlier) and **risk-based testing** to balance effort against risk."
          }
        ],
        "subsections": [
          {
            "id": "3.2 Intro",
            "title": "Introduction",
            "content": "Testing should deliver good **business value.** **Excessive testing** causes delays and costs outweighing the benefits; **insufficient testing** delivers low quality. The optimum lies between these extremes, and the test manager helps stakeholders understand this balance and the **added value of testing**, considering typical time constraints."
          },
          {
            "id": "3.2.1",
            "title": "Cost of Quality",
            "content": "The benefits of testing are offset by quality costs. **Cost of quality** quantifies the total cost of quality-related efforts and defects, classified into **four categories:**\n\n**1. Defect prevention costs:** planned, proactive activities to prevent poor quality — e.g., developer training in maintainable or secure code, **reviewing the test basis as early as possible**, appropriate team communication.\n\n**2. Appraisal costs:** activities aimed at **defect detection** — e.g., performing **static and dynamic testing** and reviewing work products.\n\n**3. Internal failure costs:** **reactive** activities — e.g., **fixing defects found during testing**, providing workarounds.\n\n**4. External failure costs:** non-value-added, reactive activities after a defective product reaches the customer — e.g., loss of revenue, assets, health, life or environment; legal costs; defect fixing, testing, deployment and support **post release**; fixing field defects.\n\n**Appraisal + internal failure costs are usually significantly less than external failure costs**, which makes testing extremely valuable. Determining the four categories lets test managers build a **convincing business case** for testing.\n\nThis syllabus uses **Feigenbaum's approach** (quality as a customer-oriented, company-wide process); the Foundation Level uses **Boehm's approach** (trade-off between cost of prevention and cost of failure)."
          },
          {
            "id": "3.2.2",
            "title": "Cost-benefit Relationship of Testing",
            "content": "Few managers can quantify the value of testing, and testers often focus on **operational details** while stakeholders care about **tactical and strategic** issues.\n\n**Qualitative benefits:** improved reputation for quality, smoother and more predictable releases, increased confidence, protection from legal liability, reduced risk of losing missions or lives.\n\n**Quantitative benefits:** defects found, prevented or fixed before release; known defects documented before release (perhaps with workarounds); cost benefits; reduced risk level; information on project, process, and product status.\n\nTesting also gives stakeholders information to decide whether to **go live, with or without known defects** — tolerating a defect depends on its **probability of occurrence and severity.**\n\n**Formulas:**\n**Average Savings per Defect = Average External Failure Costs − (Average Appraisal Costs + Average Internal Failure Costs)**\n\n**Total cost of quality = (Defect prevention costs + (Appraisal costs × Defects found before release)) + ((Internal failure cost × Defects found before release) + (External failure costs × Defects found after release))**\n\n**Example:** prevention $180; appraisal $500/defect; internal failure $200/defect; external failure $4,000/defect.\nAverage savings per defect = $4,000 − ($500 + $200) = **$3,300**\n(Prevention, appraisal and internal averages use defects found **before** release; external uses defects found **after** release.)\n\n**Boehm's curve:** the cost of fixing a defect **increases the later it is discovered** → test earlier; find the optimal relationship between prevention costs and internal/external failure costs.\n\n**Test effort should match the project/product risk and the business's risk appetite.** Risk-based testing supports the cost-benefit relationship by investing effort **proportional to risk levels** and prioritizing by risk."
          }
        ]
      }
    ]
  }
];
