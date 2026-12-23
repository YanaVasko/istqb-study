/* Short definitions in our own words, based on the CTFL v4.0.1 syllabus. Every syllabus keyword has an entry. */
const G = `Acceptance criteria|The conditions that an implementation of a user story must meet to be accepted by stakeholders.
Acceptance test-driven development|A test-first approach in which the team derives test cases from acceptance criteria before the user story is implemented.|ATDD
Acceptance testing|A test level that focuses on validation and on showing that the system is ready for use, ideally performed by the intended users.
Alpha testing|A form of acceptance testing done at the site of the developing organization by potential users or an independent team.
Anomaly|Something that differs from what is expected. It may turn out to be a defect or something else, such as a change request.
Behavior-driven development|A test-first approach that describes the desired behavior in simple language, usually with Given/When/Then.|BDD
Beta testing|A form of acceptance testing done by users at their own locations.
Black-box test technique|A test technique based on the specified behavior of the test object, without looking at its internal structure.
Black-box testing|Testing based on specifications and other documents that do not describe the internal structure.
Boundary value analysis|A black-box technique that tests the minimum and maximum values of ordered equivalence partitions. It has a 2-value and a 3-value version.|BVA
Branch coverage|The percentage of branches, conditional and unconditional, that the tests have exercised.
Checklist-based testing|An experience-based technique in which tests cover the conditions on a checklist.
Collaboration-based test approach|An approach that also avoids defects, through communication and cooperation between business, development and testing.
Component integration testing|A test level that focuses on the interfaces and interactions between components. Also called unit integration testing.
Component testing|A test level that focuses on single components in isolation. Also called unit testing.
Configuration management|Identifying, controlling and tracking work products such as test plans, scripts, results and environments as configuration items.
Confirmation testing|Testing that checks whether a defect has been fixed successfully.
Contingency plan|A plan that says what to do if a risk really happens.
Continuous integration|A practice in which developers often merge their code, and automated builds and tests check it each time.|CI
Coverage|The degree to which certain items, such as requirements, partitions or branches, have been exercised by tests. Given as a percentage.
Coverage item|A single thing to be covered, derived from a test condition with a test technique, such as one partition or one branch.
Debugging|Finding the cause of a failure, analyzing it and removing it. It is not a testing activity.
Decision table testing|A black-box technique that tests combinations of conditions and the resulting actions. Each column is a rule.
Defect|A fault in a work product, such as wrong code or an ambiguous requirement. Also called a bug.
Defect management|The process of logging, analyzing, classifying, resolving and closing defects.
Defect report|A document about a defect with the information needed to reproduce and resolve it.
Definition of Done|The agile name for exit criteria: the objective measures an item must reach to be releasable.|DoD
Definition of Ready|The agile name for entry criteria: what a user story must fulfill before development or testing starts.|DoR
DevOps|An organizational approach that lets development, testing and operations work together toward common goals, with automated delivery.
Dynamic testing|Testing in which the software is executed.
Entry criteria|The conditions that must be met before an activity starts.
Equivalence partitioning|A black-box technique that divides data into partitions which should be processed in the same way, and tests one value of each.|EP
Error|A human mistake that produces a defect.
Error guessing|An experience-based technique that anticipates errors, defects and failures from the knowledge of the tester.
Exhaustive testing|Testing all combinations of inputs and conditions. Not feasible except in trivial cases.
Exit criteria|The conditions that must be met to declare an activity completed.
Experience-based test technique|A test technique based on the knowledge, skill and experience of the tester.
Exploratory testing|An experience-based technique in which tests are designed, executed and evaluated at the same time while the tester learns about the test object.
Failure|An event in which the running system does not do what it should do.
Formal review|A review that follows a defined process and has a formal documented output.
Functional testing|Testing that evaluates what the system does.
Impact analysis|Finding out which parts of a system a change could affect. It helps to decide how much regression testing is needed.
Independence of testing|The degree to which testing is done by people other than the author, which helps to find different defects.
Informal review|A review without a defined process and without a formal documented output.
Inspection|The most formal type of review. It follows the complete process, collects metrics and aims to find the maximum number of anomalies.
Integration testing|Testing that focuses on interactions between components or between systems.
Maintenance testing|Testing the changes to a system that is already in operation, or the effects of a changed environment.
Moderator|The person who runs review meetings effectively and keeps them safe. Also called the facilitator.
Non-functional testing|Testing that evaluates how well the system behaves, for example its performance, usability or security.
Planning Poker|A variant of Wideband Delphi in which the team estimates with numbered cards. Common in agile teams.
Product risk|A risk about the quality of the product, such as wrong calculations or slow response.
Project risk|A risk about the management and control of the project, such as delays or missing staff.
Quality|The degree to which a work product satisfies stated and implied needs of its stakeholders.
Quality assurance|Process-oriented, preventive activities that give confidence that quality requirements will be fulfilled.|QA
Quality control|Product-oriented activities that evaluate quality. Testing is a major form of it.|QC
Regression testing|Testing that checks whether a change has caused adverse effects in unchanged parts.
Residual risk|The risk that remains after the risk has been treated, for example by testing.
Retrospective|A meeting in which the team discusses what went well, what did not, and how to improve.
Review|A type of static testing in which people examine a work product to find anomalies or to evaluate it.
Risk|A potential event, hazard, threat or situation whose occurrence causes an adverse effect.
Risk analysis|Risk identification and risk assessment together.
Risk assessment|Categorizing risks, determining their likelihood, impact and level, prioritizing them and proposing how to handle them.
Risk control|Risk mitigation and risk monitoring together.
Risk identification|Finding and listing risks, for example with brainstorming, workshops or interviews.
Risk impact|The harm caused if the risk occurs.
Risk level|A measure of a risk, expressed by its likelihood and its impact.
Risk likelihood|The probability that the risk occurs, more than zero and less than one.
Risk management|The activities for analyzing and controlling risks.
Risk mitigation|Carrying out the actions that reduce the risk level.
Risk monitoring|Checking that mitigation is effective, getting better information, and noticing new risks.
Risk-based testing|A test approach in which test activities are selected, prioritized and managed based on risk analysis and risk control.
Root cause|The fundamental reason for a problem. Removing it can prevent similar defects.
Scribe|The person who collects anomalies and records decisions in a review. Also called the recorder.
Severity|The degree of impact that a defect has on stakeholders or requirements.
Shift left|Performing test activities earlier in the software development lifecycle.
Software development lifecycle|The phases and activities of developing software and how they relate to each other.|SDLC
State transition testing|A black-box technique that tests the states of a system and the transitions between them.
Statement coverage|The percentage of executable statements that the tests have exercised.
Static analysis|Evaluating a work product with a tool and without executing it, based on its structure.
Static testing|Testing without executing the software, through reviews and static analysis.
System integration testing|A test level that focuses on the interfaces between the system and other systems or external services.
System testing|A test level that focuses on the behavior and capabilities of the whole system.
Technical review|A review by technically qualified reviewers, led by a moderator, to reach consensus and decisions on a technical problem.
Test analysis|The activity that decides what to test. It finds testable features and defines test conditions.
Test approach|The way testing is done in a project, for example its levels, types, techniques, entry criteria and exit criteria.
Test automation|Using software to perform or support test activities.
Test basis|The information used for test analysis and design, such as requirements, user stories, designs or code.
Test case|A set of preconditions, inputs, actions, expected results and postconditions, based on test conditions.
Test charter|A short document with the objectives of an exploratory testing session.
Test completion|The activity that collects results and testware, records lessons learned and reports at a milestone.
Test completion report|A report at the end of a project, level or type that summarizes and evaluates the testing.
Test condition|Something testable in the test object, identified as a basis for testing.
Test control|Taking the corrective actions needed to meet the test objectives.
Test data|Data needed for test execution.
Test design|The activity that decides how to test. It turns test conditions into test cases and other testware.
Test execution|The activity that runs the tests, compares results, and logs and reports anomalies.
Test implementation|The activity that creates the testware needed for execution, such as test data, procedures, suites and the environment.
Test level|A group of test activities organized and managed together, such as component testing or system testing.
Test monitoring|Checking all test activities continuously and comparing progress with the plan.
Test object|The work product to be tested.
Test objective|The reason or purpose of testing.
Test plan|A document that describes the test objectives, resources, processes and schedule of a test project.
Test planning|The activity of defining test objectives and choosing an approach to reach them within the constraints.
Test procedure|A sequence of test cases in execution order, with the actions needed before and after.
Test process|The set of related test activities, from planning to completion.
Test progress report|A regular report during testing about progress, obstacles, metrics and new risks.
Test pyramid|A model that shows many small, fast tests at the bottom and few large, slow tests at the top.
Test result|The outcome of running a test, for example passed or failed.
Test strategy|A description of how testing is done in an organization, across projects.
Test technique|A procedure for defining test conditions, designing test cases and choosing test data.
Test type|A group of test activities for specific quality characteristics, such as functional testing.
Test-driven development|A test-first approach in which test cases direct the coding, followed by refactoring.|TDD
Testing|Activities to find defects and to evaluate the quality of software work products.
Testing quadrants|A model that groups tests by business or technology facing, and by supporting the team or critiquing the product.
Testware|Work products created during the test process, such as plans, cases, scripts, data and reports.
Traceability|The links between related work products, for example between requirements, test cases and results.
Validation|Checking whether the system meets the needs of users and other stakeholders in its real environment.
Verification|Checking whether the system meets its specified requirements.
Walkthrough|A review led by the author, for example to find anomalies, teach the reviewers or reach consensus.
White-box test technique|A test technique based on the internal structure and processing of the test object.
White-box testing|Testing based on the implementation or internal structure of the system.
Whole team approach|A way of working in which everyone with the right skills can do any task and everyone is responsible for quality.
Wideband Delphi|An estimation technique in which experts estimate alone, discuss differences and repeat until they agree.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
