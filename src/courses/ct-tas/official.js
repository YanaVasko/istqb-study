/* Official ISTQB sample exam questions, answers and rationales for CT-TAS v1.0.
   Source: istqb.org, Sample Exam set A v1.2 and its answer document.
   © International Software Testing Qualifications Board (ISTQB®). Extracts for non-commercial use, source acknowledged.
   Wording is unchanged; layout (line breaks, tables) is adapted for the app, and wrong option letters in the answer document are corrected. */
export const SAMPLE_A = [
 {
  "id": "tas-a-01",
  "lo": "TAS-1.1.1",
  "k": "K2",
  "pts": 1,
  "q": "You discuss the introduction of test automation with project management. Which statements about the advantages and limitations of test automation are correct?",
  "opts": [
   "Automated test cases are consistent and can be repeated any number of times on different versions of the system under test (SUT) and/or environments",
   "Resources limited in their allocation only to test automation are no longer available for manual testing",
   "Automated test tools must be continuously maintained to be up to date. This maintenance effort has a negative impact on the costs of the testing",
   "With test automation, tests can be performed that cannot be executed manually or only with significant effort",
   "Feedback on software quality takes much longer because the test results usually have to be evaluated by a tester"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. As with any automation repeatability is a major benefit\nb) Is not correct. Resources can affect the whole project, not just test automation\nc) Is not correct. If well implemented there is no continuous maintenance requirement\nd) Is correct. Automated tests cases are able to execute scripts in a way that would be cumbersome or difficult (like if crucial timing is needed) for a human being to perform\ne) Is not correct. Test automation provides feedback more quickly"
 },
 {
  "id": "tas-a-02",
  "lo": "TAS-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements describes an important technical success factor for any major test automation project?",
  "opts": [
   "The test automation strategy must ensure that different areas of the SUT can be tested in the same way",
   "In automated GUI testing, test data and interaction controls should be very tightly coupled to the GUI layout",
   "Ensure that automated test scripts can be isolated and retired easily when they are no longer useful or necessary in a current test execution",
   "The test automation project must support the automation of all manual tests for the test automation to achieve long-term value"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. There is no requirement for test automation to work the same way\nb) Is not correct. Test data should be independent from controls for flexibility\nc) Is correct. This is explained in Chapter 1.1.2\nd) Is not correct. There may be manual tests that cannot be automated, or where the test automation effort would exceed the derived value"
 },
 {
  "id": "tas-a-03",
  "lo": "TAS-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is NOT a recommended approach for establishing an easy to use and maintainable Test Automation Framework (TAF)?",
  "opts": [
   "Define and implement test reporting facilities",
   "Enable easy troubleshooting",
   "Include test automation that is sensitive to user interface (UI) changes",
   "Keep the automated tests up to date"
  ],
  "ans": [
   2
  ],
  "official": "a) It aligns with the TAF success factor of \"Defined and implemented test reporting\" mentioned in Chapter 1.1.2, which emphasizes the importance of documenting and communicating test results effectively.\nb) This approach directly corresponds to the \"Easy troubleshooting\" success factor outlined in Chapter 1.1.2. It is crucial for maintainability, as it allows testers to quickly identify and resolve issues with failing tests.\nc) Correct - Creating test automation that closely mirrors the UI structure is NOT recommended, as it makes the tests sensitive to UI changes, reducing maintainability. A TAF should use more stable interfaces or abstraction layers to interact with the system under test.\nd) Incorrect - Regularly updating and maintaining automated test scripts is vital for the long-term success of a TAF, ensuring that tests remain relevant and effective as the system under test evolves."
 },
 {
  "id": "tas-a-04",
  "lo": "TAS-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "What is NOT a success faction for a Test Automation Project?",
  "opts": [
   "Testing that supports test automation",
   "Decoupling of GUI interaction and test data",
   "Test automation challenges of the SUT should be targeted first",
   "Exposing APIs as public"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This facilitates SUT testability, which is a key success factor mentioned in Chapter 1.1.2.\nb) Is not correct. A well-documented and easily maintainable test automation framework is listed as a success factor in Chapter 1.1.2.\nc) Is correct. Prioritizing challenges is not mentioned as a success factor. In fact, starting with the most challenging aspects could potentially hinder the project's success.\nd) Is not correct. Formulating a comprehensive test automation strategy is explicitly mentioned as a success factor in Chapter 1.1.2."
 },
 {
  "id": "tas-a-05",
  "lo": "TAS-1.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Your company is planning to introduce test automation and has asked you to lead the test automation project. There are several projects in the company, some of which would benefit from automating test execution. To test the effectiveness of the test automation, which project should you choose to pilot?",
  "opts": [
   "Project Alpha, which is a very small project and is a minimal functional addition to another project. They hope that the simplicity of the project will result in rapid test automation successes",
   "Project Beta, which is your company's mature standard application. With this selection, you hope to be able to try out the test automation solution (TAS) in a realistic scenario",
   "Project Gamma, which is still in prototyping. At this early stage, the project is still unstable, and you hope to find many defects with test automation",
   "Project Delta, which is already late. By automating, you hope to deliver on time, demonstrating a great test automation success"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. It will likely not provide a high return on investment given its limited nature\nb) Is correct. A mature standard application will likely have a long life and good test automation return on investment (ROI)\nc) Is not correct. Test automation can be brittle when applied to unstable software\nd) Is not correct. Project delays are usually not attributed to the lack of test automation"
 },
 {
  "id": "tas-a-06",
  "lo": "TAS-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Your board of directors gives you the requirement to save costs on your development project.\n\nWhich of the following is NOT a good argument for outsourcing your test automation?",
  "opts": [
   "Your company has very specialized software that is not easy to understand, so you would like to outsource test automation so your people can focus on other projects",
   "The project is part of a larger project, so that knowledge is already available in the company",
   "There are some test automation engineers (TAEs) in your company with the required skills who need a new occupation in the long term but are not yet available in the short term for your organization",
   "No additional software or hardware needs to be purchased for test automation"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. A complex software project is a risk to assign to an outsourced vendor if company resources move to other projects\nb) Is not correct. There is little risk with company resources having the know-how\nc) Is not correct. Having the skills within the organization allows the work to be done\nd) Is not correct. The cost of hardware and software is absorbed by the outsourced vendor"
 },
 {
  "id": "tas-a-07",
  "lo": "TAS-2.1.2",
  "k": "K2",
  "pts": 1,
  "q": "What is the main advantage of a floating license?",
  "opts": [
   "Those who use software under this license will only be billed for the time they use the software",
   "There are many users of the software which makes it easier to gather information and get support",
   "Software under this license can easily be modified if necessary",
   "Software under this license can be used by many employees on different systems"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. You pay for the license up front whether you use it or not\nb) Is not correct. Although there may be many users, only one user can use a floating license at one time\nc) Is not correct. The license cannot be modified\nd) Is correct. A floating license allows for the flexibility of who runs it and where it is run"
 },
 {
  "id": "tas-a-08",
  "lo": "TAS-2.1.3",
  "k": "K2",
  "pts": 1,
  "q": "What cost factor should NOT influence your decision about a test automation implementation strategy and a TAS to be used?",
  "opts": [
   "Hardware and licenses",
   "Time constraints",
   "Number of TASs",
   "Maintenance"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Hardware and licensing costs should influence the implementation strategy and the TAS\nb) Is not correct. Time constraints strongly influence the implementation strategy and the TAS\nc) Is correct. The number of TASs does not influence the test automation implementation strategy and the TAS\nd) Is not correct. Maintenance is a cost factor for the implementation strategy. A TAS should be developed with that in mind"
 },
 {
  "id": "tas-a-09",
  "lo": "TAS-2.2.1",
  "k": "K2",
  "pts": 1,
  "q": "You are a test leader in a project, and you are looking to strengthen your test team. What skills should you focus on in your search?",
  "opts": [
   "The applicant has strong technical knowledge about different software development lifecycles (SDLCs)",
   "The applicant is knowledgeable and is very self-confident",
   "The applicant is a good programmer but prefers to work alone on a challenge",
   "The applicant has good team skills and can explain facts well",
   "The applicant has often led test teams"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. A TAE should have strong technical knowledge about different software development lifecycles.\nb) Is not correct. People do not need to know everything and be too confident.\nc) Is not correct. TAEs should be able to work together to make the quality better.\nd) Is correct. Teamplay and communication skills are important for TAEs.\ne) Is not correct. The project already has a test leader, and the project needs more TAEs not another lead."
 },
 {
  "id": "tas-a-10",
  "lo": "TAS-3.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Match the statements to the correct test automation pyramid shape.\n1. Pyramid shaped\n2. Ice cream cone shaped\n3. Hourglass shaped\n4. Umbrella shaped\nA. Automated tests are performed mainly as application UI tests\nB. Testing relies heavily on API and UI tests. Defects are found late in the SDLC due to the lack of low-level testing such as component testing\nC. Less testing on the upper levels and more testing on the lower levels with stable and faster tests and therefore quick feedback\nD. Little to no integration testing, but extensive testing at the highest and lowest test levels. Integration issues may go undetected.",
  "opts": [
   "1A, 2B, 3C, 4D",
   "1C, 2B, 3D, 4A",
   "1B, 2D, 3C, 4A",
   "1D, 2A, 3D, 4C"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Only 2B has the correct pattern match\nb) Is correct.\nc) Is not correct. Only 4A has the correct pattern match\nd) Is not correct. Only 3D has the correct pattern match"
 },
 {
  "id": "tas-a-11",
  "lo": "TAS-3.1.2",
  "k": "K3",
  "pts": 2,
  "q": "You define a test strategy and break down the layers in your approach as follows: UI, API, integration, and component. Which statements are true?\n1. It is tempting to ignore rare configurations in UI testing, but they can still be relevant to production environments\n2. API testing includes testing APIs directly in isolation with mocks and as part of the end-to-end transactions performed during integration testing\n3. Agile and DevOps teams working with short iterations and fast feedback loops are finding that GUI testing requires very little maintenance, while API testing requires more maintenance\n4. API testing is recommended for the vast majority of test automation efforts and as much boundary value analysis as possible\n5. Component tests are reserved for validating system-level use cases, mobile tests, and usability tests\n6. An integration test determines whether the interaction and the interfaces between the components work as intended\n7. With the help of component tests, errors can be detected at an early stage, and, under certain circumstances, they can even be narrowed down to the line in the code that caused them\n8. The more complicated the functionality the less important the component tests",
  "opts": [
   "1, 2, 4, 6, 7",
   "1, 2, 5, 6, 8",
   "1, 3, 5, 7, 8",
   "2, 4, 5, 6, 7"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Each statement is correct\nb) Is not correct. Statements 3,5,8 are negations of the true statements\nc) Is not correct. Statements 3,5,8 are negations of the true statements\nd) Is not correct. Statements 3,5,8 are negations of the true statements"
 },
 {
  "id": "tas-a-12",
  "lo": "TAS-3.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Give TWO reasons why you should consider shift right.",
  "opts": [
   "To save tester resources for later",
   "To expand the scope of test automation and coverage",
   "To move the tests forward to the beginning of the SDLC",
   "To identify problems in a production system at an early stage",
   "To roll out components that have already been thoroughly tested as canary releases"
  ],
  "ans": [
   1,
   3
  ],
  "official": "a) Is not correct. Saving tester resources is not an advantage of shift right\nb) Is correct. The scope of test automation can be improved by the feedback of the users and the actual performance of the application.\nc) Is not correct. Moving tests forward is the shift-left approach\nd) Is correct. With shift right the teams can get feedback earlier from the end users and improve the SUT and coverage based on it\ne) Is not correct. Canary releases are not specifically for test automation"
 },
 {
  "id": "tas-a-13",
  "lo": "TAS-3.2.1",
  "k": "K2",
  "pts": 1,
  "q": "As a test leader, you are to take on a project with legacy software. What are TWO important aspects for your test automation project?",
  "opts": [
   "Convert the architecture of the legacy software to a microservices architecture before writing new tests, to keep the tests compact and efficient.",
   "Rewrite all tests first. Legacy software TASs tend to be outdated, underperforming, and should not be used again",
   "Increase the coverage at the system integration test level to detect possible errors early",
   "Focus on system testing. There is no point in writing new component tests for legacy software",
   "Introduce more meaningful component tests to expand the possibilities of code refactoring"
  ],
  "ans": [
   2,
   4
  ],
  "official": "a) Is not correct. Converting the architecture of the SUT for test automation is not a valid decision to make\nb) Is not correct. It is not recommended to drop the existing tests and reimplement them\nc) Is correct. Increasing the integration tests to detect defects earlier is a best practice for test automation\nd) Is not correct. Component tests can detect defects much earlier, so it is always recommended to write them\ne) Is correct. Increasing component testing coverage increases confidence in the quality as well. It is a best practice"
 },
 {
  "id": "tas-a-14",
  "lo": "TAS-3.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Which ONE of the following statements best describes how test automation projects conform with Agile software development best practices?",
  "opts": [
   "Test automation is more technical than manual functional testing and therefore fits Agile software development that is also more technical than a sequential development model",
   "Agile software development promotes sustainable development, and this can be achieved with a proper balance of automated tests among all test levels",
   "Typically, Agile teams do not include an estimate of test effort in an Agile software development approach, but as test automation does make it easier, it will be done",
   "One principle of Agile software development is “continuous attention to technical excellence and good design enhances agility” and test automation fits this"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. A sequential development model could also be technical\nb) Is correct. See Chapter 3.2.2\nc) Is not correct. Test automation does not make test effort estimation easier\nd) Is not correct. Test automation could also be done wrong and then it does not fit this principle"
 },
 {
  "id": "tas-a-15",
  "lo": "TAS-3.2.3",
  "k": "K3",
  "pts": 2,
  "q": "Your company has a mature, disciplined approach to test automation. Teams have implemented test automation on all test levels defined in the organization: UI, API, integration, and component. However, the build pipeline in some of the teams takes a long time to execute all the steps. As the head of test automation architecture (TAA), you are responsible for finding a solution that will help each team.\n\nWhich of the following should you NOT consider when providing your recommendations?",
  "opts": [
   "Reduce the scope of UI test automation to a smoke test suite",
   "Execute the full regression test suite separately from the build pipeline",
   "Perform boundary value analysis manually",
   "Replace the existing test automation tool"
  ],
  "ans": [
   3
  ],
  "official": "a), b) and c) are not correct. All three of these considerations follow DevOps best practices regarding test automation\nd) Is correct. A replacement should only be carried out after a pilot project proves that the benefits are greater than the time invested in replacing the existing tool"
 },
 {
  "id": "tas-a-16",
  "lo": "TAS-3.3.1",
  "k": "K2",
  "pts": 1,
  "q": "What is a good reason to ask: “Is the test case highly repeatable?” when selecting and prioritizing test cases for test automation?",
  "opts": [
   "A highly repeatable test case will be easier to implement",
   "A highly repeatable test case should not be automated",
   "A highly repeatable test case has potential for a good ROI",
   "A highly repeatable test case is already proven to run well"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. A repeatable test case is not easier to implement than any other test case\nb) Is not correct. This kind of test case is the best to automate due to ROI\nc) Is correct. A test case that will be executed several times will have a high ROI\nd) Is not correct. It is not certain that this test case has been executed before"
 },
 {
  "id": "tas-a-17",
  "lo": "TAS-3.3.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is a challenge that can only be addressed by test automation?",
  "opts": [
   "There is a need to integrate test results into a development pipeline",
   "There are still licenses for the test automation tool available",
   "Manual intervention in executing test cases is needed",
   "The specification is unclear, but testing must start now"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. See Chapter 3.3.2, bullet point three\nb) Is not correct. This is not a real challenge that only test automation can address\nc) Is not correct. This is not a challenge for test automation. This is a limitation of test automation\nd) Is not correct. It would not be a good idea to automate things that are not clearly defined"
 },
 {
  "id": "tas-a-18",
  "lo": "TAS-3.3.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is a test condition that is difficult to automate?",
  "opts": [
   "It is possible to have many data combinations within the system",
   "The UI must be consistent across different platforms",
   "The system must work even if thousands of users are online",
   "The functional suitability of the system must be tested on different devices"
  ],
  "ans": [
   1
  ],
  "official": "a), c) and d) are not correct. These situations would not be difficult to automate\nb) Is correct. See Chapter 3.3.3 bullet point 1"
 },
 {
  "id": "tas-a-19",
  "lo": "TAS-4.1.1",
  "k": "K2",
  "pts": 1,
  "q": "How does test automation facilitate getting a product to market in a timely manner?",
  "opts": [
   "By following a shift-left approach and enabling parallel test execution",
   "Test automation facilitates timely product to market by reducing manual effort to develop test cases",
   "Test automation helps decrease manual testing time by reducing the effort to cover the scope of testing",
   "Test automation can cover more data combinations in the same time as manual testing"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This option accurately reflects the benefits of test automation as described in Chapter 4.1.1. Parallel test execution reduces overall test execution time, while earlier testing (shift-left approach) helps identify and fix issues sooner in the development process.\nb) Is not correct. Test automation does not necessarily reduce the effort to develop test cases. In fact, creating automated tests often requires more initial effort than manual test case development.\nc) Is not correct. While this statement is partially true, it doesn't fully capture the main benefit of test automation in reducing time to market. The decrease in manual testing time is a means to achieve faster market delivery, not the primary mechanism.\nd) Is not correct. Although test automation can cover more data combinations, this alone does not directly address how it supports getting a product to market faster. The focus should be on time-saving aspects of automation."
 },
 {
  "id": "tas-a-20",
  "lo": "TAS-4.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is the best reason for automating confirmation testing of a defect?",
  "opts": [
   "To close a gap in the existing test automation",
   "To ensure that the fix to a defect works and continues to work",
   "To justify the time spent finding a defect based on its severity",
   "To test the configuration management process"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While there may be gaps in the test automation this is not the primary reason to automate confirmation testing\nb) Is correct. You are trying to ensure that the fix to a defect works and ensure that the fix does not break later or get lost because of a configuration management problem\nc) Is not correct. The time spent finding a defect should have been justified by the severity of the defect\nd) Is not correct. This is a side effect and, while it does not test the entire configuration management process, it does ensure that the fix is not lost for some reason"
 },
 {
  "id": "tas-a-21",
  "lo": "TAS-4.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following approaches is MOST suitable for testing operationally relevant scenario “Update of the software”?",
  "opts": [
   "Failover testing",
   "Backup and restore point testing",
   "Security testing",
   "Operational documentation review"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Failover testing is primarily used to test system recovery when hardware fails, not specifically for software updates\nb) Is not correct. While backup and restore testing is important for software updates, it's not the MOST suitable approach for testing the update process itself\nc) Is not correct. Security testing is crucial but not the primary focus when testing a software update scenario\nd) Is correct. Operational documentation review is the MOST suitable approach for testing a software update scenario. It ensures that the documentation is updated to reflect the new version, which is crucial for maintaining and operating the software after an update"
 },
 {
  "id": "tas-a-22",
  "lo": "TAS-4.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following includes all the items that must be taken into account in a good test automation deployment strategy?",
  "opts": [
   "Test environment; people; application access; test script storage; test data provisioning",
   "Tools; test data; application access; test script storage; software licenses",
   "Test environment; tools; requirements; test script storage; test data provisioning",
   "Test environment; tools; application access; test script storage; test data provisioning"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. This option incorrectly includes \"people\" instead of \"tools\"\nb) Is not correct. This option incorrectly includes \"software licenses\" and omits \"test environment\"\nc) Is not correct. This option incorrectly includes \"requirements\" instead of \"application access\"\nd) Is correct. This option correctly lists all items mentioned in Chapter 4.2.1 for a good test automation deployment strategy"
 },
 {
  "id": "tas-a-23",
  "lo": "TAS-4.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is NOT a consideration that a TAE should take into account when developing and deploying a TAS?",
  "opts": [
   "Test environment configuration",
   "Test tool licensing requirements",
   "Central storage for test scripts",
   "Manual test case design techniques"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Test environment configuration is a crucial consideration for developing and deploying a TAS to ensure automated test scripts can run in multiple environments with minimal changes\nb) Is not correct. Understanding test tool licensing is important, especially for commercial tools, to ensure proper access in different test environments\nc) Is not correct. A central location for storing and managing automated test scripts is essential for accessibility from multiple test environments\nd) Is correct. Manual test case design techniques are not directly related to TAS development and deployment. While test case design is important for overall testing, it's not specific to the deployment of automated testing solutions"
 },
 {
  "id": "tas-a-24",
  "lo": "TAS-4.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Which one of the following technical issues can lead to a risk for the project/product?",
  "opts": [
   "Delays in introducing test automation",
   "Wrongly defined keywords",
   "Staffing issues",
   "Delays in updating the TAS"
  ],
  "ans": [
   1
  ],
  "official": "a), c) and d) are not correct. They are typical deployment project risks, not technical ones\nb) Is correct. Incorrectly defined keywords may lead to missing or incorrectly verified use cases"
 },
 {
  "id": "tas-a-25",
  "lo": "TAS-4.2.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is important when mitigating test automation deployment risks?",
  "opts": [
   "The right people must be available during the deployment",
   "The right time of the day for the deployment must be selected",
   "The TAS needs to be controlled under configuration management",
   "The SUT must already be installed"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. While having a documented deployment procedure is important, it is not the MOST important factor for mitigating deployment risks. The configuration management of the TAS itself is more crucial for risk mitigation\nb) Is not correct. Scheduling the deployment during off-peak hours is not explicitly mentioned as a critical factor for mitigating deployment risks. While timing can be important, it's not as fundamental as proper configuration management of the TAS\nc) Is correct. This is the most important factor for mitigating test automation deployment risks. Configuration management ensures version control, traceable changes, and proper documentation, which are crucial for successful deployments and risk mitigation\nd) Is not correct. This is not the MOST important factor for mitigating deployment risks. It's a necessary step for running tests, but doesn't address the core issues of version control and change management that configuration management provides"
 },
 {
  "id": "tas-a-26",
  "lo": "TAS-4.3.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following would NOT be considered a component of the test automation environment?",
  "opts": [
   "Tools",
   "System Under Test (SUT)",
   "Test suites",
   "Test Automation Architecture (TAA)"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Tools are a crucial component of the test automation environment, used for various purposes including UI test automation, API testing, and monitoring.\nb) Is not correct. The System Under Test (SUT) is a major component of the test environment, as stated in the syllabus.\nc) Is not correct. Test suites are executed in the test environment and are defined as a component in the syllabus.\nd) Is correct. The TAA helps derive requirements for the TAF, which is a component of the test automation environment"
 },
 {
  "id": "tas-a-27",
  "lo": "TAS-4.3.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following option contains ALL correct MAJOR infrastructure components of test automation:",
  "opts": [
   "Network, interface with the SUT, host machines",
   "Platform, network, code",
   "Host machines, platform, proxy",
   "Code, host machines, network"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Network, interface with the SUT (e.g., browser), and host machines are major infrastructure components\nb) Is not correct. Code is not a major infrastructure component\nc) Is not correct. A proxy is not a major infrastructure component for test automation, though that does not exclude it from being used\nd) Is not correct. Code is not a major infrastructure component"
 },
 {
  "id": "tas-a-28",
  "lo": "TAS-4.3.3",
  "k": "K2",
  "pts": 1,
  "q": "A Test Automation Engineer (TAE) is designing automated tests for a web application that stores records in a database.\n\nWhich of the following statements is NOT correct regarding the definition of test automation data and interface requirements for this system?",
  "opts": [
   "The TAE can use browser automation for UI testing and an API for database interaction testing",
   "The Test Automation Architecture (TAA) must be used to define all test conditions",
   "Contract testing can be employed to verify compatibility between the web application and the database system",
   "User interface testing should be performed on both desktop and mobile devices to ensure cross-platform compatibility"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. This is a valid approach. Browser automation can be used for UI testing, while APIs can be used for database interaction testing, aligning with the interface considerations mentioned in Chapter 4.3.3.\nb) Is correct. This statement is incorrect. The TAA is a high-level design and is not used to define test conditions. Test conditions should be derived from requirements and other test basis documents.\nc) Is not correct. Contract testing is a valid method for verifying compatibility between two systems, such as the web application and the database in this scenario.\nd) Is not correct. Testing the user interface on different devices and platforms is a valid consideration for defining interface requirements, as mentioned in Chapter 4.3.3"
 },
 {
  "id": "tas-a-29",
  "lo": "TAS-5.1.1",
  "k": "K3",
  "pts": 2,
  "q": "|Sprint|Number of test cases at the end of the sprint|Savings achieved in the sprint|Cumulative savings|Investment in the sprint (implementation + maintenance)|Cumulative investment|Cumulative ROI\n|1|50|900|900|3155|4115|0.22\n|2|100|1800|2700|3310|7425|0.36\n|3|150|2700|5400|3465|10890|0.50\n|4|200|3600|9000|3620|14510|0.62\n|5|250|4500|13500|3775|18285|0.74\n|6|300|5400|18900|3930|22215|0.85\n|7|350|6300|25200|4085|26300|0.96\n|8|400|7200|32400|4240|30540|1.06\n|9|450|8100|40500|4395|34935|1.16\n|10|500|9000|49500|4550|39485|1.25\n\nThe above table shows the progress of and return on the automated test case development. The team has previously defined 500 test cases that were executed manually. The average test case manual execution time is 10 minutes, while with test automation it is decreased to 1 minute. All the savings and investment calculations are found in the table.\n\nWhich sprint is the turning point for the return on investment of the test automation development efforts?",
  "opts": [
   "Sprint 6",
   "Sprint 7",
   "Sprint 8",
   "Sprint 9"
  ],
  "ans": [
   2
  ],
  "official": "a), b) and d) are not correct. a) and b) are below 1.00 while d) is past the turning point, which was already reached in c)\nc) Is correct. The turning point is the sprint in which the cumulative ROI reaches 1.00"
 },
 {
  "id": "tas-a-30",
  "lo": "TAS-5.1.1",
  "k": "K3",
  "pts": 2,
  "q": "You have recently taken over the leadership of a test team that is responsible for the end-to-end validation of UI testing of a retail store. The team consists of one manual tester and one TAE. There have been constant complaints about testing, primarily highlighting both manual and test automation being time-consuming. There is no opportunity to add more TAEs to the group. The TAF is currently not integrated into the CI/CD pipeline, and there has not been an ROI calculation performed yet. For that, the time numbers are provided in minutes below. Test execution is based on each sprint.\n1. Time to run a test case manually\n2. Number of automated test scripts implemented\n3. Average maintenance time of an automated test script\n4. Number of test cases\n5. Average time to develop automated test scripts\n6. Time to run an automated test case\n\nWhich two options cover the inputs for a Return on Investment calculation?",
  "opts": [
   "1, 2, 5",
   "2, 3, 5",
   "4, 5, 6",
   "1, 4, 6",
   "3, 4, 6"
  ],
  "ans": [
   1,
   3
  ],
  "official": "Consider:\n1. This is a saving\n2. This is an investment\n3. This is an investment\n4. This is a saving\n5. This is an investment\n6. This is a saving\nThus:\na) Is not correct\nb) Is correct\nc) Is not correct\nd) Is correct\ne) Is not correct"
 },
 {
  "id": "tas-a-31",
  "lo": "TAS-5.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following metrics is important to collect to track the percentage of requirements covered by automated test cases?",
  "opts": [
   "Number of automated test cases",
   "Functional coverage of test automation",
   "Pass-fail ratio",
   "Code coverage"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The number of automated test cases indicates the progress of test case automation, but it is not bound together with the requirements\nb) Is correct. This is the only metric related to requirements coverage\nc) Is not correct. The test execution pass-fail ratio is not related to requirements\nd) Is not correct. Code coverage does not indicate the requirements coverage, rather it indicates how much of the production code is covered by component tests"
 },
 {
  "id": "tas-a-32",
  "lo": "TAS-5.3.1",
  "k": "K3",
  "pts": 2,
  "q": "You join a product development team as a new hire and as the only TAE. While developing the automated test cases, you see that some of your test cases are unreliable, not repeatedly providing the same test results due to changing test data. It turns out that other testers are using some of the same testware as your TAS.\n\nWhich of the following organizational considerations did you miss to identify before starting the TAS development work?",
  "opts": [
   "Policies and practices for software development",
   "Existing active test automation projects and their status",
   "Test tools and licenses",
   "Availability of separate test data and test environments"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Policies and practices focus on the development guidelines and processes followed along with the documentation storing those recommendations\nb) Is not correct. Existing active test automation projects focus on the TAS components that can be leveraged\nc) Is not correct. Existing tools and licenses do not focus on project specific test data\nd) Is correct. Using the same test data on a given test environment can cause trouble for testers, and it is advised to either create a dedicated set of data or a dedicated test environment specific to test automation use"
 },
 {
  "id": "tas-a-33",
  "lo": "TAS-5.3.2",
  "k": "K3",
  "pts": 2,
  "q": "The CIO of a healthcare company hires you as a consultant for a 6-week assessment. Your responsibility is to provide a list of recommendations on how the company could improve their test automation practices across the organization.\n\nWhich of the following project characteristics will help you define successful test automation goals that will enable you and the CIO to convince the TAEs to follow the recommended changes?",
  "opts": [
   "Management support and budgeting",
   "Maturity of the project",
   "Team knowledge and relevant experience",
   "Create a new architecture"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Management support addresses the buy-in from management, not from the TAEs\nb) Is not correct. The maturity of the project focus is on the overall team structure and their practices\nc) Is correct. Team knowledge and relevant experience addresses individual challenges such as learning new technologies through training\nd) Is not correct. Creating a new architecture is not a project characteristic. It's an engineering activity."
 },
 {
  "id": "tas-a-34",
  "lo": "TAS-5.3.2",
  "k": "K3",
  "pts": 2,
  "q": "You join a company as a Quality Architect. Your first assignment is evaluating the TAS of a small subdepartment of the IT department. This group is focused on payment solutions. Currently, the TAS is only capable of checking the API’s status and ability to connect to services.\n\nWhich of the following quality characteristics should you evaluate first?",
  "opts": [
   "Portability",
   "Reliability",
   "Maintainability",
   "Functional completeness"
  ],
  "ans": [
   3
  ],
  "official": "a), b) and c) are not correct. These quality characteristics are not discussed in the assignment\nd) Is correct. Functional completeness addresses the functionality that covers all the specified tasks and user objectives"
 },
 {
  "id": "tas-a-35",
  "lo": "TAS-5.4.1",
  "k": "K2",
  "pts": 1,
  "q": "Which one of the following decisions is NOT typically made by a strategic test automation person during the consolidation of test automation reports?",
  "opts": [
   "Advise business representatives on new features to be added in future releases",
   "Advise developers on areas to improve in the code",
   "Identify trends and perform root cause analysis",
   "Advise on overall software development processes"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The purpose of test automation does not revolve around the scope of product development\nb), c) and d) are not correct. All three can be considered by a strategic test automation person upon analysis of a test automation report"
 },
 {
  "id": "tas-a-36",
  "lo": "TAS-6.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which describes the analysis needed to ensure that the same test automation steps are not repeated across multiple scripts?",
  "opts": [
   "Cost transitioning",
   "Data sharing",
   "Functional overlap",
   "Test execution preconditions"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Transitioning costs describe the cost associated with moving from manual to automated test cases\nb) Is not correct. Data sharing occurs when test cases leverage the same data and data sources\nc) Is correct. Functional overlap occurs when test script developers repeat code within multiple test cases\nd) Is not correct. Test interdependency describes how some tests rely on execution order. Some tests can only be executed after other tests have executed"
 },
 {
  "id": "tas-a-37",
  "lo": "TAS-6.1.1",
  "k": "K2",
  "pts": 1,
  "q": "What factors should be considered from a quality assurance perspective to provide a smooth and easy transition from manual tests to automated ones?",
  "opts": [
   "Test tool licenses",
   "Component testing coverage",
   "Coverage",
   "Availability of the CI/CD System"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Test tool licenses may not be required if using open-source tools\nb) Is not correct. Component testing coverage does not relate to the transition from manual to automated tests\nc) Is correct. Coverage can be used to see where the organization stands in terms of the features covered by tests and where they can enhance this with test automation\nd) Is not correct. CI/CD systems are not essentially connected to the transition of test cases from manual to automated"
 },
 {
  "id": "tas-a-38",
  "lo": "TAS-6.1.2",
  "k": "K2",
  "pts": 1,
  "q": "What CI/CD process is leveraged to include an additional step for automated UI tests within the application build process?",
  "opts": [
   "Build orchestration tool",
   "Pipelines",
   "Test harness",
   "Code repository"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Build orchestration tools are used for scheduling and executing pipelines\nb) Is correct. Pipelines are a set of procedures that control the build process. A step can be added to the pipeline sequence for UI testing\nc) Is not correct. A test harness covers the TAF but is not within the CI/CD\nd) Is not correct. The code repository within CI/CD is typically responsible for storing the application code"
 },
 {
  "id": "tas-a-39",
  "lo": "TAS-6.2.1",
  "k": "K3",
  "pts": 2,
  "q": "Your organization has invested in the development of a brand-new TAS. It has been utilized as both a standalone tool for the test team and leveraged within the CI/CD pipeline. You are responsible for evaluating its effectiveness and suggesting areas for improvement. After three sprint cycles, you make the following observations:\n1. Although test cases are automated, there is a significant amount of manual hours spent creating initial user accounts and enabling their access within the application database.\n2. The team is spending a significant amount of time updating test automation code related to the application home page in several different automated test cases. This is because developers have been refactoring and renaming object properties.\n3. As the team creates more automated test cases, the CI/CD process seems to be losing its velocity.\n\nWhich of the following set of changes should be made to address these observations?",
  "opts": [
   "Only use one user account for all test cases, do not automate the home page since it is changing constantly, and add more hardware resources to the CI/CD environment.",
   "Create automated precondition test scripts, identify opportunities to decompose and modularize test scripts, and decrease the pipeline scope of integrated tests to the most critical ones.",
   "Virtualize the database with default data, ask the developers to stop changing object properties on the home page, and only use one automated test case in the CI/CD pipeline.",
   "Ask the development team to create a batch process that will create user accounts for the test team, ask for more TAEs on the team to keep up with changes, and do not include UI tests in the CI/CD pipeline."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. One user account is not sufficient for proper testing. Avoiding pages is not an option. Adding hardware implies increased cost. This should be a last resort\nb) Is correct. These changes would automate the user account steps, make the home page more manageable when the home page changes, and provide the most velocity for builds by only including automated test cases that are necessary\nc) Is not correct. Virtualized data does not guarantee it will sync with every version of the application. Developers need to be able to change code as needed. One automated test case in the CI/CD pipeline is not sufficient\nd) Is not correct. The test team should look to be self-sufficient and leveraging other teams as a last resort. Adding TAEs before adjusting test script modularization does not scale. UI tests should be leveraged in CI/CD pipelines"
 },
 {
  "id": "tas-a-40",
  "lo": "TAS-6.2.1",
  "k": "K3",
  "pts": 2,
  "q": "You join an ongoing project where there is a TAS that needs some refactoring and functional extension due to recent business requests. There is documentation for the TAS which was updated based on the project load and capacity.\n\nWhich of the following steps should be considered during refactoring the existing functionality of the TAS?\ni. Ignore the documentation as it was outdated already\nii. Disable the failing test suites\niii. Make a list of additional possible improvements\niv. Update the documentation of the TAS based on the changes\nv. Change the dependencies of the TAS without any investigations",
  "opts": [
   "i, ii, v",
   "ii, iv",
   "i, iii, v",
   "iii, iv"
  ],
  "ans": [
   3
  ],
  "official": "Consider:\ni. The documentation should be kept up-to-date based on the recent changes\nii. The failing test suites should be checked and fixed and failing test should be fixed according to the changes\niii. Additional improvements should be also noted for the future\niv. The documentation should be also updated in case of any changes to the TAS\nv. Dependency changes should be investigated before the implementation\nThus:\na) Is not correct\nb) Is not correct\nc) Is not correct\nd) Is correct"
 }
];
