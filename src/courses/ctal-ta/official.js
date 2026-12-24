/* Official ISTQB sample exam questions, answers and rationales for CTAL-TA v4.0.
   Source: istqb.org, Sample Exam set A v4.1 and its answer document.
   © International Software Testing Qualifications Board (ISTQB®). Extracts for non-commercial use, source acknowledged.
   Wording is unchanged; layout (line breaks, tables) is adapted for the app. The three drag-and-drop demo items have no answer options and are left out. */
export const SAMPLE_A = [
 {
  "id": "ta-a-01",
  "lo": "TA-1.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Why does a test analyst carry out the same activities in every increment of an incremental development model?",
  "opts": [
   "Because development is also done in cycles consisting of the same activities in every increment",
   "Because the activities of the test analyst in each increment are limited to test analysis and test design",
   "Because in each increment, the test analyst is involved as soon as the development begins",
   "Because each increment develops a new part of the software, which needs to be tested"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. In incremental development models, development is not necessarily cyclical.\nb) Is not correct. The test analyst usually needs to perform test analysis, design, implement, and execute tests for each increment.\nc) Is not correct. The test analyst’s work may be organized differently for each increment. Therefore, the initial time of involvement of the test analyst may vary for each increment.\nd) Is correct. Each increment is developed and tested independently. Therefore, the test analyst performs the same test activities for each increment (i.e., test analysis, test design, test implementation, and test execution)."
 },
 {
  "id": "ta-a-02",
  "lo": "TA-1.2.2",
  "k": "K2",
  "pts": 1,
  "q": "During test analysis, the test analyst decides to use the 2-value boundary value analysis technique for a domain “age” representing a client’s age, which is used to determine the client’s discount. Which of the following tasks should the test analyst perform during test design?",
  "opts": [
   "Define the test condition: “The system assigns a discount for a child less than 18 and a senior older than 64.”",
   "Determine whether or not the test cases should document the specific amount of the expected discounts",
   "Store the identified boundary values for clients’ ages in a test data repository to support automated test execution",
   "Write an automated test script using keyword-driven testing: “SetAge(18); VerifyDiscountIsNotAssigned().”"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Test conditions are defined during test analysis.\nb) Is correct. During test design, the test analyst determines in which areas low-level test cases or high-level test cases are appropriate. Indicating specific amounts is low-level while indicating whether the discount is applied is high-level.\nc) Is not correct. Test data is created and prepared for test execution during test implementation.\nd) Is not correct. Test scripts are written during test implementation."
 },
 {
  "id": "ta-a-03",
  "lo": "TA-1.2.3",
  "k": "K2",
  "pts": 1,
  "q": "Based on the following (simplified) test case:\n\nInput: age below 18\nExpected output: The system assigns a children’s discount\n\nA test analyst creates the following (simplified) test script using keyword-driven testing:\n\nEnterAge(17)\nVerifyChildrenDiscountApplied(yes)\nEnterAge(18)\nVerifyChildrenDiscountApplied(no)\n\nIn which test activity does this action take place?",
  "opts": [
   "Test analysis",
   "Test design",
   "Test implementation",
   "Test execution"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. In test analysis, the TA defines test conditions, but no test scripts.\nb) Is not correct. In test design, the TA designs test cases. In this action, the test case is already given.\nc) Is correct. A test script implements a test case during test implementation.\nd) Is not correct. Test scripts are an input to test execution, not an outcome."
 },
 {
  "id": "ta-a-04",
  "lo": "TA-1.3.3",
  "k": "K2",
  "pts": 1,
  "q": "A medical application has an interface for a health card reader. As a test analyst, you require a simulator for the health card reader to replace the hardware devices in the system test environment. You state the following requirements for the simulator:\n• The simulator shall implement the exact interface specification to the medical information system as the real devices.\n• Testers with access to the system test environment shall be able to edit and manage the virtual health cards.\n• The simulator shall be available during system test implementation and execution of all increments.\n\nWhich of the following information is missing and should be added?",
  "opts": [
   "A copy of the health card reader interface specification",
   "The specific period of time during which the simulator is needed",
   "A specific backup and restore procedure for the virtual health cards",
   "The organizational unit which shall provide and maintain the simulator"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. A reference to the existing interface specification is sufficient and already included in the first requirement item.\nb) Is not correct. The third requirement item already indicates that the simulator is needed during test implementation and execution. The specific time periods can be derived from the test schedule.\nc) Is not correct. Backup and restore procedures are overarching needs of the test environment. Individual components like the health card simulator do not need specific backup and restore procedures.\nd) Is correct. The responsibility for making the simulator available is one of the needed information items listed in the syllabus."
 },
 {
  "id": "ta-a-05",
  "lo": "TA-1.3.4",
  "k": "K2",
  "pts": 1,
  "q": "A mobile network operator’s existing rating and billing system will be replaced by new software. As rating and billing rules are very complex, the project test strategy plans to test the functional correctness with several days of live network traffic.\n\nAs a test analyst, you want to solve the test oracle problem of generating the details of expected bills for a large amount of traffic with a pseudo-oracle. Which of the following solutions can serve as a pseudo-oracle?",
  "opts": [
   "Run the existing in-house rating and billing system in the test environment to generate the expected results",
   "Use test scripts to generate expected results in simple test cases and accept all other actual results",
   "Run automated scripts to verify the phone call counts, durations, and types on the bills based on the traffic data",
   "Selectively change the call durations in the live network traffic and verify that the bills change accordingly"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The legacy system was developed independently to fulfill the same specifications, so it can serve as a ready-made pseudo-oracle.\nb) Is not correct. Restricting the test oracle to simple data and letting everything else pass is not an appropriate approach to testing for functional correctness. Complex test cases often induce high risk.\nc) Is not correct. This is property-based testing because it only verifies the consistency of inputs and outputs, not the complete correctness of the test results.\nd) Is not correct. This is metamorphic testing."
 },
 {
  "id": "ta-a-06",
  "lo": "TA-1.3.5",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about anonymized test data is MOST likely to be true?",
  "opts": [
   "Test data may lack the variability required for thorough testing",
   "Test data will be restricted to input data only",
   "Test data will be outdated as it is time-sensitive",
   "Test data will primarily serve as keywords for keyword-driven testing"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Anonymized data comes from production data, which may lack the variability required for thorough testing of various scenarios, including negative testing.\nb) Is not correct. Anonymized data comes from production data, and production data is not limited to input data. It can also contain, for example, expected results and configuration data.\nc) Is not correct. There is no direct connection between anonymization and time sensitivity or data aging.\nd) Is not correct. Anonymized production data may be used as values for keyword parameters rather than keywords themselves. Keywords are usually defined based on business processes, not on anonymized production data."
 },
 {
  "id": "ta-a-07",
  "lo": "TA-1.3.6",
  "k": "K3",
  "pts": 2,
  "q": "You are testing a queueing system using keyword-driven testing. The following keywords are available:\n• Start() – creates an empty queue\n• Enqueue(e) - inserts element e at the end of the queue\n• Dequeue() - removes an element from the beginning of the queue\n• CreateQueue(e1, e2,..., en) – a composite keyword equivalent to the sequence of keywords: Enqueue(e1), Enqueue(e2),..., Enqueue(en)\n• AssertFirstElement(e) - checks if there is an element e at the beginning of the queue; if not, the system returns an error message\n• AssertEmpty() - checks if the queue is empty; if not, the system returns an error message\n\nYou have designed the following test scripts:\n\ni) Start(); Enqueue(A); Enqueue(B); Dequeue();AssertFirstElement(A)\nii) Start(); Enqueue(A); Enqueue(B); Dequeue(); AssertNonempty()\niii) Start(); Enqueue(A); Dequeue(); Enqueue(B); AssertFirstElement(B)\niv) Start(); CreateQueue(A, B); Dequeue(); Dequeue(); AssertEmpty()\nv) Start(); CreateQueue(A, B); Dequeue(); AssertFirstElement(B)\n\nWhich of these test scripts verify the following acceptance criterion using the available keywords: \"If more elements were added to the queue than removed, the queue is not empty\"?",
  "opts": [
   "i), ii) and iii)",
   "ii), iv), and v)",
   "iii) and v)",
   "ii) and iv)"
  ],
  "ans": [
   2
  ],
  "official": "i) Is not correct. The verification is wrong because the remaining element is B, not A.\nii) Is not correct. The verification uses the keyword “AssertNonempty()” which is not available. It must be specified before using it.\niii) Is correct. The test script inserts an element A, it removes it, and then inserts a second element B. So, the queue is not empty and contains element B, which is verified by the assertion\niv) Is not correct. The verification is correct, but the test verifies that the queue is empty if the number of inserted elements equals the number of removed elements, which is not what the acceptance criterion says.\nv) Is correct. The test script inserts two elements, A and B, first. Then, it removes one, so after this removal, the queue is not empty and contains element B, which is verified by the assertion AssertFirstElement(B). This verifies the acceptance criterion."
 },
 {
  "id": "ta-a-08",
  "lo": "TA-1.3.7",
  "k": "K2",
  "pts": 1,
  "q": "As a test analyst in an incremental-iterative development process, how can you BEST support the management of testware in the test management tool?",
  "opts": [
   "Defining a standard severity classification for failures in test execution",
   "Specifying the pseudonymization procedure for test data extracted from the live system",
   "Managing the configuration of the test environments",
   "Selecting the most suitable set of test cases for regression testing"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. A severity classification supports defect management rather than the test management tool. Setting up defect management is the responsibility of the test manager.\nb) Is not correct. A pseudonymization procedure supports test data management rather than the test management tool.\nc) Is not correct. Managing the configuration of the test environments supports configuration management rather than the test management tool.\nd) Is correct. Selecting the suitable set of test cases for regression testing (i.e., manual/automated test execution) is a typical task of the test analyst related to testware management in the test management tool. It involves selecting and organizing the right set of test cases for each release, which is crucial in incremental and iterative development models."
 },
 {
  "id": "ta-a-09",
  "lo": "TA-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following are examples of how a test analyst can contribute to product risk analysis?",
  "opts": [
   "Interviewing business analysts about what can go wrong with the application",
   "Determining the scope of regression testing by performing an impact analysis",
   "Identifying and assessing new product risks that occur during test execution",
   "Estimating the damage that each product risk may cause when it occurs",
   "Applying the most suitable test techniques for each product risk"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. This is the contribution of the test analyst during risk identification, which is part of risk analysis.\nb) Is not correct. This is the contribution of the test analyst, but during risk control, not risk analysis.\nc) Is not correct. This task belongs to risk monitoring, not risk analysis.\nd) Is correct. This is the contribution of the test analyst during risk assessment, which is part of risk analysis.\ne) Is not correct. Applying test techniques is a risk mitigation activity that is not part of risk analysis."
 },
 {
  "id": "ta-a-10",
  "lo": "TA-2.2.1",
  "k": "K4",
  "pts": 3,
  "q": "You are given traceability information about the implemented functions (F1-F5), identified risks (R1-R5), and regression test cases (TC1-TC6) in the form of the following traceability matrices:\n\n|F\\R|R1|R2|R3|R4|R5\n|F1|X||||\n|F2|X|X|||\n|F3||X||X|X\n|F4|X||X|X|\n|F5|X||||X\n\n|R\\TC|TC1|TC2|TC3|TC4|TC5|TC6\n|R1|X|X||||\n|R2|X||X|||\n|R3|X|||X||\n|R4|||X||X|\n|R5|X|||||X\n\nYou also have the following information about the risk levels for all of the identified risks:\n\n|Risk|Risk level\n|R1|$15,000\n|R2|$10,000\n|R3|$2,000\n|R4|$5,000\n|R5|$20,000\n\nAll six test cases were executed in the last test cycle. Then, you are informed that the implementation of F3 has changed. You follow risk-based testing and apply an impact analysis, which allows executing only the test cases affected by code changes since the last test execution.\n\nDuring the next regression test suite execution, which test case should be executed LAST?",
  "opts": [
   "TC4",
   "TC5",
   "TC1",
   "TC3"
  ],
  "ans": [
   1
  ],
  "official": "First, an impact analysis is performed to determine which test cases are affected by the change in F3: F3 is traced back to R2, R4, and R5. These risks are traced to the following test cases:\n• R2 to TC1 and TC3\n• R4 to TC3 and TC5\n• R5 to TC1 and TC6 Therefore, the next regression test execution should involve only TC1, TC3, TC5 and TC6. Next, risk-based testing is applied to prioritize these test cases. From the risk level information, the order of risk mitigation should be R5, R2, and then R4. Hence, the priority is:\n• First, execute TC1 and TC6 to cover R5.\n• Next, execute TC3 to cover R2 (TC1 has already been executed).\n• At last, execute TC5 to cover R4 (TC3 has already been executed).\nSo, the test case to be executed last is TC5, and the correct answer is b."
 },
 {
  "id": "ta-a-11",
  "lo": "TA-2.2.1",
  "k": "K4",
  "pts": 3,
  "q": "You are system-testing a mobile banking application. The development is divided between a backend team that designs the business logic on the servers and a frontend team that designs the graphical user interface (GUI) and the application on the mobile devices. The backend team is experienced and can debug and resolve defects quickly and reliably. The frontend team has undergone a lot of staff turnover.\n\nRecently, critical failures occurred in production and were resolved in the previous release:\n• Payments rejected by the destination banks due to invalid bank account numbers. The root cause was insufficient validation of bank accounts in the mobile devices.\n• Incorrectly displayed GUI elements on some screen sizes and resolutions that obstructed users when entering payments.\n\nThe next release will contain the following changes:\n• A new feature was added that allows users to make payments by taking a photo of an invoice with their mobile device.\n• A major defect in the calculation of the account balance was fixed.\n• The navigation bar in the GUI was redesigned to comply with accessibility standards.\n\nYou have a comprehensive regression test suite with tests categorized by the impact of potential failures. Due to limited testing resources, you cannot execute them all, so you chose the history-based regression testing strategy. Which of the following test objectives suits this scenario THE BEST?",
  "opts": [
   "Execute all regression tests for the bank account validation using both photo-based and manually entered invoice payments",
   "Execute all regression tests for the settlement of payments and other features related to balance calculations",
   "Execute all regression tests with a critical or major risk impact of potential failures",
   "Execute the regression tests of the GUI containing the navigation bar on mobile devices with various displays, prioritized by the device distribution statistics",
   "Execute at least one regression test for each requirement, prioritizing the most frequently used scenarios"
  ],
  "ans": [
   0,
   3
  ],
  "official": "a) Is correct. Your historical data shows that bank account validation has a high likelihood of failure and a critical impact. Photographic recognition of bank accounts adds further risks.\nb) Is not correct. While the impact of a failure in the balance calculation is major, the backend team is reliable, so the likelihood of regression is very low. The overall risk does not justify executing all regression tests in this area.\nc) Is not correct. For features unrelated to the changes, the likelihood of failures is very low, so a major risk impact has a relatively low risk level. Due to the limited resources, regression testing should be limited to tests with critical risk impact not related to the changes, and tests with major risk impact can be omitted.\nd) Is correct. Historical data shows that the incorrect display of dialog elements on various mobile devices is highly likely to fail. The change of the navigation bar affects such dialog elements, so the risk level of regression in the graphical user interface is high.\ne) Is not correct. 100% coverage of the requirements would be coverage-based regression testing, not history-based regression testing."
 },
 {
  "id": "ta-a-12",
  "lo": "TA-3.1.1",
  "k": "K3",
  "pts": 2,
  "q": "A code complexity evaluation system takes two integers as input, representing the cyclomatic complexity (CC) and the number of variables in the code (VAR). The system checks whether the code is complex based on the following model:\n\nIF (CC ≥ 10) AND (VAR ≥ 8) THEN RETURN “the code is complex”\n\nThe domain determined by the intersection of the above two borders is a set of points in two-dimensional space with integer coordinates (CC, VAR).\n\nYou want to test the functional correctness of the implementation of this domain using domain testing.\n\nWhich set of test points could result from using the SIMPLIFIED domain coverage to test the correctness of this domain implementation?",
  "opts": [
   "(12, 7), (12, 8), (9, 10), (10, 10)",
   "(6, 5), (10, 8), (13, 10)",
   "(11, 8), (11, 9), (9, 11), (10, 11)",
   "(10, 10), (12, 8), (15, 11)"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. In simplified domain coverage for inequality borders, each boundary must be tested using ON and OFF points. (12, 8) and (12, 7) are ON and OFF for the boundary VAR ≥ 8. (10, 10) and (9, 10) are ON and OFF points for the boundary CC ≥ 10. Hence, these four points form a set of test points according to the simplified domain coverage.\nb) Is not correct. (10, 8) is ON for both boundaries, but each ON point for a given boundary should be an IN point for all the other boundaries. Also, OFF points for both boundaries are missing. Moreover, (6, 5) is neither ON nor OFF for any of the borders.\nc) Is not correct. An OFF point for the boundary VAR ≥ 8 is missing. Also, (11, 9) is neither ON nor OFF for any of the borders.\nd) Is not correct. (15, 11) is neither ON nor OFF for any of the borders. Also, OFF points are missing for both borders."
 },
 {
  "id": "ta-a-13",
  "lo": "TA-3.1.1",
  "k": "K3",
  "pts": 2,
  "q": "The requirements for brewing espresso are:\n• The pressure shall be at least 9 bars for ideal extraction.\n• The temperature shall be at least 90°C and at most 96°C to prevent under-extracting or burning coffee.\n\nYou test the software controller that opens the hot water valve when pressure (P) and temperature (T) are in the right range (i.e., P≥9 AND T≥90 AND T≤96) and shuts it otherwise (i.e., P<9 OR T<90 OR T>96). The barometer measures the pressure with a precision of 0.1 bar; the thermometer works with a precision of 0.5°C. Your test suite executes the controller with the following inputs (P, T) of pressure in bar and temperature in degrees Celsius:\n\nA = (9, 90)\nB = (9, 96)\nC = (8.9, 93)\nD = (10, 96.5)\nE = (10, 93)\nF = (8, 89)\nG = (10, 98)\n\nWhich of the following inputs is missing for 100% reliable domain coverage?",
  "opts": [
   "(8, 93)",
   "(9.7, 90.5)",
   "(10.9, 89.5)",
   "(10, 90)"
  ],
  "ans": [
   2
  ],
  "official": "The equivalence partitions are defined by the expression with the two variables P (pressure) and T (temperature) for EP1: P≥9 AND T≥90 AND T≤96 and EP2: P<9 OR T<90 OR T>96. EP1 has three closed borders, defined by the three atomic conditions. Reliable domain coverage requires one ON, one OFF, one IN, and one OUT point for each of them. EP2 has three open borders.\nThe graph below visualizes the relation of the tested points A to G to the borders.\n[[img:ta-a-q13-answer.png|Graph with pressure P on the horizontal axis and temperature T on the vertical axis. A is at 9 bar and 90°C, B at 9 bar and 96°C, C just left of 9 bar between them, D just above 96°C, E inside the area, F below 9 bar and 90°C, G well above 96°C.]]\nThe table below indicates which coverage items are covered by (at least) one of the points A - G and which are missing:\n|EP1 Borders|ON|OFF|IN|OUT\n|P≥9|A|C|E|F\n|T≥90|A|-|E|F\n|T≤96|B|D|E|G\n\n|EP2 Borders|ON|OFF|IN|OUT\n|P<9|C|A|F|E\n|T<90|-|A|F|E\n|T>96|D|B|G|E\nTherefore, c) is correct. (10.9, 89.5) is an OFF point for T≥90 and, at the same time, an ON point for T<90 since the temperature 89.5 is closest to the border by the given precision of 0.5°C."
 },
 {
  "id": "ta-a-14",
  "lo": "TA-3.1.2",
  "k": "K3",
  "pts": 2,
  "q": "You are testing the functional correctness of a particular application on various environments, described by the following parameters and their possible values:\n• operating system (possible values: Windows, Linux, iOS)\n• RAM (possible values: 16GB, 32GB, 64GB)\n• whether there is a USB-C port (possible values: yes, no)\n\nBased on market research, the most common configuration is Windows OS with 16GB of memory and a USB-C port. You have already prepared the tests for the following configurations:\n• Windows, 16GB, USB-C\n• iOS, 16GB, USB-C\n• Windows, 32GB, USB-C\n• Windows, 64GB, USB-C\n• Linux, 16GB, no USB-C\n\nConsider the following new configurations that can be tested:\n\ni) Windows, 16GB, no USB-C\nii) Linux, 16GB, USB-C\niii) Linux, 64GB, no USB-C\niv) iOS, 32GB, no USB-C\nv) iOS, 64GB, USB-C\n\nWhich of them should be added to the existing set to fully achieve the BASE CHOICE coverage criterion?",
  "opts": [
   "i) and ii)",
   "iii) and iv)",
   "ii), iv), and v)",
   "i), iii), and v)"
  ],
  "ans": [
   0
  ],
  "official": "Justification. Base Choice requires to test the base configuration and all configurations where only one element is replaced with all possible values. Therefore, we need six following test cases to achieve Base Choice coverage:\n1. Win, 16, USB-C (base configuration)\n2. Linux, 16, USB-C (OS replaced with Linux)\n3. iOS, 16, USB-C (OS replaced with iOS)\n4. Win, 32, USB-C (memory replaced with 32GB)\n5. Win, 64, USB-C (memory replaced with 64GB)\n6. Win, 16, no USB-C (USB-C port replaced with no USB-C port)\nConfigurations 1, 3, 4, and 5 are already in the existing set of configurations. Hence, we need to add 2 (Linux, 16, USB-C) and 6 (Windows, 16GB, no USB-C), so the correct answer is a."
 },
 {
  "id": "ta-a-15",
  "lo": "TA-3.1.2",
  "k": "K3",
  "pts": 2,
  "q": "A company offering house insurance policies has several policy options. They depend on the following factors:\n• Building type: house, semi-detached, apartment building, cottage\n• Material: wood, concrete, brick, mixed\n• Location: city, suburb, countryside\n\nUsing pairwise testing, how many test cases are required to achieve 100% pairwise coverage?",
  "opts": [
   "16",
   "12",
   "64",
   "4"
  ],
  "ans": [
   0
  ],
  "official": "You need 4x4 for the combination of all pairs for building type and material. All combinations of building type and location, as well as all combinations of material and location, can be defined within these 16 test cases, for example:\n|TC|Building type|Material|Location\n|1|house|wood|city\n|2|house|concrete|suburb\n|3|house|brick|countryside\n|4|house|mixed|city\n|5|semi-detached|wood|suburb\n|6|semi-detached|concrete|countryside\n|7|semi-detached|brick|city\n|8|semi-detached|mixed|suburb\n|9|apartment|wood|countryside\n|10|apartment|concrete|city\n|11|apartment|brick|suburb\n|12|apartment|mixed|countryside\n|13|cottage|wood|city\n|14|cottage|concrete|suburb\n|15|cottage|brick|countryside\n|16|cottage|mixed|city\nHence, a) is correct."
 },
 {
  "id": "ta-a-16",
  "lo": "TA-3.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which difficulty of random testing can be addressed by using GUIDED random testing?",
  "opts": [
   "Lack of well-defined coverage criteria",
   "Dependence on an automated test oracle",
   "Redundancy of selected test data",
   "Neglecting data semantics"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. A lack of well-defined coverage criteria makes it difficult to conduct random testing regardless of the type of random testing that is used.\nb) Is not correct. If a tester does not have an automated test oracle, guided random testing will be as ineffective as unguided random testing.\nc) Is correct. Redundancy of selected test data can be avoided by modifying the probability distribution to draw an element each time from among those not yet drawn. In this way, no two drawn elements will repeat.\nd) Is not correct. Data semantics does not depend on whether guided or unguided testing is used."
 },
 {
  "id": "ta-a-17",
  "lo": "TA-3.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is an example of CRUD testing?",
  "opts": [
   "Verifying that a user, after creating an account and defining a password, can modify the account password",
   "Verifying that a system accepts, as a password, any of 1,000 randomly generated strings of various lengths",
   "Verifying that the time from requesting a password change to verifying that change is less than 10 milliseconds",
   "Checking whether a new user can use a password that another user has already used"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. One variant of CRUD testing verifies that all possible operations occur with a given entity. In this case, CRUD testing checks if the “U” operation (update) is possible for a given entity (password).\nb) Is not correct. This is an example of random testing and has nothing to do with operations for entities such as create, read, update, or delete.\nc) Is not correct. This is an example of performance testing.\nd) Is not correct. This test has nothing to do with operations for entities such as create, read, update, or delete."
 },
 {
  "id": "ta-a-18",
  "lo": "TA-3.2.2",
  "k": "K3",
  "pts": 2,
  "q": "You are testing a system that implements a circuit breaker pattern. The system is modeled with the state transition diagram shown below.\n\n[[img:ta-a-q18.png|State transition diagram. Start leads to Closed. Closed goes to Open on fail and to End on ok. Open goes to HalfOpen on timeout and to End on fail. HalfOpen goes to Closed on ok and to Open on fail. End leads to the final state.]]\n\nAll potential round trips are feasible. You have already designed the test case exercising the following sequence of states:\n\nClosed, Open, HalfOpen, Closed, Open, HalfOpen, Open, End\n\nWhat is the round trip coverage achieved by this test case?",
  "opts": [
   "100%",
   "50%",
   "60%",
   "80%"
  ],
  "ans": [
   3
  ],
  "official": "There are 5 round trips:\n• RT1: Closed, Open, HalfOpen, Closed\n• RT2: Open, HalfOpen, Closed, Open\n• RT3: HalfOpen, Closed, Open, HalfOpen\n• RT4: Open, HalfOpen, Open\n• RT5: HalfOpen, Open, HalfOpen\nThe test case exercising the sequence of states ’Closed, Open, HalfOpen, Closed, Open, HalfOpen, Open, End’ covers RT1, RT2, RT3, and RT4. Therefore, it achieves 4/5 = 80% round trip coverage. Hence, answer d) is correct."
 },
 {
  "id": "ta-a-19",
  "lo": "TA-3.2.2",
  "k": "K3",
  "pts": 2,
  "q": "You are responsible for designing state-based tests for a system component that manages the lifecycle of claims for an insurance company. You have the following specification.\n\n[[img:ta-a-q19.png|State transition diagram. Applied goes to Accepted on accept. Accepted goes to Activated on activate, and to Closed on close with x := acc. Activated goes to Accepted on goBack, and to Closed on close with x := act. Closed goes to Activated on goBack if x == act, to Accepted on goBack if x == acc, and to Archived on archive.]]\n\nThe variable x contains the claim resolution type with values ’acc’ for accepted and ’act’ for active. How many different 1-switches must be exercised by the resulting test suite in order to achieve 100% 1-switch coverage?",
  "opts": [
   "16",
   "14",
   "8",
   "15"
  ],
  "ans": [
   1
  ],
  "official": "There are 16 1-switches in general:\n• Applied > Accepted > Closed\n• Applied > Accepted > Activated\n• Accepted > Activated > Closed\n• Accepted > Activated > Accepted\n• Accepted > Closed > Activated\n• Accepted > Closed > Archived\n• Accepted > Closed > Accepted\n• Activated > Accepted > Closed\n• Activated > Accepted > Activated\n• Activated > Closed > Activated\n• Activated > Closed > Archived\n• Activated > Closed > Accepted\n• Closed > Activated > Accepted\n• Closed > Activated > Closed\n• Closed > Accepted > Closed\n• Closed > Accepted > Activated\nHowever, taking the guard conditions into account, two of them are infeasible: Accepted > Closed > Activated and Activated > Closed > Accepted. Hence, b) is correct."
 },
 {
  "id": "ta-a-20",
  "lo": "TA-3.2.3",
  "k": "K3",
  "pts": 2,
  "q": "You test a food ordering scenario based on the following use case:\n\n1. The customer opens the application and logs in.\n2. The customer browses the menu and selects items to order.\n3. The customer adds selected items to the cart.\n4. The customer proceeds to the checkout.\n5. The application displays the order summary, including items, quantities, and total price.\n6. The customer confirms the order.\n7. The application asks if the saved payment method should be used.\n8. The customer confirms the saved payment method.\n9. The application processes the payment.\n10. The application sends a confirmation notification to the customer.\n11. The application forwards the order to the restaurant.\n12. The application updates the order status to \"Confirmed\".\n\nAlternative scenarios:\n\n4A. The customer goes back to browsing the menu. The scenario goes back to step 2.\n6A. The customer goes back to browsing the menu. The scenario goes back to step 2.\n7A. No payment method is saved. The system asks for the credit card details. The customer fills in the data. The scenario goes to step 9.\n7B. More than one payment method is saved. The system asks the customer to select one of the payment methods. The scenario goes to step 9.\n\nExceptions:\n\n9A. The payment process fails. The system informs the customer about the error. The use case ends.\n\nThe adopted test strategy requires testing the main scenario and all of the alternatives and exceptions. The test strategy allows more than one alternative to be tested within a single test case. However, it is forbidden to create test cases in which both an alternative and an exception would occur (i.e., if an exception occurs in a test case, no alternative can occur in it).\n\nWhat is the MINIMUM number of test cases that will cover all the scenarios for this use case?",
  "opts": [
   "2",
   "3",
   "4",
   "5"
  ],
  "ans": [
   2
  ],
  "official": "One test case is required for the main scenario: 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,\none test case for exception 9A (no alternative scenarios are allowed to be combined with this one, due to the test strategy): 1, 2, 3, 4, 5, 6, 7, 8, 9A,\nand two test cases for the alternative scenarios:\n1, 2, 3, 4A, 2, 3, 4, 5, 6, 7A, 9, 10, 11, 12\n1, 2, 3, 4, 5, 6A, 2, 3, 4, 5, 6, 7B, 9, 10, 11, 12\nNote that although it is generally allowed to combine alternatives, alternatives 7A and 7B cannot occur in the same test case.\nHence, four test cases are required, and the correct answer is c."
 },
 {
  "id": "ta-a-21",
  "lo": "TA-3.2.3",
  "k": "K3",
  "pts": 2,
  "q": "Consider the following activity diagram.\n\n[[img:ta-a-q21.png|Activity diagram. Receive order is followed by a fork into two parallel flows. First flow: Fill order, then a decision between Arrange priority delivery and Arrange regular delivery, then a merge. Second flow: Send invoice, then Receive payment. Both flows meet in a join before the end.]]\n\nWhat is the MINIMUM number of test cases to exercise all scenarios defined by this diagram?",
  "opts": [
   "2",
   "3",
   "6",
   "4"
  ],
  "ans": [
   0
  ],
  "official": "There are two scenarios: one with the priority order and one with the regular order. In both cases the process of sending an invoice and receiving payment is done in parallel. Therefore, two test cases are enough. Hence, a) is correct."
 },
 {
  "id": "ta-a-22",
  "lo": "TA-3.3.1",
  "k": "K3",
  "pts": 2,
  "q": "You are testing a payment system via an ATM. The payment can be made by debit card (D) or cash (C), and its acceptability depends on several factors, including the PIN, the amount requested, and the location of the ATM. The business rules are described in a decision table shown below:\n\n|Conditions|R1|R2|R3|R4|R5|R6|R7|R8|R9|R10|R11|R12\n|C1 Payment type|D|D|D|D|D|D|D|D|C|C|C|C\n|C2 PIN OK|Y|Y|Y|Y|N|N|N|N|n/a|n/a|n/a|n/a\n|C3 Requested amount OK|Y|Y|N|N|Y|Y|N|N|Y|Y|N|N\n|C4 Location OK|Y|N|Y|N|Y|N|Y|N|Y|N|Y|N\n|Actions||||||||||||\n|A1 Process payment|X|X|||||||X|X||\n|A2 Inform bank||X||X||||||||\n|A3 Inform client||X|X|X|X|X|X|X|||X|X\n\nWhat is the MINIMUM number of columns this decision table can have after minimization?",
  "opts": [
   "4",
   "5",
   "6",
   "7"
  ],
  "ans": [
   3
  ],
  "official": "The minimized table is presented below.\n|Conditions|R1|R2|R3|R4|R5-8|R9-10|R11-12\n|C1 Payment type|D|D|D|D|D|C|C\n|C2 PIN OK|Y|Y|Y|Y|N|n/a|n/a\n|C3 Requested amount OK|Y|Y|N|N|-|Y|N\n|C4 Location OK|Y|N|Y|N|-|-|-\n|Actions|||||||\n|A1 Process payment|X|X||||X|\n|A2 Inform bank||X||X|||\n|A3 Inform client||X|X|X|X||X\nThe minimized table has 7 columns. Therefore, the correct answer is d."
 },
 {
  "id": "ta-a-23",
  "lo": "TA-3.3.1",
  "k": "K3",
  "pts": 2,
  "q": "Consider the following minimized decision table.\n\n|Conditions|R1|R2|R3|R4|R5\n|C1 Registered customer|T|T|T|T|F\n|C2 Longterm customer|T|-|-|T|-\n|C3 Credit card expired|F|T|F|F|-\n|C4 Purchase amount <= 500€|T|T|T|F|-\n|Actions|||||\n|A1 Credit card option offered|X||X|X|\n|A2 Instant transfer option offered|X|X|X||X\n|A3 Direct debit option offered|X|X|||\n\nMatch the rules (1-4) with their characteristics (A-D).\n\n1. Rule R2\n2. Rule R3\n3. Rule R4\n4. Rule R5\n\nA. Its checksum is 1\nB. Its checksum is 2 and it is consistent with the other rules\nC. Its checksum is 8\nD. It is inconsistent with the rule R1",
  "opts": [
   "1D, 2A, 3C, 4B",
   "1B, 2D, 3A, 4C",
   "1B, 2C, 3A, 4D",
   "1D, 2B, 3C, 4A"
  ],
  "ans": [
   1
  ],
  "official": "R2 has one \"-\" value, so it represents 2 possible combinations of conditions: TTTT and TFTT, so its checksum is 2. None of these combinations overlap with other rules, so it is consistent with the other rules (hence, 1B).\nR3 matches the combination TTFT, which is also represented by R1, but these two columns are not action-equivalent, so R3 is inconsistent with R1 (hence, 2D).\nR4 has no \"-\" values, so it represents only one combination of conditions, so its checksum is 1 (hence, 3A).\nR5 has three \"-\" values so it represents 2*2*2 = 8 possible combinations of conditions (hence, 4C).\nTherefore:\na) Is not correct.\nb) Is correct.\nc) Is not correct.\nd) Is not correct."
 },
 {
  "id": "ta-a-24",
  "lo": "TA-3.3.2",
  "k": "K3",
  "pts": 2,
  "q": "You are testing a function that searches for hotels according to a given criteria. In the input, the user selects the search area (A), and the minimum (Min) and maximum (Max) allowed price per night. The function returns a list (L) of hotels meeting the criteria.\n\nLet A1, Min1, and Max1 be the input, and L1 be the expected output of the source test case. Let A2, Min2, and Max2 be the input, and L2 be the expected output of the follow-up test case.\n\nWhich of the following describes a correct metamorphic relation between the source test case and the follow-up test case for the search function?",
  "opts": [
   "If A1 = A2 and Max1 - Min1 > Max2 - Min2, then L2 contains all hotels from L1",
   "If Min2 < Min1 and Max2 > Max1, then L2 has at least as many elements as L1",
   "If A1 and A2 are disjoint, then L1 and L2 are disjoint",
   "If A2 is contained in A1, then L1 contains all hotels from L2"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. For the same area, the price ranges can fulfill the relation Max1 - Min1 > Max2 – Min2, but they may form two disjoint intervals. For example, if Min1 = 0, Max1 = 100, Min2 = 200, and Max2 = 201, the relation holds, but the lists L1 and L2 must be disjoint because they contain hotels with disjoint intervals of prices.\nb) Is not correct. Making the price range Min1... Max1 to a subset of Min2... Max2 does not guarantee that L1 is a subset of L2 since the areas A1 and A2 might differ.\nc) Is correct. No hotel can exist in two different locations. Therefore, if A1 and A2 are disjoint, the search results for these two disjoint areas must also be disjoint.\nd) Is not correct. The relation between L1 and L2 depends not only on the areas A1 and A2 but also on the price ranges. For example, if Min1 = 0, Max1 = 99, Min2 = 100 and Max2 = 200, then any hotel in A2 with prices between 100 and 200 will be in L2 but not in L1."
 },
 {
  "id": "ta-a-25",
  "lo": "TA-3.3.2",
  "k": "K3",
  "pts": 2,
  "q": "A route planning system calculates the optimal route for a car trip. You test the system, using an API function that has three input parameters: starting point coordinates X, destination point coordinates Y, and optimization criterion O. Criterion O can take one of two values: S (search for the shortest route) or T (search for the route with the fastest travel time). The function returns the length of the optimal route in kilometers. You test the correctness of the system using metamorphic testing with the following metamorphic relations:\n• MR1: If the criterion changes from S to T, and X and Y remain unchanged, the calculated distance cannot decrease.\n• MR2: For the criterion S, the sum of the lengths of routes from X to Y and from Y to Z cannot be lower than the length of the route from X to Z.\n\nSuppose Rome, Pisa, and Milan are the coordinates of three points on the map. The two source test cases are as follows:\n• TC1. Input: X = Rome, Y = Pisa, O = S. Output: 335 km.\n• TC2. Input: X = Pisa, Y = Milan, O = S. Output: 282 km.\n\nWhich of the following follow-up test cases causes a failure by violating at least one of the metamorphic relations MR1 or MR2?",
  "opts": [
   "Input: X = Rome, Y = Rome, O = S. Output: 335 km",
   "Input: X = Pisa, Y = Milan, O = T. Output: 282 km",
   "Input: X = Milan, Y = Pisa, O = S. Output: 283 km",
   "Input: X = Rome, Y = Milan, O = S. Output: 630 km"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Although this test case may indicate a failure (the route from a point to itself should be 0 km), this test case, when paired with TC1, TC2, or both of them, does not fulfill the assumptions of either MR1 or MR2, so neither MR1 nor MR2 can be violated.\nb) Is not correct. When paired with both TC1 and TC2, this test case does not fulfill the assumptions of MR2. When paired with TC1, it does not fulfill the assumptions of MR1, so it cannot violate MR1. When paired with TC2, it fulfills the assumptions of MR1, but in this case, the relation MR2 holds since 282 km >= 282 km.\nc) Is not correct. When paired with TC1 or TC2, this test case does not fulfill the assumptions of MR1, so MR1 cannot be violated. When paired with TC1 and TC2, the assumptions for MR2 are not fulfilled, so MR2 also cannot be violated.\nd) Is correct. This test case, when paired with both TC1 and TC2, fulfills the assumptions of MR2, but MR2 is not fulfilled because, according to MR2, the actual result for X = Rome, Y = Milan, O = T should be less than or equal 335 km + 282 km = 617 km, but it equals 630 km."
 },
 {
  "id": "ta-a-26",
  "lo": "TA-3.4.1",
  "k": "K3",
  "pts": 2,
  "q": "You are the test analyst for a company developing a new e-commerce platform. The platform aims to revolutionize online shopping by integrating augmented reality features that allow users to try on clothing and accessories virtually. The discussion between the development team and product owners revealed several important factors that should be taken into account when testing the platform in the upcoming iteration:\n• The user interface must be intuitive and responsive across various web browsers. Particular attention should be paid to the augmented reality features and their integration with the overall user experience.\n• The platform must be compatible with the most popular headsets on the market.\n• The core functionalities of the e-shopping platform (e.g., browsing products, shopping cart features, ordering process, and payment) will be implemented using the existing mechanisms from the previous platform created by the company.\n\nYou are tasked with preparing test charters for exploratory testing on this platform during the current iteration. Exploratory testers are experienced users of e-shopping platforms who now have a thorough understanding of the product being developed.\n\nWhich of the following test charters for an exploratory test session BEST addresses the issues from the scenario above?",
  "opts": [
   "Test charter 1: Explore the checkout process With various payment methods To Discover security vulnerabilities",
   "Test charter 2: Explore the augmented reality “Product Visualization” feature With Firefox web browser To Discover user experience problems",
   "Test charter 3: Explore the payment process With various devices and screen sizes To Discover compatibility problems regarding various headset types",
   "Test charter 4: Explore the augmented reality “Fitting Room” feature With various web browsers To Discover usability problems"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. First, the security vulnerabilities do not have the highest priority in the scenario. Second, the payment process will be implemented by reusing the mechanisms from the previous project, so it is unlikely that there will be any serious security issues. This test charter fails to address the proper test objectives.\nb) Is not correct. This test charter focuses only on a particular browser, but the scenario suggests that adaptability to various browser types is key here. Therefore, the test charter should reflect that. The scope of this test charter is too narrow.\nc) Is not correct. First, the payment process should work fine, as it will be implemented by reusing the proven software. Second, it is unlikely that the payment process will require an augmented reality headset. This test charter fails to address the proper test objectives.\nd) Is correct. This test charter addresses the proper test objective, focusing on augmented reality features tested in various environments to find user experience problems related to augmented reality features."
 },
 {
  "id": "ta-a-27",
  "lo": "TA-3.4.1",
  "k": "K3",
  "pts": 2,
  "q": "The e-commerce company is about to launch its new web application, and its success depends heavily on the flawless operation of its payment system. Your task is to verify that the payment system has the required level of functional correctness and usability.\n\nThe development team recently completed the payment system’s core features and deployed them to a staging environment, which is a replica of the production environment but isolated for testing purposes.\n\nThe payment system is designed to handle a variety of payment methods, including credit card payments, simplified mobile payments, and direct bank transfers. The development team has already implemented a comprehensive set of synthetic test data, including dummy credit card numbers, bank accounts, and various transactions.\n\nWhich of the following is the MOST appropriate test charter for verifying the functional correctness and usability of the payment system?",
  "opts": [
   "Explore the payment system on an external network with penetration testing by simulating attacks to discover if it has any potential system vulnerabilities",
   "Explore the e-commerce web application on the production server with various personas and usage scenarios to discover system-wide functional and performance issues",
   "Explore the payment system on the staging server with synthetic test data to evaluate the usability of the payment procedure, the accuracy of results, and to detect areas for improvement",
   "Explore the graphical user interface of the payment system with user experience design guidelines to discover the intuitiveness and aesthetics of the user interface"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. It focuses on the security aspect of the payment system, which does not align with the given test objectives.\nb) Is not correct. The scope of exploration is set too broadly, covering the entire e-commerce web application. Also, using the production server is not appropriate for the test environment.\nc) Is correct. This test charter is the most suitable for the given situation. It clearly specifies the payment system as the target of exploration. It states the relevant resources (i.e., test data and the staging server) and the information to be discovered (i.e., accuracy, usability, potential defects, and areas for improvement in the payment process).\nd) Is not correct. It focuses solely on the user interface, excluding the core functional testing of the payment process."
 },
 {
  "id": "ta-a-28",
  "lo": "TA-3.4.2",
  "k": "K3",
  "pts": 2,
  "q": "Your organization is developing an astronomy quiz app. The specification indicates that 24 astronomy questions are randomly selected from a pool and presented one by one to the player. Each question has four possible answers. One of them is correct; the others are not. When the player selects an answer, the quiz indicates whether the selection is correct or incorrect. Subsequently, the player can proceed to the next question. The quiz displays the score when the player has completed all 24 questions.\n\nAs the test analyst, you designed a checklist to guide experience-based functional system testing.\n\nWhich of the following checklist items is MOST appropriate for verifying the correct flow of user interactions?",
  "opts": [
   "When the application displays a question, are four different answers displayed and selectable?",
   "For each question, does the application indicate which answer is correct and which answers are incorrect?",
   "When the player selects an incorrect answer to a question, does the application mark the incorrect answer red and the correct answer (not selected) green?",
   "How long does an astronomy amateur require, on average, to answer the 24 questions?"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This checklist item fulfills all the criteria listed in the syllabus (i.e., specific, unambiguous, consistent, relevant, maintainable, actionable, measurable, and can be answered with ’yes’ or ’no’).\nb) Is not correct. This checklist item is ambiguous, because the application should only indicate the correct and incorrect answers when the user has selected one.\nc) Is not correct. This checklist item is inconsistent with the specification, which does not indicate that correctness should be indicated by colors.\nd) Is not correct. This checklist item cannot be answered with ’yes’ or ’no’."
 },
 {
  "id": "ta-a-29",
  "lo": "TA-3.4.2",
  "k": "K3",
  "pts": 2,
  "q": "You are responsible for the system testing of a web-based single-player computer game. You have performed experience-based testing for previous versions of the game using a checklist. Among others, you have tested interrupting the game with the following checklist items:\n\n|ID|Description\n|INTERRUPT-01|Can the player interrupt the game at any time?\n|INTERRUPT-02|Are the user actions that interrupt the game consistent across all web pages?\n|INTERRUPT-03|Does the application show the same warning with the two buttons to confirm the interruption or continue the game every time it is interrupted?\n\nThe next increment focuses on the accessibility of the computer game for players with various disabilities, without changing the functionality. Which of the following checklist items should you add to your checklist to address the new features?",
  "opts": [
   "Given the interrupt warning, if the player clicks the ’Continue game’ button, does the application resume the game where it was left?",
   "Is the game vulnerable to security attacks when players with disabilities interrupt it on purpose or unintentionally?",
   "Is the readability of the interrupt warning text and the captions of the buttons at a maximum of 5th-grade school English?",
   "Are the colors of the buttons on the interrupt warning clearly distinguishable for players with red-green color deficiency?",
   "Which is the highest grade of color blindness with which players can still differentiate the colors of the buttons of the interrupt warning?"
  ],
  "ans": [
   2,
   3
  ],
  "official": "a) Is not correct. This is an additional checklist item verifying functional correctness rather than accessibility. Since functionality is unchanged, this checklist item does not address the changes.\nb) Is not correct. This is an additional checklist item verifying security rather than accessibility. There is no reason to believe that disabled players’ behavior will impact the game’s vulnerability.\nc) Is correct. This verifies the accessibility of the game interrupt situation for players with reading difficulties.\nd) Is correct. This verifies the accessibility of the game interrupt situation for players with visual disabilities.\ne) Is not correct. This is not a valid checklist item because the answer cannot be given as yes/no/not applicable."
 },
 {
  "id": "ta-a-30",
  "lo": "TA-3.4.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following BEST utilizes the advantages of crowd testing?",
  "opts": [
   "Designing test cases with a test analyst",
   "Performing beta testing with diverse users",
   "Executing the same test scripts repeatedly",
   "Reviewing the GUI design with many reviewers"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Crowd testing is a type of dynamic testing. It is not about test case design.\nb) Is correct. Crowd testing distributes tests among a group of internal or external testers with diverse backgrounds and locations, making it a good option for performing beta testing.\nc) Is not correct. Executing test scripts repeatedly does not utilize the main advantage of crowd testing which provides variability and real user perspective.\nd) Is not correct. Crowd testing is a type of dynamic testing, not static testing."
 },
 {
  "id": "ta-a-31",
  "lo": "TA-3.5.1",
  "k": "K4",
  "pts": 3,
  "q": "You are a test analyst on a project for a route-finding application for drivers. The project is conducted using Scrum, which combines elements from both iterative development models and incremental development models. In the current iteration of the project, three features were developed and are currently under test:\n• an interactive map interface that allows users to visualize routes\n• a turn-by-turn navigation instruction for guiding users along their chosen route with real-time updates on upcoming turns, exits, and maneuvers\n• voice guidance providing hands-free instruction to drivers, enhancing safety and convenience during the journey\n\nThe application is being developed for smartphones and is expected to work on both iOS and Android systems. Test analysts in each iteration are responsible for system testing on the fully integrated app.\n\nThe test analysis has revealed that it may be difficult or even impossible to assess whether the route found by the algorithm is optimal. The risk analysis identified the following very high-level risk: “The application fails to work correctly on all potential configurations of mobile devices, including items such as network settings, phone type, operating system, display settings, and time and date settings.”\n\nConsidering only the information described in the above scenario, which of the following test techniques will be most useful in designing test cases for the system under test?",
  "opts": [
   "Domain analysis",
   "Metamorphic testing",
   "CRUD testing",
   "Decision table testing",
   "Pairwise testing"
  ],
  "ans": [
   1,
   4
  ],
  "official": "a) Is not correct. Domain analysis is not suitable because the scenario does not provide any information suggesting a high defect risk in domain implementation.\nb) Is correct. Metamorphic testing is appropriate because the scenario clearly implies that there will be no test oracle. In such cases, metamorphic testing is a good solution that can address the test oracle problem.\nc) Is not correct. CRUD testing is not suitable because the scenario does not suggest any need to verify the lifecycle of entities processed by the test object.\nd) Is not correct. Decision table testing is not suitable because the scenario does not describe any rule-related issues.\ne) Is correct. Pairwise testing is appropriate because the risk that the application will not work for some configurations can be addressed by applying pairwise testing."
 },
 {
  "id": "ta-a-32",
  "lo": "TA-3.5.1",
  "k": "K4",
  "pts": 3,
  "q": "A new AI-based system is being developed. The management claims that it improves the accuracy of predictions of thunderstorms by an order of magnitude. One challenge you identified quickly is that the number of input parameters and their values is potentially very high. In addition, the AI-based system was not sufficiently specified, i.e. the test basis is incomplete and ambiguous. However, there is a proper set of test cases created by a subject matter expert who unfortunately left the project. There is pressure from management to deliver the system soon.\n\nWhich of the following test techniques should be applied in this context?",
  "opts": [
   "State-based testing",
   "Metamorphic testing",
   "Scenario-based testing",
   "Combinatorial testing",
   "CRUD testing"
  ],
  "ans": [
   1,
   3
  ],
  "official": "a) Is not correct. There is no indication in the description that the test object may assume any states that could be checked.\nb) Is correct. A set of test cases is already available, but the former subject matter expert left the project. Determining metamorphic relations for the source test cases is applicable and a good choice because the test basis is weak and may probably not be used as a test oracle.\nc) Is not correct. There is no hint that scenarios are available.\nd) Is correct. Combinatorial testing is a viable solution because it requires little time and a large number of parameters and parameter values.\ne) Is not correct. There is no indication in the description that CRUD lifecycle functionality is relevant."
 },
 {
  "id": "ta-a-33",
  "lo": "TA-3.5.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is a benefit of test design automation and why?",
  "opts": [
   "Improved defect prevention due to early modeling of test conditions",
   "Effective defect detection due to repeatable, automated test scripts",
   "Efficient maintenance of test scripts due to configuration management",
   "Faster analysis of anomalies due to automated failure recognition"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Early modeling of test conditions from the testing perspective is effective quality control of the test basis, which prevents defect occurrence in the work products produced in the subsequent phases of the software development lifecycle.\nb) Is not correct. Repeatable, automated test scripts are beneficial for test execution automation, not test design automation.\nc) Is not correct. Configuration management has many benefits, but configuration management is not part of test design automation.\nd) Is not correct. Automated failure recognition has nothing in common with test design automation."
 },
 {
  "id": "ta-a-34",
  "lo": "TA-4.1.1",
  "k": "K2",
  "pts": 1,
  "q": "You are testing the following user story for an e-shop app:\n\nAs a registered customer\nI want to filter for a specific category of items\nSo that I don’t have to browse through the entire assortment of the store\n\nWhich of the following is an example of functional correctness testing for this user story?",
  "opts": [
   "Verifying that the filtering mechanism lists those categories for which the shop offers items",
   "Verifying that filtering by a particular category shows items belonging to this and only this category",
   "Verifying that the category tree is loaded correctly from a customer relations management system",
   "Verifying that the filtering function is easy to learn and its GUI is simple and aesthetically pleasing"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. This is an example of functional appropriateness testing because it tests whether the categories listed are helpful for the users.\nb) Is correct. This is an example of functional correctness testing because it verifies the functional correctness of a feature, namely, the correctness of the filtering mechanism.\nc) Is not correct. This is an example of interoperability testing because it focuses on the interaction between two systems.\nd) Is not correct. This is an example of usability testing, as it verifies the ease of learning and aesthetics of the interface rather than functional correctness."
 },
 {
  "id": "ta-a-35",
  "lo": "TA-4.2.1",
  "k": "K2",
  "pts": 1,
  "q": "An organization is developing a new in-house application designed to support all staff. The product owner engaged external user experience consultants to perform usability test sessions. Which of the following is the BEST contribution the organization’s test analyst can make?",
  "opts": [
   "Selecting the participants from the user group with the most experience with the business process",
   "Participating in the usability test sessions to evaluate the efficiency of working with the application",
   "Helping the participants during the test sessions to enter the right data and find the right buttons",
   "Describing the most likely patterns of use of the application by various personas within the organization"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Selecting the most experienced users does not take into account the characteristics of the target user groups that should be involved.\nb) Is not correct. The participants at usability test sessions must be users in the organization rather than test analysts.\nc) Is not correct. The participants should not be corrected or guided in using the application but observed. Helping them will not provide a correct evaluation of the effectiveness and efficiency of the system’s use in real life.\nd) Is correct. Test analysts can use their knowledge of operational profiles, i.e., patterns of use, and personas to create scenarios that reflect real-life uses of the system."
 },
 {
  "id": "ta-a-36",
  "lo": "TA-4.3.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following activities can a test analyst use to best contribute to the adaptability testing of a cloud-based web application?",
  "opts": [
   "Evaluating the extent to which users with disabilities can adapt to the application’s usage scenarios",
   "Designing tests covering the data exchange between the web client and the cloud server components",
   "Analyzing operational profiles and describing the expected number of concurrent users of the application",
   "Designing tests that evaluate whether the server components can be transferred to various cloud service platforms"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. This activity supports accessibility testing rather than adaptability testing. Adaptability is about adapting the system to its environments, not about users adapting to the system.\nb) Is not correct. This supports interoperability testing rather than adaptability testing.\nc) Is not correct. This supports load testing and scalability testing rather than adaptability testing.\nd) Is correct. Adaptability testing includes adaptation to various cloud service platforms. As stated in Section 4.3.1, the test analyst supports adaptability testing by identifying the intended target environments and designing tests that cover combinations of these environments."
 },
 {
  "id": "ta-a-37",
  "lo": "TA-4.4.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is the best example of a test analyst’s contribution to interoperability testing of an online store?",
  "opts": [
   "To verify that the user can access and use the online store seamlessly on various devices and web browsers",
   "To verify that the online store can integrate with third-party payment gateways and exchange payment data correctly",
   "To validate that users with diverse cultural backgrounds can use the online store effectively and efficiently",
   "To verify that the discount system strictly follows the specified rules and returns accurate results"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. This is an example of adaptability testing. See Section 4.3.1 in the Syllabus and the Glossary definition of adaptability testing.\nb) Is correct. Interoperability is the degree to which two or more components or systems can exchange information and use the information that has been exchanged.\nc) Is not correct. This is an example of usability testing. See Section 4.2.1 in the Syllabus.\nd) Is not correct. This is an example of functional correctness testing with a focus on accuracy. See Section 4.1.1 in the Syllabus."
 },
 {
  "id": "ta-a-38",
  "lo": "TA-5.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following activities is LEAST effective in defect prevention?",
  "opts": [
   "Dynamic testing",
   "Risk analysis",
   "Reviewing an architectural design",
   "Root cause analysis"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Dynamic testing is the least effective approach for defect prevention because it is primarily used to detect defects that already exist in the test object rather than prevent them from occurring.\nb) Is not correct. Risk analysis is effective in defect prevention as it helps testers identify potential issues early and select appropriate approaches to mitigate risks throughout the software development lifecycle.\nc) Is not correct. Reviewing an architecture design is an effective defect-prevention activity. It allows testers to identify and address potential issues early in the development process, preventing defects from propagating to later phases of the software development lifecycle.\nd) Is not correct. Root cause analysis is an effective defect prevention technique. It identifies the underlying causes of defects, allowing teams to address these causes and prevent similar defects from occurring in the future."
 },
 {
  "id": "ta-a-39",
  "lo": "TA-5.2.1",
  "k": "K3",
  "pts": 2,
  "q": "For a system that allocates discounts on purchases, the following two business rules apply:\n• Customers with a loyalty card or whose last purchase was at least $1,000 will receive a 10% discount. Otherwise, they will receive a 5% discount if they subscribe to the newsletter.\n• If a customer has not signed up for the newsletter, they will receive no discount.\n\nThe requirements are modeled using the following decision table:\n\n|Conditions|Rule 1|Rule 2|Rule 3|Rule 4\n|Has a loyalty card?|YES|-|NO|-\n|Last purchase >= $1000?|-|YES|NO|-\n|Subscribed to the newsletter?|-|-|YES|NO\n|Action||||\n|Discount|10%|10%|5%|0%\n\nWhat problem (if any) with the requirements can you discover by analyzing this decision table?",
  "opts": [
   "Inconsistency – there is at least one feasible combination of conditions for which the specification describes two contradicting actions",
   "Incompleteness – there is at least one feasible combination of conditions for which the specification predicts no behavior at all",
   "Overlapping rules – there are at least two action-equivalent columns that match the same combination of conditions",
   "There is no problem – the decision table models the requirements correctly, and there are no anomalies in the requirements"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The combination (YES, YES, NO) of the three conditions (i.e., has a loyalty card, last purchase >= $1000, and not subscribed to the newsletter) fits Rule 1 and Rule 4, but these rules have different discounts. This is a contradiction.\nb) Is not correct. The rules of the decision table cover each combination of conditions.\nc) Is not correct. There is no redundancy. Rule 1 and Rule 2 have the same discount, but these two rules model one business rule.\nd) Is not correct. There is a contradiction – see the correct answer."
 },
 {
  "id": "ta-a-40",
  "lo": "TA-5.2.1",
  "k": "K3",
  "pts": 2,
  "q": "You are reviewing the requirements specification of a beverage vending machine. You are focusing on the coin controller that collects, validates, and counts the inserted coins. You notice the following requirements related to the behavior of the coin controller:\n• Req201: For each ordering transaction, the coin controller distinguishes the situations among modes empty, partially inserted, and sufficient to identify whether the user has paid enough to start the beverage delivery\n• Req215: If the user has paid enough, the controller shall immediately return any further inserted coins.\n• Req235: The coin controller shall validate the inserted coins and immediately return invalid coins with an appropriate error message.\n• Req236: The coin controller changes its mode to sufficient as soon as the user inserts enough coins.\n• Req237: The user shall be able to cancel the transaction before beverage delivery and get the inserted coins returned. The coin controller will be empty after cancel is selected.\n• Req243: The coin controller shall display an appropriate message when the user has inserted enough coins for payment and sum up any further coins inserted.\n• Req253: When the user inserts a coin with which the required amount is not reached, the coin controller shall remain in the partially inserted mode and add the value of the inserted coin to the intermediate value paid.\n• Req267: If the coin controller is in sufficient mode and the user triggers the delivery, it shall deliver the beverage to the user.\n\nYou decided to model the behavior of the coin controller with a state machine diagram. Which of the following anomalies will be MOST LIKELY detected by the modeling?",
  "opts": [
   "It is not clear which event will trigger the coin controller to switch from the partially inserted mode to the sufficient mode",
   "The specification is ambiguous when the coin controller is in the partially inserted mode. The same event triggers returning the coins and delivering the beverage",
   "The specification is incomplete because there is no event defined for returning an invalid coin",
   "The specification is ambiguous in the sufficient mode. The same event is supposed to trigger two competing outcomes, i.e., summing up the coins and immediately returning the coins"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Requirement 236 specifies the event (i.e., the user inserts enough coins). Although the expression ’enough coins’ is ambiguous, this ambiguity is not noticeable in a state transition model.\nb) Is not correct. See requirement 267 for delivering the beverage and requirement 237 for returning the coins. These requirements will result in different events.\nc) Is not correct. See requirement 235. Returning an invalid coin is not an event in itself but an expected result that can be used in testing.\nd) Is correct. See requirement 215 and requirement 243. Both requirements describe the same event (i.e., insertion of a coin) for the same precondition or point in the lifecycle (i.e., being in sufficient mode). This combination reflects an ambiguity that would lead to nondeterministic behavior. When modeling such a behavior by means of a state machine, this anomaly can be easily detected."
 },
 {
  "id": "ta-a-41",
  "lo": "TA-5.2.2",
  "k": "K3",
  "pts": 2,
  "q": "A company has developed an online shopping website. This year, to better serve new customers, the company decided to develop a new feature to guide new customers using the website. The requirements engineering team developed the following requirements for this new feature:\n\nUse case: Familiarize the customer with the online shopping website and purchasing\n\n|Customer|System\n|1. The user visits the website.|2. The system shows a promotion banner prompting customers to access the new customer guide.\n|3. The user clicks on the prompt.|4. The system opens the guide.\n|5. The user navigates through the guide’s introductory section, learning about the website’s features and layout.|\n|6. The user follows the guide’s instructions to make a successful purchase.|7. The system shows the successful completion of the purchase.\n|8. The user closes the prompt.|9. The system closes the guide.\n\nYou are the test analyst for this product, and you review the above use case using a scenario-based reviewing technique.\n\nWhich of the following defects submitted during your review is a false-positive result?",
  "opts": [
   "The system should offer experienced users an option to dismiss the guide permanently",
   "In step 4: Once the user has responded to the promotion, the system should hide the promotion banner",
   "The system should provide an option for the user to reopen the guide whenever they are interested",
   "After step 5, the system should automatically close the guide, assuming that it is no longer needed"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Experienced users already know about the website’s features and layout. Therefore, repeatedly seeing the guide can be annoying and intrusive.\nb) Is not correct. By automatically hiding the promotion banner after the user has responded, the system avoids being intrusive and allows the user to focus on the guide.\nc) Is not correct. Providing an option to re-access the guide allows users flexibility and ensures that the information is always available if they need it.\nd) Is correct. Closing the guide without the users’ consent takes away their control and can be seen as intrusive or disrespectful of their learning preferences. Even if users don’t need the guide immediately after step 5, they may find it helpful in the future as they explore the website and its features."
 },
 {
  "id": "ta-a-42",
  "lo": "TA-5.2.2",
  "k": "K3",
  "pts": 2,
  "q": "Match the review technique descriptions (1-4) with the correct technique names (A-D).\n\nDescriptions:\n\n1. Reviewers simulate processes using use cases or activity diagrams and may explore beyond documented scenarios.\n2. Reviewers use fictional personas (e.g., administrators or end users) to focus on specific user roles.\n3. Unstructured reviewing with no guidance, risking duplicate defect reports.\n4. Uses predefined checklists to guide reviewers but encourages exploration beyond listed items.\n\nTechniques:\n\nA. Ad hoc reviewing\nB. Checklist-based reviewing\nC. Scenario-based reviewing\nD. Role-based reviewing",
  "opts": [
   "1-C, 2-D, 3-B, 4-A",
   "1-D, 2-C, 3-A, 4-B",
   "1-C, 2-D, 3-A, 4-B",
   "1-A, 2-B, 3-C, 4-D"
  ],
  "ans": [
   2
  ],
  "official": "1-C: Scenario-based reviewing involves \"dry runs\" of processes (e.g., use cases).\n2-D: Role-based reviewing uses personas to represent user roles (e.g., administrators).\n3-A: Ad hoc reviewing is unstructured and risks duplicate reports.\n4-B: Checklist-based reviewing uses predefined prompts but allows reviewers to explore beyond the checklist.\nSo answer c is correct.\nFor the other answers:\na: Incorrectly pairs 3-B (Ad hoc ≠ Checklist).\nb: Swaps Scenario (C) and Role-based (D) for 1 and 2.\nd: Entirely mismatched (e.g., 1-A mislabels Scenario as Ad hoc)."
 },
 {
  "id": "ta-a-43",
  "lo": "TA-5.3.1",
  "k": "K4",
  "pts": 3,
  "q": "You work as a test analyst in a project that follows an incremental development model. Each increment consists of four sequential phases: requirements, design, implementation, and testing. Each phase ends with an appropriate test activity, and each increment ends with a release to the customer. After the last increment, the client did not raise any defects during the operation. You collect data on the number of defects introduced and detected in different phases of the last increment. The results are presented in the table below.\n\n[[img:ta-a-q43.png|Defects by phase of introduction and phase of detection (requirements, design, implementation, testing, operation). Introduced in requirements: 10, 10, 40, 20, 0; total 80. Introduced in design: 10 in design, 90 in implementation, 30 in testing, 0 in operation; total 130. Introduced in implementation: 10 in implementation, 90 in testing, 0 in operation; total 100. Introduced in testing: 0. Total detected: 10, 20, 140, 140, 0.]]\n\nFor example, the requirements phase introduced 80 defects, and implementation detected 40 of them; static analysis and component testing detected 140 defects in total.\n\nYour management wants to improve defect detection, but due to limited resources, they asked you to select only one phase for which you should carry out the improvement actions. You base your choice on calculating defect detection percentage as the test effectiveness measure for each phase.\n\nWhich phase and test activity should you select for the improvement actions?",
  "opts": [
   "Requirements – modeling and review",
   "Design – modeling and review",
   "Implementation – static analysis and component testing",
   "Testing – system testing and acceptance testing"
  ],
  "ans": [
   1
  ],
  "official": "Defect detection percentage (DDP) for a given phase is measured as D / (D + E), where D is the number of defects detected in this phase, and E is the number of defects that escaped from this phase (and were detected later). The calculation below shows the DDP for the given four phases:\nDDP (Requirements – modeling and review) = 10 / (10 + 10 + 40 + 20) = 12.5%\nDDP (Design – modeling and review) = (10 + 10) / (10 + 10 + 40 + 90 + 20 + 30) = 10%\nDDP (Implementation - static analysis and component testing) = (40 + 90 + 10) / (40 + 90 + 10 + 20 + 30 + 90) = 50%\nDDP (Testing – system testing and acceptance testing) = (20 + 30 + 90 + 0) / (20 + 30 + 90 + 0) = 100%\nThe lowest DDP occurs in the design phase. It detects only 10% of the defects that could be detected in this phase. Therefore, the correct answer is b."
 },
 {
  "id": "ta-a-44",
  "lo": "TA-5.3.1",
  "k": "K4",
  "pts": 3,
  "q": "A home security system architecture comprises four components: a control panel, a user interface, a cloud-based backend system, and an event processing engine.\n\nIn similar projects within your organization, a strong correlation was observed between the size of the components and the number of defects found in component testing. On average, one defect was found per 50 lines of code. You use this model to predict the number of defects in each component.\n\nThe test results for the individual system components, containing the actual number of defects, are as follows:\n\n|Component|Lines of code|Defects found\n|Control panel|600|14\n|User interface|2000|45\n|Backend system|400|17\n|Event processing engine|500|8\n\nYou use defect cluster analysis to identify defect-prone areas. Which component, when tested more rigorously, will probably reveal more defects?",
  "opts": [
   "Control panel",
   "User interface",
   "Backend system",
   "Event processing engine"
  ],
  "ans": [
   2
  ],
  "official": "According to the model, the predicted number of defects is lines of code (LOC) / 50. The table below shows the predicted versus actual number of defects for each component:\n|Component|Lines of code|Predicted no. of defects|Actual no. of defects\n|control panel|600|12|14\n|user interface|2000|40|45\n|backend system|400|8|17\n|event processing engine|500|10|8\nThe actual number of defects is similar to the predicted values for the control panel, user interface, and event processing engine. However, for the backend system, the actual number of defects is more than twice as high as the predicted value. The defect clustering principle suggests this is a defect-prone component, which probably contains more defects. Therefore, focus on this component. Hence, c) is correct."
 },
 {
  "id": "ta-a-45",
  "lo": "TA-5.3.2",
  "k": "K2",
  "pts": 1,
  "q": "How does defect classification support root cause analysis (RCA)?",
  "opts": [
   "It allows RCA to be carried out early, before static testing and dynamic testing, because RCA may be based on abstract categories of defects rather than on specific individual defects",
   "It allows RCA to be combined with test techniques because defect classification uses the same software development lifecycle models as test techniques",
   "It makes RCA more efficient because the analysis focuses not on individual defects but on groups of defects with similar characteristics",
   "It makes RCA more effective because defect classification allows for a deeper analysis of defects and the discovery of more root causes"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. RCA can only be applied if specific defects or failures are present and need to be analyzed. Therefore, some testing must be done prior to RCA.\nb) Is not correct. RCA has nothing in common with test techniques.\nc) Is correct. Usually, the number of defects to be analyzed is very large. Therefore, it is inefficient and time-consuming to plan preventive action for each one. One way to approach this problem is to classify defects into patterns and then do the RCA on those patterns.\nd) Is not correct. Defect classification takes the problem to a higher, more general level. Therefore, it is unlikely that such an approach would allow a test analyst to perform a more detailed analysis and discover more root causes."
 }
];

/* Additional sample questions from the appendix of the same document */
export const EXTRA_A = [
 {
  "id": "ta-x-02",
  "lo": "TA-1.2.4",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following is typically the responsibility of the test analyst during the execution of an automated regression test suite?",
  "opts": [
   "Manually rerun the test cases that have failed during automated test execution",
   "Fix the automated test scripts that caused anomalies in the test execution",
   "Report a defect for each anomaly that occurs during test execution",
   "Compare actual results with expected results to determine the test result"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. A test analyst should manually rerun failed automated tests to verify whether the failure is due to a genuine defect or a problem with the test automation.\nb) Is not correct. Fixing automated test scripts is typically the responsibility of a test automation engineer or a technical test analysts, not a test analyst.\nc) Is not correct. A test analyst should first analyze anomalies to determine if they are caused by actual defects before reporting them. Not all failures in automated tests are due to defects in the system under test.\nd) Is not correct. While comparing test results is a task of a test analyst, in automated regression testing, this is primarily done by the automated test scripts. The test analyst’s role is to investigate failures, not to perform the initial comparison."
 },
 {
  "id": "ta-x-03",
  "lo": "TA-1.3.1",
  "k": "K2",
  "pts": 1,
  "q": "Consider the following test case:\n\nTest case: TC 02.001 - correct calculation of order price with discount\nPreconditions: the user is logged in\nInputs: the shopping cart contains products for the amount entitled to the discount\nActions: the user proceeds to payment\nExpected results: the total price displayed is reduced by the discount amount entitled\n\nHow can this test case be classified in terms of level of abstraction?",
  "opts": [
   "This is a high-level test case because it covers a business requirement rather than a technical specification.",
   "This is a high-level test case because it does not contain specific test data.",
   "This is a low-level test case because the action is an individual step of a business process.",
   "This is a low-level test case because it can be the basis for creating test scripts that implement this test case with various inputs."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Although it is a high-level test case, the explanation Is not correct. The type of test condition covered does not play a role in this classification.\nb) Is correct. A high-level test case does not contain specific test data. Specific data is specified when designing low-level test cases based on a high-level test case.\nc) Is not correct. This is not a low-level test case – see the correct answer.\nd) Is not correct. This is not a low-level test case – see the correct answer."
 },
 {
  "id": "ta-x-04",
  "lo": "TA-1.3.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following describes a valid test case quality criterion and has valid justification?",
  "opts": [
   "Test cases covering important features in the product backlog but not yet included in the current version of the test object should be defined to support future maintenance.",
   "The test cases should contain the concrete values of the test data required for preconditions, inputs, and outputs to enable test execution.",
   "If the test basis uses a glossary of functional terms, the test cases should also use that terminology to make them consistent and understandable.",
   "Test cases based on end-to-end scenarios should be limited to a few steps of the scenarios to ease their combination into test procedures and an analysis of the cause of failures."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This violates the necessity criterion because features not yet implemented should not be tested.\nb) Is not correct. Although the completeness criterion requires a description or reference to test data, explicit test data in the test case would impact the maintainability of the test case. Not all test cases must be low-level.\nc) Is correct. This is an aspect of consistency in terms of the language used.\nd) Is not correct. Although short test cases have advantages over long ones, their granularity should always correspond to the test basis and test conditions. End-to-end scenarios should not be split up."
 },
 {
  "id": "ta-x-07",
  "lo": "TA-3.1.1",
  "k": "K3",
  "pts": 2,
  "q": "The specification of a safety-critical component states about the integer values of an input parameter the following:\n• Values less than 10 shall be rejected;\n• Values between 10 and 21 shall be accepted;\n• Values greater than or equal to 22 shall be rejected.\n\nWhich of the following input data sets provides 100% reliable domain coverage while using a MINIMAL number of values?",
  "opts": [
   "9, 10, 21, 22",
   "0, 9, 10, 21, 22, 50",
   "9, 10, 11, 20, 21, 22",
   "8, 9, 10, 11, 20, 21, 22, 23"
  ],
  "ans": [
   1
  ],
  "official": "The specification defines one variable with three adjacent equivalence partitions. These are:\n• EP1 with one open border x < 10;\n• EP2 with two closed borders x ≥ 10 and x ≤ 21;\n• EP3 with one open border x > 21.\na) Is not correct. It misses an IN point for EP1, OUT points for EP2 at both borders, and an IN point for EP3. Note that this set provides 100% 2-value BVA coverage.\nb) Is correct. For EP1’s open border at 10: 0 is an IN point, 9 an ON point, 10 an OFF point, and 21 an OUT point. For EP2’s closed border at 10: 0 is an OUT point, 9 is an OFF point, 10 is an ON point, and 21 is an IN point. For EP2’s closed border at 21: 10 is an IN point, 21 is an ON point, 22 is an OFF point, and 50 is an OUT point. For EP3’s open border at 21: 10 is an OUT point, 21 is an OFF point, 22 is an ON point, and 50 is an IN point.\nc) Is not correct. It misses an IN point for EP1, OUT points for EP2 at both borders, and an IN point for EP3.\nd) Is not correct. The set is not minimal because the values 11 and 20 can be removed and the remaining set still provides reliable coverage, similar to option B. Note that this is a minimal set for 100% 3-value BVA coverage."
 },
 {
  "id": "ta-x-08",
  "lo": "TA-3.1.1",
  "k": "K3",
  "pts": 2,
  "q": "An airline has specific restrictions regarding checked baggage:\n• The total dimensions (length + width + height) D of a piece of baggage must be at least 80 cm and cannot exceed 158 cm.\n• The weight W must not exceed 23 kg.\n• Measurements in centimeters and kilograms are always rounded up to the nearest whole number.\n\nWhat is the MINIMUM set of pairs (D,W) of dimension and weight to achieve 100% simplified domain coverage?",
  "opts": [
   "(80,10), (79,10), (125,23), (125,24), (158,20), (159,20)",
   "(80,23), (79,24), (158,23), (159,24)",
   "(80,23), (79,23), (80,24), (158,23), (158,24), (159,23)",
   "(80,23), (79,23), (80,24), (158,20), (159,20)"
  ],
  "ans": [
   3
  ],
  "official": "The equivalence partition EP1 of correct baggage dimensions and weights has three borders: D ≥ 80, D ≤ 158, and W ≤ 23. The simplified domain coverage requires for each border a pair of an ON and an OFF point that are as close as possible to each other.\na) Is not correct. This data set achieves a simplified domain coverage of 100% but is not minimal. It contains three pairs of ON / OFF points for the three borders. However, 100% coverage can be reached with five points too by using a common ON point for two borders (see option d below).\nb) Is not correct. This data set does not achieve 100% simplified domain coverage. It contains two ON points at the two corners (80,23) and (158,23) of EP1, but it does not contain the required OFF points at a minimum distance from them for simplified domain coverage. The two points outside EP1 are close but not as close as possible to the ON points at the corners. For example, the OFF point (79,23) which is not in the data set would be closer to (80,23) than (79,24).\nc) Is not correct. This data set achieves a simplified domain coverage of 100% but is not minimal. The first two are a pair of closest ON / OFF points for the border D ≥ 80. The first and the third constitute a pair of closest ON/OFF points for the border D ≤ 158. Finally, the fourth and the sixth constitute a pair of closest ON/OFF points for the border W ≤ 23. So, the fifth point, (158.24), is superfluous and the set is not minimal.\nd) Is correct. This data set achieves a simplified domain coverage of 100% and has the minimal number of five elements. The ON / OFF points for the three borders are: (80,23), (79,23); (80,23), (80,24); and (158,20), (159,20)."
 }
];
