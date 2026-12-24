/* Short definitions in our own words, based on the CTAL-TA v4.0 syllabus. Every syllabus keyword has an entry. */
const G = `Accessibility|How well people with disabilities or language barriers can use a system.
Action keyword|A keyword that does something with the test object or the test environment.
Activity diagram|A diagram that shows a workflow with actions, decisions and parallel flows.
Ad hoc reviewing|A review without guidance. The result depends on the skills of the reviewers.
Adaptability|How well a system can be adapted to different hardware, software or other environments.
Anomaly|Something that differs from what is expected. It may or may not be a defect.
Anonymized data|Data from which all information that identifies people has been removed.
Base choice coverage|A combinatorial criterion: start with the most important values and change one parameter at a time.
Behavior-based test technique|A technique that derives tests from the dynamic, state-dependent behavior of the test item.
Checklist-based reviewing|A review with a list of points to check.
Checklist-based testing|Experience-based testing with a list of points that should be checked.
Checksum|The number of rules of the full decision table that a minimized table represents.
Closed border|A border that belongs to the partition, defined with ≤, ≥ or =.
Coexistence|The ability of systems to share an environment without disturbing each other.
Combinatorial testing|Testing combinations of values of several parameters.
Compatibility|How well a system works together with others or next to others.
Coverage-based testing|Selecting a small number of tests that reach as much coverage as possible.
Crowd testing|Testing by a large group of people with different backgrounds, places and devices.
CRUD matrix|A table that shows which function creates, reads, updates or deletes which entity.
CRUD testing|Testing the lifecycle of data entities: create, read, update and delete.
Data-based test technique|A technique that derives tests from the input data and its domain.
Decision table testing|Testing combinations of conditions and the actions that follow from them.
Defect arrival pattern|The number of defects found over time, compared with a theoretical model.
Defect cluster|A small part of the software that contains many of the defects.
Defect detection percentage|Defects found by a test level, divided by these defects plus the escaped ones.|DDP
Defect prevention|Actions that stop defects from being made, from spreading or from coming back.
Defect removal efficiency|The share of all defects that were removed before the release.|DRE
Domain testing|Testing the borders of partitions that are defined by one or more variables.
Equivalence partition|A set of values that the system should treat in the same way.
Exception|A scenario in which the goal of the use case is not reached.
Experience-based testing|Testing that uses the knowledge and experience of the testers.
Extension|An alternative scenario that still reaches the goal of the use case.
Fidelity|How closely a test environment item represents the production environment.
Flexibility|How well a system can be adapted to changes in its use or environment.|portability
Functional appropriateness|How well the functions help users to do their tasks.
Functional completeness|Whether all specified tasks and user objectives are covered by functions.
Functional correctness|Whether the results of the functions are right.
Functional suitability|How well the functions meet the needs. It includes completeness, correctness and appropriateness.
Functional testing|Testing what the system does.
High-level test case|A test case without concrete values.|abstract test case,logical test case
History-based testing|Selecting regression tests based on the results of earlier test runs.
Impact analysis|Finding out which parts and tests are affected by a change.
IN point|A point inside the partition that is not an ON point.
Installability|How well a system can be installed, updated and uninstalled.
Interaction capability|How well users can work with a system to complete their tasks.
Interoperability|The ability of systems to exchange information and use it.
Keyword|A word for an action or a check that is used in test scripts.
Keyword-driven testing|Writing test scripts with keywords that describe actions and checks.
Low-level test case|A test case with concrete values and expected results.|concrete test case,physical test case
Main scenario|The typical way to reach the goal of a use case.|happy path
Metamorphic relation|A rule that says how the result should change when the input is changed.
Metamorphic testing|Creating new test cases from an existing one with a metamorphic relation and checking the relation.
Model-based testing|Creating tests from a model of the test object.|MBT
N-switch coverage|Coverage of sequences of N+1 transitions in a state model.
OFF point|The point next to the ON point on the other side of the border. For an open border, it lies on the border.
ON point|For a closed border, a point on the border. For an open border, the closest point inside the partition.
Open border|A border that does not belong to the partition, defined with <, > or ≠.
Operational profile|A description of how users typically work with a system.
Orthogonal defect classification|A method that describes each defect with attributes that do not overlap.|ODC
OUT point|A point outside the partition that is not an OFF point.
Pairwise testing|Testing each pair of values of any two parameters at least once.
Persona|An invented but realistic person who represents a group of users.
Perspective-based reading|A review from the point of view of a stakeholder, who also tries to create a work product from the document.
Phase containment|Finding and removing defects in the same phase in which they were made.
Phase containment effectiveness|The share of the defects of a phase that were removed in the same phase.|PCE
Product risk|A risk that the product does not meet quality needs.
Property-based testing|Checking a defined relation between the input and the result of a test case.
Pseudo-oracle|An independent system with the same specification that supplies expected results.
Pseudonymized data|Data in which personal information is replaced by artificial identifiers.
Random testing|Selecting test data by chance from the input domain.
Regression testing|Testing after a change to check that unchanged parts still work.
Reliable domain coverage|One ON, OFF, IN and OUT point for each border with <, ≤, > or ≥.
Review technique|A way to find anomalies in a document during an individual review.
Risk analysis|Finding risks and estimating their level.
Risk assessment|Estimating the level of a risk, for example its likelihood and damage.
Risk control|Reducing risks and watching them over time.
Risk identification|Finding out what could go wrong.
Risk mitigation|Actions that make a risk smaller, such as testing.
Risk monitoring|Watching risks and updating their level over time.
Risk-based testing|Choosing and prioritizing tests by the level of risk.
Role-based reviewing|A review in which each reviewer takes the role of a user or of a person in the organization.
Root cause analysis|Looking for the real cause of defects to stop them from coming back.|RCA
Round-trip coverage|Coverage of loops in a state model that start and end in the same state.
Rule-based test technique|A technique that derives tests from rules that do not depend on states.
Scenario-based reviewing|A review that simulates a process step by step.
Scenario-based testing|Testing with realistic sequences of actions.
Session sheet|A document with notes, results and questions from a test session.
Session-based testing|Exploratory testing in time-limited sessions with a test charter.
Simplified domain coverage|One ON and one OFF point for each border with <, ≤, > or ≥.
Smoke test|A quick test that shows whether the main functions or the environment work.
Software development lifecycle|The activities from the idea to the end of use of software, and their order.|SDLC
State transition testing|Testing the changes between the states of a system.
Test analysis|Finding out what to test and defining test conditions.
Test analyst|The person who is responsible for testing the business side of the software.|TA
Test case|Preconditions, inputs, actions and expected results for a test.
Test charter|The mission of a test session: what to explore, with what and to find what.
Test condition|Something that can be tested, such as a function or a feature.
Test data|Data that is needed to run tests.
Test design|Finding out how to test and creating test cases.
Test double|A replacement for a component during testing, such as a stub or a driver.
Test environment|Hardware, software, data and tools that are needed to run tests.
Test execution|Running tests and comparing actual and expected results.
Test gap analysis|Finding recent code changes that have not been tested.
Test implementation|Preparing everything that is needed to run the tests.
Test oracle|A source used to determine the expected result of a test.
Test oracle problem|The situation in which expected results cannot be determined at reasonable cost.
Test result|The outcome of a test, such as passed or failed.
Test script|A sequence of instructions to run a test.
Testware|All work products of testing, such as test cases, data and scripts.
Traceability|Links between work products, for example from a requirement to its test cases.
Usability|How well users can reach their goals with a system.
Use case|A description of the interaction between a user and a system.
User experience|What users feel and think before, during and after using a system.|UX
Verification keyword|A keyword that compares the actual with the expected result.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
