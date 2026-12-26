/* Short definitions in our own words, based on the CT-TAS v1.0 syllabus. Every syllabus keyword has an entry. */
const G = `API testing|Testing the functions of a service through its programming interface, with real data and connections.
Backup and restore testing|Testing if a backup works and if the system can go back to an earlier point.
Bottom-up approach|Improving the test distribution from the lowest level: component tests first.
Build orchestration tool|A tool that starts and controls the pipelines for building and testing.
Call graph|A picture of which APIs call each other. It shows consumers and producers.
Canary release|Giving a new version to a few users first to limit the risk.
Chaos engineering|Causing failures on purpose to see if a system can recover.
Code coverage|The percentage of code lines that are run by component tests.
Competency and skill matrix|A table that shows what the team knows and where knowledge is missing.
Component|A part of a system that can be tested alone.
Component integration testing|Testing how components work together, often with test doubles.
Component testing|Testing single components in isolation. Often called unit testing.
Configuration management|Controlling versions of testware, tools and documents.
Confirmation testing|Testing after a fix to check that the defect is really gone.
Container|A package with software and everything it needs, so that it runs the same way everywhere.
Continuous integration/continuous delivery|Building, testing and delivering software often and automatically.|CI/CD
Continuous testing|Running tests all the time, for example after each code change, to get quick feedback.
Contract testing|Testing if two services follow the agreed rules for their communication.
Coverage|How much of something is tested, as a percentage.
Dark launch|Releasing a feature without telling the users, to see how it behaves in production.
Data provisioning|Making test data available before the tests run.
Defect cluster|A small part of the system that contains many defects.
DevOps|A way of working that joins software development and operations and automates the work between them.
Device farm|A service with many real devices for testing.
Driver|Code that calls the component you want to test.
End-to-end testing|Testing a complete user scenario through the whole system.
Exploratory testing|Learning, designing and running tests at the same time, without a fixed script.
Failover testing|Testing if a system recovers when hardware or another part goes offline.
First-time deployment|Installing a test automation solution for the first time.
Floating license|A license that several people can share, but not all at the same time.
Flow model pattern|A design pattern that stores user actions in one place, so that scripts can reuse them.
Functional completeness|How well the functions cover all tasks and goals of the users.
Functional coverage|The percentage of functional requirements that automated tests cover.
Functional overlap|The same test steps repeated in several test cases. A reusable component removes it.
Greenfield project|A new project that starts without existing software.
Host machine|A computer or device where the test automation software is installed and runs.
Hourglass|A test distribution with many UI and component tests, but almost no service tests.
Ice cream cone|A test distribution with many UI tests and few component tests. The pyramid upside down.
In-sprint test automation|Finishing the automated tests in the same sprint as the user story.
Legacy system|An old system that is still in use.
License per user or machine|A license for a certain person or computer.
Mainframe|A large central computer, often used through a terminal. Low-level tests are difficult there.
Maintenance deployment|Deploying an update of a test automation solution that already exists.
Microservices|An architecture of many small services that communicate with each other.
Minimum viable product|The smallest version that is already useful. A good first step for a new solution.|MVP
Mock|A test double that also checks how it is called.
Observability|How well you can see from outside what happens in a system, for example in production.
Open-source tool|A tool without license costs whose code can be used and changed.
Operational acceptance testing|Checking if a system is ready for production, for example with failover and backup tests.
Outsourcing|Paying another company to do the work, with its own people and tools.
Parallel execution|Running several tests at the same time to save time.
Pass-fail ratio|The number of tests that passed divided by the number that failed.
Performance efficiency testing|Testing how fast a system is and how many resources it uses, for example under load.
Pilot project|A small project that shows whether a tool or approach works.
Pipeline|A chain of automatic steps that builds, tests and deploys software.
Platform|The place where the test automation runs, such as a cloud, virtual machines or containers.
Precondition|What must be true before a test can start, for example a user account that exists.
Quality gate|A check that software must pass before it can go to the next phase.
Regression testing|Testing again after a change to find new problems in parts that worked before.
Release notes|A document about a new version, with changes and known defects.
Requirements traceability matrix|A table that connects requirements with test cases and shows gaps.
Return on investment|What you save compared with what you spend: savings divided by investment.|ROI
Runtime license|A license where you pay for the time you use, common with cloud providers.
Service level agreement|A contract about the quality of a service, for example how often it must be available.|SLA
Service testing|The middle level of the test pyramid: component integration, contract and API testing.
Setup script|A script that prepares test data or the environment before the real tests.
Shift left|Moving testing to an earlier point in the lifecycle.
Shift right|Testing later, in pre-production or production, to learn from real use.
Smoke test suite|A small group of tests for the most important functions.
Software development lifecycle|The phases and activities of developing software.|SDLC
Stakeholder|A person or group that is interested in or affected by the work.
Static code analysis|Checking code with a tool without running it, for example for security problems.
Stub|A test double that gives fixed answers.
Subject matter expert|A person who knows a topic or business area very well.|SME
System under test|The system that is being tested.|SUT
Test automation approach|The way in which a team automates its tests, for example which test levels it uses.
Test automation architecture|The technical design of a test automation solution.|TAA
Test automation engineer|A person who designs, builds and maintains test automation.|TAE
Test automation framework|The foundation of the automation: scripts, libraries, templates and documentation.|TAF
Test automation solution|Everything that is needed to automate testing in a project.|TAS
Test automation strategy|The plan for reaching the goals of test automation in a project or organization.
Test condition|Something that can be tested, for example a function or a quality characteristic.
Test distribution|How the tests are spread over the test levels.
Test double|A simple replacement for a real part, such as a mock or a stub.
Test environment|Hardware, software, data and tools that are needed for testing.
Test fixture|A fixed starting point for tests, such as a predefined set of data.
Test harness|The stubs, drivers and interfaces that are needed to run tests.
Test interdependency|When a test needs the result of another test, for example an order ID.
Test level|A group of test activities that belong together, for example component testing or system testing.
Test pyramid|A model with many fast tests at the bottom and few slow tests at the top.
Test report|A summary of test results for the people who need them.
Test suite|A group of test cases that are run together.
Testability|How easy it is to test a system.
Transitioning costs|The extra costs while manual and automated testing run side by side.
Turning point|The moment when the savings are as high as the investment.
Umbrella|A test distribution that consists almost only of UI tests.
V-model|A sequential model in which each development phase has a matching test level.
Virtual machine|A computer that exists only as software on another computer.
Waterfall model|A sequential model in which one phase starts after the other has ended.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
