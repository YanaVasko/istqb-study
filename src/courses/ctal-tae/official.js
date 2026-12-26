/* Official ISTQB sample exam questions, answers and rationales for CTAL-TAE v2.0.
   Source: istqb.org, Sample Exam set A v2.4 and its answer document.
   © International Software Testing Qualifications Board (ISTQB®). Extracts for non-commercial use, source acknowledged.
   Wording is unchanged; layout (line breaks, tables) is adapted for the app, and wrong option letters in the answer document are corrected. */
export const SAMPLE_A = [
 {
  "id": "tae-a-01",
  "lo": "TAE-1.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is a limitation of test automation?",
  "opts": [
   "Only usability tests can be automated effectively",
   "Test automation can be executed only after system testing is done",
   "Test automation can only check results that can be verified visually",
   "Test automation can only check results that can be verified by code"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Test automation can be performed before and after system testing.\nb) Is not correct. It refers to non-existing limitation.\nc) Is not correct. Test automation is not limited to check only the results that can be verified visually.\nd) Is correct. As in syllabus: \"Test automation can only check test results that can be verified by an automated test oracle\". This is a limitation and means that results of the automated scripts are verified by the machine which is programmed to do so (code)."
 },
 {
  "id": "tae-a-02",
  "lo": "TAE-1.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is true about test automation and the SDLC?",
  "opts": [
   "In Agile software development automated tests focus more on acceptance tests than on component tests",
   "In Agile software development automated tests focus more on component tests than on acceptance tests",
   "In the V-model automated test execution must be performed after manual test execution",
   "In the V-model implementation of test automation is performed throughout the whole software development cycle"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. In Agile software development, automated component tests are higher in volume compared to automated acceptance tests.\nb) Is correct. In Agile software development, automated component tests are higher in volume compared to automated acceptance tests.\nc) Is not correct. There is no such rule in the V-model.\nd) Is not correct. V-model test planning, including planning of test automation, is performed in the early phase of the software development lifecycle."
 },
 {
  "id": "tae-a-03",
  "lo": "TAE-1.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Which one of the following factors is NOT necessary to consider when selecting suitable test tools?",
  "opts": [
   "SUT architecture",
   "Actual composition and experience of the test team",
   "Licensing and support of the test tool",
   "Quality of the SUT requirements"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. The SUT architecture should be considered.\nb) Is not correct. The actual composition and experience of the test team needs to be evaluated.\nc) Is not correct. It is necessary to have knowledge about the licensing and support of the tool.\nd) Is correct. The quality of the SUT requirements is not directly related to selecting the tool itself."
 },
 {
  "id": "tae-a-04",
  "lo": "TAE-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "When a system is designed for testability, one of the characteristics is that the test automation framework (TAF) can access interfaces to perform actions on the system. What is this characteristic called?",
  "opts": [
   "Observability",
   "Controllability",
   "Maintainability",
   "Interoperability"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Observability means to give insight into the system.\nb) Is correct. See Chapter 2.1.1 of the syllabus.\nc) Is not correct. Maintainability is a quality characteristic.\nd) Is not correct. Interoperability is also a quality characteristic."
 },
 {
  "id": "tae-a-05",
  "lo": "TAE-2.1.2",
  "k": "K2",
  "pts": 1,
  "q": "What type of test automation is mainly performed in the Preproduction environment?",
  "opts": [
   "Component testing",
   "Performance efficiency testing and user acceptance testing",
   "Static analysis",
   "Component Integration testing"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Component testing is performed in a build and development environment.\nb) Is correct. It is necessary to perform performance efficiency testing and user acceptance testing in a preproduction environment to test real world scenarios.\nc) Is not correct. Static analysis is usually done at the development environment.\nd) Is not correct. Component integration testing is done at the development environment."
 },
 {
  "id": "tae-a-06",
  "lo": "TAE-2.1.2",
  "k": "K2",
  "pts": 1,
  "q": "In which environment is a fully automated test suite typically executed against a release candidate for the first time?",
  "opts": [
   "Preproduction/staging environment",
   "Build environment",
   "Production/operational environment",
   "Integration/test environment"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Preproduction or staging environment testing has less focus on functional aspects.\nb) Is not correct. A build environment is not ready for more robust test execution.\nc) Is not correct. Full functional test suites are not typically executed against products in production.\nd) Is correct. Robust user interface (UI), and application programming interface (API) test suites are typically executed against fully integrated systems."
 },
 {
  "id": "tae-a-07",
  "lo": "TAE-2.2.1",
  "k": "K4",
  "pts": 3,
  "q": "You are working for an IT company which is developing a built-in Android-based car multimedia system. The software contains several components working together. Developers are following the test-driven development approach. After the development of the software, it is delivered to another IT company which integrates the software with the hardware elements and sells them together to car manufacturers.\n\nWhich of the following should be considered during capturing the test automation requirements by the IT company you are working for?",
  "opts": [
   "Is it important for the test automation approach to support component testing?",
   "Should the test automation approach support beta testing?",
   "Is it important for the test automation approach to support the testing of the software in as many different types of cars as possible?",
   "Which tester roles should be supported by the test automation approach?",
   "Is it important for the test automation approach to support the mobile application store approval?"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. Component testing is performed by the developing IT company.\nb) Is not correct. Beta testing is not performed.\nc) Is not correct. The testing of as many different types of cars as possible is performed by the integrator IT company.\nd) Is correct. Automated component tests are designed and executed by the developers.\ne) Is not correct. The test automation approach to support the mobile application store approval is not performed."
 },
 {
  "id": "tae-a-08",
  "lo": "TAE-2.2.2",
  "k": "K4",
  "pts": 3,
  "q": "You are evaluating test automation tools. The following is a list of findings for one of the tools that were evaluated against the selection requirements:\n• The tool has a very informative dashboard which shows all the relevant test information about the SUT.\n• The tool includes a test logging component which logs all the necessary information that follows test execution and to troubleshoot problems found during the tests.\n• The tool includes a customizable test reporting component.\n• During the proof of concept, the tool performed very slowly against the SUT, compared to the other tools that were evaluated.\n• The current test environment is valid according to the release notes of the tool which means it fulfills the hardware and software requirements.\n\nWhat should be your next step regarding the selection of this tool?",
  "opts": [
   "Acquire more hardware resources for the SUT to decrease the performance degradation",
   "Turn off test logging to improve performance of the tool",
   "Recommend not selecting this tool",
   "Plan to migrate the SUT to another hardware/software environment where there is a possibility for the elimination of the tool overhead"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The test environment is valid according to the release notes.\nb) Is not correct. The test logging component is essential for troubleshooting.\nc) Is correct. The tool does not meet selection requirements.\nd) Is not correct. It is completely wrong to migrate the SUT."
 },
 {
  "id": "tae-a-09",
  "lo": "TAE-3.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Match the list of tasks in the Test Automation Architecture Capabilities below with its correct role name below.\n1. Mapping the abstract test cases to concrete test cases suitable for execution.\n2. Implementation of test cases and/or test suites.\n3. Test logging with detailed information about the test steps and actions.\n4. Mechanism for connecting to the SUT via protocols, and services.\nA. Test Definition\nB. Test Adaptation\nC. Test Generation\nD. Test Execution",
  "opts": [
   "1D, 2A, 3C, 4B",
   "1C, 2A, 3B, 4D",
   "1A, 2B, 3D, 4C",
   "1C, 2A, 3D, 4B"
  ],
  "ans": [
   3
  ],
  "official": "1-C. Test Generation. mapping the abstract test cases to concrete test cases suitable for execution. This is where model based testing tools support the automated design of test cases based on a test model.\n2-A. Test Definition. Implementation of test cases and/or test suites. This layer supports the definition and implementation of test cases and/or test suites.\n3-D. Test Execution. Test logging with detailed information about the test steps and actions. This layer provides a test execution tool to run the selected tests automatically, and a test logging and test reporting component.\n4-B. Test Adaptation. Mechanism for connecting to the SUT via protocols, and services. This layer provides functionality to adapt the automated tests for the various components or interfaces of the SUT. It provides different adaptors for integration mechanism.\na) 1D, 2A, 3C, 4B INCORRECT\nb) 1C, 2A, 3B, 4D INCORRECT\nc) 1A, 2B, 3D, 4C INCORRECT\nd) 1C, 2A, 3D, 4B CORRECT"
 },
 {
  "id": "tae-a-10",
  "lo": "TAE-3.1.2",
  "k": "K2",
  "pts": 1,
  "q": "As a Test Automation engineer You have encountered a problem during initial implementation of the test automation solution (TAS). The output from the system tests could not be translated back to the automated test cases to determine the test results.\n\nWhich option may have MOST LIKELY been a cause of the problem?",
  "opts": [
   "The test tool libraries were NOT designed to be updated upon each SUT version release.",
   "The integration to the SUT system under test was NOT setup via APIs.",
   "The SUT-Specific adaptors for the selected tool were NOT implemented.",
   "The SUT and the test management tool were NOT compatible."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The problem was found in the initial implementation and no updates were introduced yet.\nb) Is not correct. The integration method used does not matter whether it is via APIs or other mechanism.\nc) Is correct. The adaptors are necessary for the translation of the test results.\nd) Is not correct. The question does not mention test management tool incompatibility."
 },
 {
  "id": "tae-a-11",
  "lo": "TAE-3.1.3",
  "k": "K3",
  "pts": 2,
  "q": "You are working in an Android development team and have been maintaining a test automation framework. An additional development team has formed to build a new application. Your project manager asks you to build a test automation framework for this newly formed team. At first, you identify the components that could be reused in building that new framework, then start implementing the additional libraries based on the new application.\n\nIn which layer do you configure the connection to the new app?",
  "opts": [
   "Core libraries layer",
   "Test scripts layer",
   "Feature files layer",
   "Business logic layer"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Core libraries should be application independent and generic.\nb) Is not correct. Test scripts should only contain test scripts and no configuration.\nc) Is not correct. Feature files contain scenarios written in the Gherkin language.\nd) Is correct. The business logic layer is used to set up the TAF to run against the SUT."
 },
 {
  "id": "tae-a-12",
  "lo": "TAE-3.1.4",
  "k": "K3",
  "pts": 2,
  "q": "You are working on a test automation project that is used to automate GUI testing of a web-based public transport service. The project has a limited timescale. There are manual test cases which can be automated first. One of the goals is to implement test cases directly into the automated test scripts.\n\nWhich technique or approach should be used for automating test cases to meet the goals?",
  "opts": [
   "Using the keyword-driven test technique",
   "Using the behavior-driven development approach",
   "Using the capture/playback test automation approach",
   "Using the data-driven test automation technique"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Keyword-driven testing is too complex for this solution.\nb) Is not correct. Behavior-driven development is too complex and is not necessary.\nc) Is correct. Capture/playback test automation is easy to set up.\nd) Is not correct. Data-driven test automation is too complex and is not necessary."
 },
 {
  "id": "tae-a-13",
  "lo": "TAE-3.1.4",
  "k": "K3",
  "pts": 2,
  "q": "You join a company where manual testing is mature, but test automation has been abandoned for a while now. The testers have generated a massive amount of test data and are typically using 10 to 20 variations per scenario. After your initial review, you see that the TAF (Test Automation Framework) can easily be fixed, but the test cases need to be completely revamped.\n\nWhich of the following test automation approaches should you choose to achieve great results quickly?",
  "opts": [
   "Data-driven testing",
   "Behavior-driven development",
   "Capture/playback",
   "Acceptance test-driven development"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The test data is already available and can be reused to increase the test case count.\nb) Is not correct. Behavior-driven development requires involvement from business representatives, and in this case, there is no specific mention whether the business is involved.\nc) Is not correct. Capture/playback would be a slow and costly solution, while the test data is already present.\nd) Is not correct. Acceptance test-driven development is not an automation approach."
 },
 {
  "id": "tae-a-14",
  "lo": "TAE-3.1.5",
  "k": "K3",
  "pts": 2,
  "q": "You are working on a test automation project that is used to automate GUI testing of an e-commerce site. The site contains a digital assistant which helps users to set up their accounts, their name, billing address, shipping address, and security credentials. Currently, the development of the software is in a phase where usability testers check the digital assistant and give recommendations on necessary changes. This is done iteratively; the developers modify the graphical user interface (GUI), and the usability testers check the modifications, and do usability testing again.\n\nWhich design pattern is the best implemented in this case?",
  "opts": [
   "Implement the page object pattern and store all the user actions associated with the GUI elements in the relevant page models",
   "Implement the flow model pattern, store all the web elements in the relevant page models, and store all the user actions associated with the GUI elements in the relevant flow models",
   "Implement the facade design pattern and provide interfaces for the GUI elements to hide the used internal locator mechanism",
   "Implement the singleton design pattern and create a single piece of code to handle the locating of elements"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Storing the user actions in the page model class files will not allow easy reuse and maintainability of complex user flows.\nb) Is correct. The flow model pattern combines usage of page models and flow models, storing the structure and logic of the application in class files with different purposes, and is typically used when the SUT’s structure changes frequently.\nc) Is not correct. Facades provide a simplified interface to a larger body of code.\nd) Is not correct. The singleton design pattern does not solve the problem in this case."
 },
 {
  "id": "tae-a-15",
  "lo": "TAE-4.1.1",
  "k": "K3",
  "pts": 2,
  "q": "The senior management wants to implement a TAS in your organization and asks you to lead this initiative. You have been given directions to start a pilot project.\n\nWhich of the following statements best describes the objective of this pilot project?\ni. Document the SUT parts which have not been documented during the development\nii. Identify the metrics and the measurement methods to monitor the SUT in the production environment\niii. Analyze defects found during the testing of the TAS\niv. Evaluate licensing options and corporation rules\nv. Select the most suitable commercial off-the-shelf or open-source tool",
  "opts": [
   "i, ii and iii are valid objectives of the pilot project",
   "ii and iv are valid objectives of the pilot project",
   "i, ii and v are valid objectives of the pilot project",
   "iv and v are valid objectives of the pilot project"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. i, ii and iii are not valid objectives of the pilot project.\nb) Is not correct. ii is not a valid objective of the pilot project.\nc) Is not correct. i and ii are not valid objectives of the pilot project.\nd) Is correct. iv and v are valid objectives of the pilot project."
 },
 {
  "id": "tae-a-16",
  "lo": "TAE-4.2.1",
  "k": "K4",
  "pts": 3,
  "q": "You are tasked with implementing a Test Automation Solution (TAS) for functional suitability tests that must be executed automatically after each daily build. The TAS needs to integrate seamlessly with the existing CI/CD pipeline and provide quick feedback on the software's quality. However, you've identified several potential risks that could impact the successful deployment and operation of the TAS.\n\nAs the test automation engineer, you need to analyze the deployment risks associated with implementing the TAS and determine the BEST mitigation strategies for each risk. Your goal is to ensure a smooth integration of the TAS into the existing development process while maintaining the quality and reliability of the testing process.\n\nWhich of the following BEST matches the deployment risks with their appropriate mitigation strategies?\n1. Test execution not triggered by the build\n2. Only the full test suite can be executed\n3. Test data unavailable when starting the test\n4. Difficulty in troubleshooting failed tests\nA. Log detailed information during test execution\nB. Integrate test automation into the CI/CD pipeline\nC. Use third-party tools to generate test data\nD. Utilize test harnesses and test fixtures",
  "opts": [
   "1-B, 2-A, 3-D, 4-C",
   "1-A, 2-B, 3-C, 4-D",
   "1-B, 2-D, 3-C, 4-A",
   "1-D, 2-B, 3-C, 4-A"
  ],
  "ans": [
   2
  ],
  "official": "a) 1-B: Integrating test automation into the CI/CD pipeline ensures test execution is triggered by the build.\nb) 2-D: Test harnesses and fixtures allow for more flexible test execution, not limited to full suite runs.\nc) 3-C: Third-party tools can help generate test data when it's not readily available.\nd) 4-A: Detailed logging during test execution aids in troubleshooting failed tests.\nCorrect answer is c)"
 },
 {
  "id": "tae-a-17",
  "lo": "TAE-4.3.1",
  "k": "K2",
  "pts": 1,
  "q": "Which one of the following is an important factor to improve code maintainability?",
  "opts": [
   "Define generic functions with all the necessary parameters",
   "Let developers uniquely name code variables",
   "Use static analyzers to keep the code clean",
   "Hardcode values to easily understand their meaning"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This answer does not improve code maintainability.\nb) Is not correct. Uniquely naming code variables does not improve code maintainability.\nc) Is correct. Using static analyzers improves code maintainability.\nd) Is not correct. Hard coding values does not improve code maintainability."
 },
 {
  "id": "tae-a-18",
  "lo": "TAE-4.3.1",
  "k": "K2",
  "pts": 1,
  "q": "What is the most effective way to reduce the maintenance time for test automation code?",
  "opts": [
   "Keep the code outside of a version control system",
   "Embed static data directly within the test scripts for easier access",
   "Apply design patterns in your test automation framework",
   "Regularly rewrite test scripts from scratch instead of reusing existing components"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Storing the code outside of a version control system makes it more difficult for test automation engineers (TAEs) to manage, track, and collaborate on code effectively.\nb) Is not correct. Hardcoding data in test scripts is not recommended, as it makes the scripts inflexible and difficult to maintain when changes are required.\nc) Is correct. Structuring the test automation code using design patterns improves reusability and scalability, reducing the time needed for maintenance.\nd) Is not correct. Regularly rewriting test scripts from scratch is inefficient and leads to unnecessary work. Reusing existing components is more effective in reducing maintenance time."
 },
 {
  "id": "tae-a-19",
  "lo": "TAE-5.1.1",
  "k": "K3",
  "pts": 2,
  "q": "There is an IT company which develops an often-changing financial software product using the Agile software development model. The development, the integration and the deployment processes are highly automated. There is a CI/CD pipeline currently established. You are working on a TAS. The goal is to create a TAS which can be used for as many test automation purposes as possible.\n\nWhich of the following options are valid purposes for test automation in this case?",
  "opts": [
   "Run a regression test suite every night",
   "Execute a build of a component",
   "Run a static code analysis",
   "Execute an automated performance efficiency test in the CI/CD pipeline",
   "Package and deploy the application as part of the deployment phase"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. Regression testing is necessary, and it can be incorporated into the CI/CD pipeline.\nb) Is not correct. Executing a build is not a test automation task.\nc) Is not correct. Static code analysis is not a test automation task.\nd) Is correct. Performance efficiency tests can be automated.\ne) Is not correct. Packaging and deployment are not test automation tasks."
 },
 {
  "id": "tae-a-20",
  "lo": "TAE-5.1.1",
  "k": "K3",
  "pts": 2,
  "q": "Which statement is correct?",
  "opts": [
   "Tests are not executed as part of the deployment phase",
   "Tests are not executed as a separate pipeline, triggered by the successful deployment",
   "Test cases do not act as a quality gate when different automated test suites will run on each deployment",
   "Pipelines are not recommended for regression testing due to the extensive scope and size of these tests"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Tests are executed during deployment.\nb) Is not correct. Tests are triggered to execute after successful deployment.\nc) Is correct. It is not a correct statement since tests do not act as quality gates for deployment.\nd) Is not correct. Pipelines are an excellent solution for periodic testing, such as regression tests, and the size of these tests does not impact their effectiveness."
 },
 {
  "id": "tae-a-21",
  "lo": "TAE-5.1.2",
  "k": "K2",
  "pts": 1,
  "q": "How is configuration management used in test automation?",
  "opts": [
   "It enables the management of test data and test environment configurations",
   "The SUT configuration can be stored and easily removed",
   "It enables management of user rights for accessing test automation",
   "Test automation results can easily be analyzed"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Test data and test environment configurations can be under configuration management.\nb) Is not correct. The SUT configuration can be under configuration management, but it is not related to test automation.\nc) Is not correct. User rights management is not related to configuration management.\nd) Is not correct. Configuration management does not support test automation results analysis."
 },
 {
  "id": "tae-a-22",
  "lo": "TAE-5.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which item below is NOT part of the test environment configuration?",
  "opts": [
   "Uniform resource locators (URLs)",
   "Credentials",
   "Test data",
   "Common core library"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. URLs are part of the test environment configuration.\nb) Is not correct. Credentials are part of the test environment configuration.\nc) Is not correct. Test data is part of the test environment configuration.\nd) Is correct. The test environment configuration is a part of the common core library, not vice versa."
 },
 {
  "id": "tae-a-23",
  "lo": "TAE-5.1.3",
  "k": "K2",
  "pts": 1,
  "q": "How does contract testing NOT contribute to API test automation dependencies in an infrastructure?",
  "opts": [
   "Ensures that APIs adhere to predefined contracts for communication",
   "Can be used to test the communication of microservices",
   "Validates the compatibility of two separate systems",
   "Verifies whether a system satisfies its contractual requirements"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Contract testing ensures APIs follow predefined communication agreements, helping manage API dependencies.\nb) Is not correct. Contract testing can be used to test communication between microservices.\nc) Is not correct. Contract testing can validate the compatibility of two separate systems.\nd) Is correct. Contract testing has no relation to the contractual requirements."
 },
 {
  "id": "tae-a-24",
  "lo": "TAE-5.1.3",
  "k": "K2",
  "pts": 1,
  "q": "You are on a project where the teams are working on breaking down an old monolithic web service into several microservices. Which of the following documents can assist you in identifying dependencies and developing your Test Automation Solution (TAS) for API testing?\ni. Application programming interface (API) specification\nii. System architecture diagram\niii. Test strategy\niv. Release notes",
  "opts": [
   "i, ii, and iv",
   "i and ii",
   "ii, iii, and iv",
   "i"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Release notes do not help to learn the API connections and details.\nb) Is correct - API specification provides details about endpoints, and the system architecture diagram shows the relationships between different components.\nc) Is not correct - The test strategy and release notes don't provide specific information about API dependencies needed for building a TAS.\nd) Is not correct - The API specification alone is not sufficient; the system architecture diagram is also needed to understand the relationships between different services."
 },
 {
  "id": "tae-a-25",
  "lo": "TAE-6.1.1",
  "k": "K3",
  "pts": 2,
  "q": "You are working on a test automation project that is used to automate GUI testing of an online web shop. The web shop contains a wizard which helps users to set up their accounts, their name, billing address, shipping address, and security credentials. During the test automation, the steps of the wizard are recorded first. Screenshots are taken and stored during these steps. We consider these as the baseline. The baseline was then rerun with no change to the SUT and all tests passed.\n\nAfter the developers submit a change to the wizard, the recorded test scripts are played back, and the screenshots of each step are compared with the baseline screenshots. During a playback, all test cases failed, even though the visible content seems unchanged.\n\nWhat could be the cause?",
  "opts": [
   "An internally used technical session ID is also recorded, which changes during the playback. This should be substituted with variables to avoid failures.",
   "Screenshots are not correctly associated with the test steps, leading to comparisons being made in the wrong order.",
   "The failure occurred because relying solely on screenshot comparisons led to inaccurate results.",
   "The date in the GUI header is different from the date when it was recorded. This date field should be excluded from the comparison",
   "Screenshots were captured in low resolution, causing details to be blurred, making the comparison unreliable."
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. Session IDs change with each session, causing screenshot differences even when content looks the same.\nb) Is not correct. Order isn’t relevant, as all screenshots fail, which wouldn’t happen if only order was the issue.\nc) Is not correct. This doesn’t explain why all comparisons fail when content appears unchanged.\nd) Is correct. Dynamic elements like dates in GUI can cause false negatives and should be excluded from comparisons.\ne) Is not correct. Browser zoom changes are unlikely to cause all failures if content appears identical to the human eye."
 },
 {
  "id": "tae-a-26",
  "lo": "TAE-6.1.1",
  "k": "K3",
  "pts": 2,
  "q": "You are working on a project where you are responsible to extend the current TAF that is used for web service testing, with additional test logging capabilities. The TAF uses a third-party tool to create file logs and an HTML report to quickly visualize the test results. In the test implementation, various dynamic values are used to generate the actual test data, and the SUT, a web service without a UI, connects to multiple legacy test systems. Unfortunately, the tests are very unstable, and you need to add meaningful information to the test logging to better analyze the reasons for the failures.\n\nWhat additional information should not be included in the test logging to make it more useful and why?",
  "opts": [
   "Timestamps should be included in the test logs to see if the failure connects to a given legacy system outage",
   "Screenshots should be included to see actual request-response pairs",
   "Randomly generated values should be logged to allow for analysis of the actual results occured during test executions",
   "In case of assertion failures meaningful information like actual results versus expected results should be logged instead of stack traces"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The timestamps can help see when there are problems and if they are connected to a legacy service outage that affects the functionality of the SUT.\nb) Is correct. The SUT is a web service without a UI, so screenshots are irrelevant. Logging request and response data is more useful for analyzing web service interactions.\nc) Is not correct. The randomly generated values will not be visible for later investigation.\nd) Is not correct. Focused assertion messages can aid the investigation of the failures."
 },
 {
  "id": "tae-a-27",
  "lo": "TAE-6.1.2",
  "k": "K4",
  "pts": 3,
  "q": "During the design phase of a performance critical software product, management decides to create a TAS to do load testing on the software to measure its performance. The product contains different architectural components, including a browser-based front end, microservices implemented in the back end, and a relational database. It is important to measure all individual transactions in the entire architectural stack.\n\nHow can you automatically provide this information from the test automation software?",
  "opts": [
   "You cannot. This information has to be gathered manually at the end of every transaction",
   "The test automation engineer (TAE) can record the timing information during the execution of all transactions",
   "Trace IDs should be populated across the software components and measured time values should be associated with these IDs to correlate the performance data.",
   "Third-party tools should be inserted into the different layers of the architecture and these agents should log the collected data into a database"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Manual data collection is too time-consuming and error-prone; automation is essential.\nb) Is not correct. This doesn’t explain how data can be correlated across different components.\nc) Is correct. Trace ID is the appropriate way to associate the performance data across the different architectural components, enabling system-wide performance analysis.\nd) Is not correct. Third-party tools can collect data but don’t provide necessary correlation for complete analysis."
 },
 {
  "id": "tae-a-28",
  "lo": "TAE-6.1.3",
  "k": "K2",
  "pts": 1,
  "q": "As a test automation engineer, you are tasked with demonstrating to management whether the test success rate is improving over a series of test runs.\n\nWhat is the right approach to fulfill this requirement?",
  "opts": [
   "Compare the test results with the expected results",
   "Use traffic light indicators to show test execution progress",
   "Detailed test reports with percentages of test completion",
   "Implement an analysis feature that compares previous test results and highlights trends"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. The comparison of the test results and the expected results only gives us the pass/fail rate for one test run only.\nb) Is not correct. The traffic lights are only for showing the summary of progress of test cases execution and completion within one test run cycle only.\nc) Is not correct. Detailed reports with Percentages of test completion are only for showing the outcome of test cases execution and completion within one test run cycle only.\nd) Is correct. This is the correct implementation whereby the analysis feature is able to compare pass rate of previous test run cycles and compare with latest and plot in a trend analysis display"
 },
 {
  "id": "tae-a-29",
  "lo": "TAE-7.1.1",
  "k": "K3",
  "pts": 2,
  "q": "Your team has developed a Test Automation Solution (TAS) for a computer-aided design (CAD) software program. This software has several different versions in production and has been ported to different languages and platforms. Manual testers have been using the TAS on their local computers with different language settings, versions, and platforms. Before proceeding with further automated testing, you need to verify the test automation environment.\n\nWhat is an important consideration when verifying the environment for this TAS?",
  "opts": [
   "Establish a central repository to verify that all testers are using the same version of the capture/playback tool and can access it correctly",
   "Create and document a procedure to verify the proper installation of the CAD software on each tester's machine",
   "Set up a central test environment where the CAD software is installed and verify that automation scripts can interact with it from each local computer",
   "Use configuration management to verify the consistency of test data and scripts across different environments"
  ],
  "ans": [
   0
  ],
  "official": "a) Correct - This option focuses on verifying that all testers can access and use the same version of the capture/playback tool, which is crucial for ensuring consistency in the test automation environment.\nb) Incorrect - While documenting installation procedures is important, it's not specifically about verifying the test automation environment.\nc) Incorrect - This approach doesn't address the need for different environments as specified in the scenario.\nd) Incorrect - While configuration management is important, this option doesn't specifically address verifying the test automation environment."
 },
 {
  "id": "tae-a-30",
  "lo": "TAE-7.1.1",
  "k": "K3",
  "pts": 2,
  "q": "You work in a software development team that requires testing to occur in many different test environments. Your manager has expressed that the team is spending a significant amount of time overcoming false-positive results because the test automation solution (TAS) is not configured correctly when using it in a new test environment. Additionally, there appear to be version differences when comparing the TAS in each test environment. Even new test environments sometimes are set up with very old TAS components.\n\nWhich TWO options would help address this situation?",
  "opts": [
   "Create an automated installation script for the tools and configurations that make up the TAS",
   "Limit the TAS to only be used in the most important test environments",
   "Utilize a repository to store the TAS that is accessible to all test environments",
   "Leverage manual testing to verify that the TAS has been configured properly in all test environments",
   "Due to time constraints skip the implementation of components tests for the TAS"
  ],
  "ans": [
   0,
   2
  ],
  "official": "a) Is correct. Automated installation and configuration scripts ensure consistency and repeatability during TAS setup.\nb) Is not correct. The TAS should be designed for portability in multiple test environments.\nc) Is correct. Repositories can be used to verify consistent TAS versions across all test environments.\nd) Is not correct. Manual testing is not a scalable solution.\ne) Is not correct. By omitting component tests, potential issues could go undetected"
 },
 {
  "id": "tae-a-31",
  "lo": "TAE-7.1.2",
  "k": "K2",
  "pts": 1,
  "q": "You are about to verify an automated test suite. During the verification process you have found that some test scripts pass one time and fail at another, therefore not providing reliable test results.\n\nWhat should you do to verify the validity of your test scripts?",
  "opts": [
   "This is due to the parallel execution of the test scripts; synchronization would solve the problem",
   "Re-execute the automated test suite and analyze the test results again",
   "Remove the test scripts from the automated test suite and analyze them separately",
   "This happens because several test scripts are using the same test data, so the separation of test data for each test script would resolve the problem"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The issue should be analyzed closely since the root cause is not yet known.\nb) Is not correct. This answer does not suggest any solution.\nc) Is correct. This should be the first task in this case.\nd) Is not correct. The issue should be analyzed closely since the root cause is not yet known."
 },
 {
  "id": "tae-a-32",
  "lo": "TAE-7.1.2",
  "k": "K2",
  "pts": 1,
  "q": "You have a test suite containing 25 automated tests that verify the login functionality of an application’s home page. The test suite is executed at the end of each two-week sprint cycle for regression test purposes. You notice that two test cases out of the 25 may sometimes cause a race condition in the application or receive a random error.\n\nWhat action should you take for these two test cases?",
  "opts": [
   "Take no action because sometimes they execute successfully",
   "Reduce the amount of test cases in the test suite from 25 to 15 and see if the test suite passes with the smaller amount",
   "Remove the two test cases from the active test suite and analyze them separately to find the root cause",
   "Replace the two test cases with ones that pass repeatedly so that the test suite still has 25 automated test cases"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The goal is to have repeatable tests that give consistent test results.\nb) Is not correct. Eliminating coverage is not a good response to the situation.\nc) Is correct. This allows the test suite to continue to be used for repeatable test results while providing time to triage problem test cases. They will be re-added to the test suite once corrected.\nd) Is not correct. This does not address the random errors that the application is experiencing."
 },
 {
  "id": "tae-a-33",
  "lo": "TAE-7.1.3",
  "k": "K2",
  "pts": 1,
  "q": "You are working on a project to automate a regression test suite. When the regression test suite was executed manually last time, all the tests passed. But when you execute them via the test automation solution (TAS), you find there are some failed tests.\n\nWhat should you do to handle this situation?",
  "opts": [
   "Analyze log files to identify the root cause of the problem",
   "Eliminate these test cases from the automated test suite, so the remaining tests can pass",
   "Open a defect for the SUT as the failed tests are indicating an SUT problem",
   "This is normal because automated tests behave differently than manual tests"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Log file analysis can identify the root cause of the problem.\nb) Is not correct. This process will not help solve the original issue.\nc) Is not correct. These tests do not directly indicate a problem in the SUT; they should be analyzed first.\nd) Is not correct. The statement is false."
 },
 {
  "id": "tae-a-34",
  "lo": "TAE-7.1.4",
  "k": "K2",
  "pts": 1,
  "q": "You are preparing to execute a test automation suite for a security-critical application which has to fulfill the highest security requirements.\n\nWhich approach should you follow to verify the test automation code?",
  "opts": [
   "Search the test logs for possible credential data",
   "Eliminate test cases using sensitive test data",
   "Execute the test suite slowly and methodically to check if there are any security vulnerabilities",
   "Use a static analysis tool to identify security vulnerabilities"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Test logs may not contain credential data present in the automation code.\nb) Is not correct. It does not make sense to eliminate test cases as it will affect code coverage.\nc) Is not correct. Slower test execution does not necessarily reveal security vulnerabilities.\nd) Is correct. Static analysis tools support identification of security vulnerabilities."
 },
 {
  "id": "tae-a-35",
  "lo": "TAE-8.1.1",
  "k": "K3",
  "pts": 2,
  "q": "You are working on a test automation project that is used to automate graphical user interface (GUI) testing of an online web shop. The web shop contains a wizard which helps users set up their accounts: their names, billing address, shipping address and security credentials. Currently, the development of the software is in a phase when usability testers check the wizard and give recommendations about the necessary changes. This is done iteratively; the developers modify the GUI, the usability testers check the modifications and repeat the usability testing. The test automation is mainly focusing on maintenance testing. In these UI-based test cases, data also includes UI locator values. An existing problem is that developers often change the internal identifiers of UI elements, so maintaining tests requires a lot of effort.\n\nWhich of the following could be an important opportunity for improvement?",
  "opts": [
   "Apply schema validation, which checks if mandatory response elements are present on the GUI",
   "Improve test logging to include information about UI elements and their locators to easily identify the broken test cases",
   "Create a test histogram, which enables the TAEs to identify and select test cases that are fragile",
   "Use an artificial intelligence (AI) algorithm - which is based on machine learning and image recognition - to identify the new selectors and use self-healing to fix the test cases"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Schema validation can be applied in API testing, not GUI testing.\nb) Is not correct. This is a manual and slow process.\nc) Is not correct. A test histogram enables identification of fragile test cases, but it does not solve the underlying problem.\nd) Is correct. Using an AI based algorithm supports identification of broken locators and self-healing of the test cases."
 },
 {
  "id": "tae-a-36",
  "lo": "TAE-8.1.1",
  "k": "K3",
  "pts": 2,
  "q": "Your organization maintains a regression test suite of over 1000 automated test cases that has been extremely reliable over the years. Recently the development team has decided to modernize their technology stack and are currently refactoring how their front end operates. You notice that the application is far more API-driven than the previous version and this has an impact on how UI elements render. You anticipate this is going to impact the success rate of 75% of your automated test cases.\n\nWhat data analysis approaches should you use to determine how to fix your impacted automated test cases?",
  "opts": [
   "Run the test cases several times in a CI/CD pipeline, perform visual report analysis, and draw conclusions from a test histogram",
   "Use AI algorithms and API schema validation tools",
   "Recreate automated test cases to replace the ones that are not working properly and will execute on the new application",
   "Avoid automating certain test cases after analyzing exception logs, screenshots, and error messages"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Analyzing test histograms for 1000 test cases will be time consuming. Plus, we can already anticipate the impact on test cases without generating histogram data.\nb) Is correct. AI algorithms can be used to self-heal the test cases against UI locator value changes, and schema validation tools can be used to quickly assess API schema updates.\nc) Is not correct. Recreating 75% of the test harness is not feasible when other options are available.\nd) Is not correct. Although logs, screenshots, and error messages are valid data sources to verify, eliminating test cases is not a viable strategy."
 },
 {
  "id": "tae-a-37",
  "lo": "TAE-8.1.2",
  "k": "K4",
  "pts": 3,
  "q": "You are working on an automated regression test suite that takes too long a time to execute, and its execution does not finish overnight. The test environment is only available for regression testing during the night. Running multiple suites in parallel is not an option, as the target system is expensive and exists only as a single instance.\n\nWhat should be your next steps to ensure the test suite execution finishes overnight?",
  "opts": [
   "Split the test suite into multiple parts, executing the parts on different nights of the week",
   "Isolate test result verification from the test execution and start the verification process after the test execution during morning hours",
   "Rewrite the tests using the keyword-driven technique as that will be executed faster",
   "Remove some tests from the test suite to reduce overall execution time",
   "Remove any duplicate tests from the test suite"
  ],
  "ans": [
   0,
   4
  ],
  "official": "a) Is correct. Splitting up the test suite helps to ensure that the test execution is finished overnight.\nb) Is not correct. Test result verification cannot be isolated from the test execution process.\nc) Is not correct. It is not stated generally that the keyword-driven technique executes faster.\nd) Is not correct. It would reduce the scope to a high-level regression, which in the long term, could potentially result in defects propagating into production.\ne) Is correct. Removing duplications can reduce test execution time."
 },
 {
  "id": "tae-a-38",
  "lo": "TAE-8.1.2",
  "k": "K4",
  "pts": 3,
  "q": "As a TAE, you are evaluating new versions of core libraries.\n\nWhich is the correct order that can help you achieve these results?",
  "opts": [
   "Create adoption plan; determine impact; update dependencies; perform pilot",
   "Perform pilot; determine impact; create adoption plan; update dependencies",
   "Update dependencies; determine impact; perform pilot; create adoption plan",
   "Determine impact; update dependencies; create adoption plan; perform pilot"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The adoption plan needs to occur after impact is determined.\nb) Is correct. This is the correct order of the activities.\nc) Is not correct. Updating of dependencies needs to occur after the creation of the adoption plan.\nd) Is not correct. Determining impact needs to occur after performing a pilot."
 },
 {
  "id": "tae-a-39",
  "lo": "TAE-8.1.3",
  "k": "K3",
  "pts": 2,
  "q": "You have been performing a quality review of a TAS to optimize the interaction of controls within the GUI. The GUI includes several types of controls (e.g., dropdown list, checkbox, text field). There are also separate functions in the test scripts which act upon the different types of GUI controls to gather information and to set them (e.g., visible/not visible, enabled/not enabled).\n\nWhich of the following steps should you consider to increase the efficiency of the TAS?",
  "opts": [
   "Separate the testing of the controls based on their types into different test suites",
   "Research if there is a test automation tool which can replace the current solution",
   "Check if there are any functions that can work with several types of controls, and consolidate the test scripts using these functions",
   "Use the new operating system functions in the test scripts to handle the GUI controls"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Separating the testing of controls should be implemented within the core libraries.\nb) Is not correct. It is not a direct improvement.\nc) Is correct. It is an improvement to consolidate test scripts in this case.\nd) Is not correct. It is not a direct improvement."
 },
 {
  "id": "tae-a-40",
  "lo": "TAE-8.1.4",
  "k": "K2",
  "pts": 1,
  "q": "As a test automation engineer, you have automated the performance test of a customer management system. In order to effectively test the performance of this system, you need to create diverse test data that includes customers with varying profiles based on different input criteria.\n\nWhat is the best way to implement such a solution?",
  "opts": [
   "Employ a test automation tool to invoke a web service API that creates new user accounts and populates their profiles with the specified data.",
   "Register these users manually via the GUI, so the GUI functionality can also be tested",
   "Use the production database during the test as it has the real volume and type of data",
   "Implement a test automation script to anonymize customer data before using it during the performance test"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. It offers an automated and quick solution to the problem.\nb) Is not correct. This is not a TAS.\nc) Is not correct. Using a production database directly as the source of the test data holds high risk.\nd) Is not correct. Anonymization of test data is important, but it is out of the scope of this solution."
 }
];
