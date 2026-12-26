/* Short definitions in our own words, based on the CTAL-TAE v2.0 syllabus. Every syllabus keyword has an entry. */
const G = `A/B testing|Showing two versions to different users and comparing the results in production.
Abstraction|An object-oriented principle: show what something does and hide how it does it.
Accessibility identifier|A fixed name for a UI element, set by the framework or a developer, that tests can use to find it.
API documentation|A description of an API with its parameters, headers, requests and responses. It is the baseline for API test automation.
API testing|Testing a system through its programming interfaces instead of the user interface.
Architecture transparency|Clear documentation of components and interfaces, so that tests can control and observe them at all test levels.
Assertion|A check in a test script that compares an actual result with the expected result.
Behavior-driven development|Working together on examples of behavior in the form given, when, then. The examples can run as automated tests.|BDD
Blue/green deployment|Running two production environments and switching the users from the old version to the new one.
Build environment|The place where the software is built and checked with low-level tests and static analysis, without deployment.
Business logic layer|The framework layer with everything that depends on the system under test.
Canary release|Giving a new version to a small group of users first to limit the risk.
Capture/playback|Recording actions on the system under test and replaying them as a test script.
Clean code|Principles for code that is easy to read and maintain, such as good names and short methods.
Configuration management|Controlling versions of test environments, test data and testware, so that they fit together.
Consumer-driven contract testing|Contract testing in which the consumer defines what it expects from the provider.
Continuous integration/continuous delivery|Building, testing and delivering software often and automatically.|CI/CD
Contract testing|Integration testing that checks if two services follow the agreed rules for their communication.
Controllability|How well tests can perform actions on the system under test through its interfaces.
Core libraries|The framework layer that is independent of any system under test and can be reused in other projects.
Correlation ID|A unique ID that follows one request through all systems. Also called a trace ID.
Dashboard|A page that shows test results and trends from several sources in charts.
Data aging|Keeping dates in the test data up to date, so that tests continue to work.
Data-driven testing|Running the same test script many times with different test data from a file or table.|DDT
Debug log|A log level with details that help to investigate a failure.
Design pattern|A proven solution for a common design problem in code.
DevSecOps|A way of working that combines development, security and operations with much automation.
Encapsulation|An object-oriented principle: keep data and the code that uses it together and protect them from outside.
Event subscription|A wait mechanism in which the system under test tells the test that something has happened. The most reliable one.
Facade pattern|A design pattern that hides details and shows only what the testers need.
Feature toggle|A switch that turns a feature on or off. In testware it can decide which test suites run.
Flow model pattern|A design pattern that adds a layer of user actions on top of page objects, so that scripts can reuse them.
Generic test automation architecture|An abstract design of the capabilities and interfaces that a test automation architecture needs.|gTAA
GUI testing|Testing a system through its graphical user interface.
Hard-coded wait|Waiting a fixed time in a script. It causes many failures, because response times change.
Hardcoding|Writing fixed values into the code, so that they are difficult to change.
In-sprint automation|Finishing the automated tests in the same sprint as the feature.
Inheritance|An object-oriented principle: a class takes over data and functions from another class.
Integration environment|An environment where a release candidate is connected to other systems and tested as a black box.
Intermittent failure|A failure that appears only sometimes. It is hard to analyze.
Intrusiveness|How much a test tool changes the behavior of the system under test.
Keyword-driven testing|Writing test cases as a list of keywords with test data.|KDT
Linear scripting|Writing simple scripts step by step without own test libraries.
Local development environment|The computer of a developer, where code is written and first tested.
Locator|The value that a test uses to find an element in the user interface.
Low-code test automation|Tools that need little programming. They show the generated code, so it can be changed.
Measurement|Finding a value for something, for example the time that a test takes.
Metric|A scale and a method for measuring.
Model-based testing|Testing based on a model of the system. Tools can generate test cases from the model.|MBT
No-code test automation|Tools that create automated tests without showing any code.
Observability|How well tests can see what happens inside the system under test through its interfaces.
Page object pattern|A design pattern that keeps the elements of a page in one class, so that a change is made in one place.
Pilot project|A small, short project that shows whether a tool or solution fits.
Pipeline|A chain of automatic steps that builds, tests and deploys software.
Polling|Checking again and again if something has happened. It needs a timeout.
Polymorphism|An object-oriented principle: different objects react to the same call in their own way.
Preproduction environment|An environment that is as close to production as possible, used for non-functional and user acceptance tests.
Production environment|The environment where real users work with the system.
Provider-driven contract testing|Contract testing in which the provider defines how its service works.
Race condition|A problem where the result depends on which action happens first.
Release candidate|A version that can be released if the tests find no serious problems.
Risk|Something that could happen and would have a negative effect.
Root cause analysis|Searching for the real reason of a failure.
Schema validation|Checking if data has the required elements and types that are defined in a schema.
Self-healing|Automatic repair of a test when a locator has changed, often with AI.
Singleton pattern|A design pattern that makes sure there is only one object of a kind, for example one driver.
SOLID principles|Five design principles that make object-oriented code easier to maintain and extend.
Static analysis|Checking code or other work products with a tool, without running them.
Structured scripting|Writing scripts with libraries of reusable steps.
System under test|The system that is being tested.|SUT
TAS failure|A test status for problems that are not caused by a defect in the system under test.
Teardown|Steps that clean up after a test or test suite.
Test adaptation layer|The part of the architecture with adaptors that connect automated tests to the system under test.
Test automation|Using software to control, run and check tests.
Test automation architecture|The technical design of a test automation solution.|TAA
Test automation engineer|A person who designs, builds and maintains test automation.|TAE
Test automation framework|The foundation of a test automation solution, with a test harness, libraries, scripts and suites.|TAF
Test automation solution|Everything that is needed to automate testing in a project: tools, framework, testware and connections.|TAS
Test definition|The capability to define and implement test cases separately from the system under test and the tools.
Test execution|Running tests and recording the results.
Test fixture|Things that must be ready for a test, such as an environment, data and preconditions.
Test generation|Creating test cases automatically from a model. An optional capability.
Test harness|The drivers, stubs and tools that are needed to run tests. Also called a test runner here.
Test histogram|A chart of test results over time that helps to find fragile test cases.
Test log|A record of what happened during a test run, with times and details.
Test oracle|A source that tells you the expected result.
Test progress report|A short report on the results and the status of testing, adapted to its readers.
Test script|A list of instructions for running a test, usually as code.
Test step|One single action in a test case, with its expected result if there is one.
Test suite|A group of test cases or scripts that are run together.
Test-driven development|Writing a failing test first, then the code, then improving the code: red, green, refactor.|TDD
Testability|How easy it is to test a system.
Testware|Everything that is created for testing, such as test cases, scripts, data and environments.
Trace log|A log level with even more details than debug.
User journey|The steps that a person takes to reach a goal with the system.
Version control|Storing versions of files, so that changes can be followed and undone.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
