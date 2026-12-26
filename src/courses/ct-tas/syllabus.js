export const SYLLABUS_SECTIONS = [
 {
  "ch": 1,
  "chTitle": "Introduction and Objectives for Test Automation Strategy",
  "time": "45 min",
  "keywords": "test automation architecture, test automation framework, test automation strategy",
  "domainKeywords": "",
  "sections": [
   {
    "id": "1.1",
    "title": "Success Factors of a Test Automation Project",
    "los": [
     "TAS-1.1.1 (K2) Explain the objectives and relevance of test automation",
     "TAS-1.1.2 (K2) Identify technical success factors of a test automation project",
     "TAS-1.1.3 (K2) Summarize appropriate investment criteria in selecting candidate projects for test automation"
    ],
    "loAnswers": [
     {
      "id": "TAS-1.1.1",
      "q": "Explain the objectives and relevance of test automation",
      "a": "**Before you start, define:** purpose, risks, scope, stakeholders, tools, architecture and environments.\n\n**Typical objectives:** better efficiency, wider and deeper coverage, better quality, lower cost and time to market, shorter and more frequent test runs, and tests that people cannot do by hand.\n\n**Why now?** Agile and cloud applications deliver often, so teams need early and quick feedback."
     },
     {
      "id": "TAS-1.1.2",
      "q": "Identify technical success factors of a test automation project",
      "a": "**Main success factors:**\n• **Testability** of the system under test (SUT): automation can reach its interfaces.\n• A **test automation strategy** that is achievable and kept up to date.\n• A clear **test automation architecture (TAA)**.\n• A **test automation framework (TAF)** that is documented, easy to use and easy to maintain, with reporting, easy troubleshooting and retired old tests.\n\nYou rarely have all factors. Check the chance of success first. A **pilot project** helps."
     },
     {
      "id": "TAS-1.1.3",
      "q": "Summarize appropriate investment criteria in selecting candidate projects for test automation",
      "a": "**Check four things before you invest:**\n• **Cost of introduction:** people, hardware, training.\n• **Current phase:** the earlier in the lifecycle, the better.\n• **Expected duration:** a short project may end before automation pays off.\n• **Maintenance cost:** the solution needs care all the time.\n\nA test architect or test manager with automation knowledge usually makes the decision."
     }
    ],
    "subsections": [
     {
      "id": "1.1.1",
      "title": "Define Goals & Objectives for a Test Automation Strategy",
      "content": "When defining the strategy of a test automation project, the following need to be addressed:\n• Defining the intended purpose\n• Identifying risks\n• Defining the scope\n• Identifying the stakeholders involved\n• Selecting the tools for automation\n• Designing the test automation architecture (TAA)\n• Identifying environments\n\nObjectives of test automation may include:\n• Improved test efficiency\n• Broader and deeper coverage provided\n• Improved overall quality of the SUT\n• Reduced total cost and time to market\n• Performed tests that manual testers cannot do\n• Reduced test execution time\n• Increased test frequency\n\nSince Agile software development provides faster deployment cycles, and cloud applications are more widespread, development requires earlier and quicker feedback about the quality of the SUT. As a result of this shift, test automation has more focus and relevance in modern projects, given its nature and test objectives."
     },
     {
      "id": "1.1.2",
      "title": "Identify Technical Success Factors of a Test Automation Project",
      "content": "The following success factors apply to test automation projects that focus on factors that impact the long-term success of a project. The use of a pilot project helps determine the tools and viability of selected technologies.\n\nSuccess factors for test automation include the following:\n• SUT testability\n\t• Enables test automation to access SUT interfaces\n• Defined test automation strategy\n\t• The strategy needs to be applicable and customizable; its goals need to be achievable within time and cost constraints, and it needs to be kept up-to-date\n• TAA\n\t• Clarity of what and how to implement\n\t• For additional information, see the CTAL-TAE Syllabus, section 3.1.1\n• Test automation framework (TAF)\n\t• TAF that is easy to use, well documented and maintainable, supports a consistent approach to automating tests. For additional information, see the CTAL-TAE Syllabus, section 3.1.3.\n\t• Defined and implemented test reporting\n\t• Easy troubleshooting\n\t• Appropriate test environment\n\t• Documented automated test cases\n\t• Traceable automated tests to test case definitions and requirements\n\t• Easy maintenance\n\t• Up-to-date automated tests\n\t• A clear deployment plan\n\t• A clear test execution plan\n\t• Tests retired as needed\n\t• Effective exception handling\n\nBefore starting the test automation project, it is important to analyze the chance of success for the project by considering the factors in place and the factors missing, keeping risks of the chosen test approach in mind as well as the project context. Not all factors are required, and in practice, rarely are all factors met."
     },
     {
      "id": "1.1.3",
      "title": "Summarize Appropriate Investment Criteria in Selecting Candidate Projects for Test Automation",
      "content": "Setting up test automation on a project means investment and, in most cases, significant cost. This should be taken into consideration, together with the nature of the project, and whether test automation should be used on the project.\n\nConsider the following investment criteria before introducing test automation:\n• Cost of introduction: Besides the work needed to set up test automation, additional costs will be required for the project as there may be a need to hire new test automation engineers (TAEs), buy new hardware, or set up training\n• Current phase in the project’s software development lifecycle (SDLC): It is better to start as early as possible so that test automation can bring more value sooner\n• Expected/planned duration of the project/software development: For a shorter project, there may not be enough resources to start, or time left for test automation to bring value\n• Maintenance cost: In the case of starting from scratch, setting up a test automation solution (TAS) will take time along with the need to be maintained\n\nIf the investment of introducing test automation on a project is acceptable, preparation for test automation can begin. This includes selecting the right test approach and test automation tools. The primary responsibility for this process is a strategic role of a test architect or test manager, who has the necessary test automation knowledge to make relevant decisions."
     }
    ]
   }
  ]
 },
 {
  "ch": 2,
  "chTitle": "Test Automation Resources",
  "time": "60 min",
  "keywords": "test automation engineer, test automation solution",
  "domainKeywords": "",
  "sections": [
   {
    "id": "2.1",
    "title": "Costs and Risks of Implementing a Test Automation Solution",
    "los": [
     "TAS-2.1.1 (K2) Compare alternative technical solutions with regard to cost of ownership",
     "TAS-2.1.2 (K2) Explain licensing model considerations for test automation tools",
     "TAS-2.1.3 (K2) Provide examples of factors to be considered when defining a test automation strategy"
    ],
    "loAnswers": [
     {
      "id": "TAS-2.1.1",
      "q": "Compare alternative technical solutions with regard to cost of ownership",
      "a": "**In-house:** you own costs, risks and knowledge. You need the right test automation engineers (TAEs).\n\n**Vendor solution:** ownership is shared. Easy to adopt if the tool already fits. Fixes and new features depend on the vendor.\n\n**Outsourcing:** the other company brings people, tools and hardware. Good for short timelines. Put **measurable expectations and metrics** in the contract."
     },
     {
      "id": "TAS-2.1.2",
      "q": "Explain licensing model considerations for test automation tools",
      "a": "• **Open-source:** no license fee, community support, tools can be changed.\n• **Per user or machine:** good when you know the number of TAEs for a long time. More licenses often mean a better price.\n• **Floating:** shared by several people at different times. Count **concurrent use**, not people.\n• **Runtime:** pay for the time you run tests, typical for cloud and device farms."
     },
     {
      "id": "TAS-2.1.3",
      "q": "Provide examples of factors to be considered when defining a test automation strategy",
      "a": "**Factors:** time, number and skills of TAEs, hardware, licenses, adaptability, maintenance, platforms, CI/CD support, test management integration and reporting.\n\n**The timeline is the first and most important cost factor.** With a short deadline, hire a few skilled TAEs. With a longer roadmap, grow step by step.\n\nInclude tools, hardware and training in the budget. Cloud resources save money only if you **switch off** machines you do not need."
     }
    ],
    "subsections": [
     {
      "id": "2.1.1",
      "title": "Compare Alternative Technical Solutions with Regard to Cost of Ownership",
      "content": "In terms of ownership, a common approach is a customized in-house solution based on open-source or commercial tools. Other alternative approaches include non-customizable commercial solutions or signing a contract with an outsource company to get the work done by the TAE.\n\nCreating all the TAS in-house ensures that all costs, resources, risks, and governance are within the organization (e.g., team members/developers, and hardware and software resources that are necessary for the actual solution). A key factor is that, by following this approach and allocating time to this activity, the TAS can be developed without a need for a contract with a vendor or outsource company, as every required TAE and their knowledge is available within the organization. However, to carry it out successfully, the organization needs to have the right TAEs, hired or trained, who can drive the development of the TAS.\n\nWorking with a vendor-based solution, ownership will be shared between the client and the vendor depending on the details of their contract. If there is already a test tool in the organization that has already been piloted and meets all the requirements, and there is no need for additional features in the test tool, this approach will be easier to adopt. The testers within the organization will be able to work productively once receiving the necessary training from the vendor, and usually there will be subject matter experts (SMEs) assigned as product owners inside the organization. The risk with this approach is that if any additional work needs to be done (e.g., fix tool defects, and additional feature requests) to the test tool, it will take time and require negotiations with the vendor to get it done on time and done in the right way, which can affect the work of the testers who are working with this test tool.\n\nIf the organization does not want to have the ownership of setting up a team, outsourcing is a recommended solution. In the case of working with outsource companies, the client does not have to hire or buy any actual hardware, software, or recruit employees with the required skill set. All the work and additional costs will be with the outsource company along with the ownership of the tools as well. Measurable expectations and metrics must be defined in the contract to make the progress transparent and visible. This approach is suggested in case the organization does not plan to invest efforts into hiring TAEs due to short project timelines, costs, or other considerations."
     },
     {
      "id": "2.1.2",
      "title": "Explain Licensing Model Considerations for Test Automation Tools",
      "content": "Licensing is an important aspect to consider when test automation is established. Each licensing model mentioned below has a different impact on usability and cost factors e.g., costs of test execution, and difficulty to set up the development environment.\n\nLicensing models include:\n• **Open-source:** In many cases, organizations are using open-source tools to achieve their test objectives in test automation. The main reason for this is that there are no license costs or any maintenance fees for the use of the test tools. Many users and organizations contribute towards the development of open-source tools which makes information gathering and receiving support easier. Most open-source licenses also allow people to modify the tools if necessary or even republish them without significant restrictions.\n• **License per user/machine:** Commercial tools often have licensing per user(s) or machine(s). In terms of costs, tools can be used efficiently when the organization knows the number of TAEs who will work on a given project for the long term. Often, the more licenses an organization orders, the better the pricing they receive.\n• **Floating license:** This is a license that can be shared between multiple people in the organization to be used at different times. It can be very useful when there are many TAEs who work on different machines. The number of licenses is calculated based on concurrent use, not total number of TAEs or specific machines on which they run their tests.\n• **Runtime license:** Many commercial tools have runtime licenses for executing test automation. This type of license occurs with cloud vendors that host test automation tools, multiple operating systems (OSs), and browser versions as a service. There are also cloud vendors that provide access to device farms that have a variety of mobile devices, platforms, versions, and cellular networks. Those that utilize these services are only charged for the time they use to execute tests, and therefore are charged on a runtime license basis."
     },
     {
      "id": "2.1.3",
      "title": "Provide Examples of Factors to be Considered When Defining a Test Automation Strategy",
      "content": "Many factors can influence decisions about test automation implementation and its strategy.\n\nThe most crucial factors are:\n• Time constraints\n• Needed level of expertise and number of TAEs to develop the TAS\n• Test hardware\n• Test tool licenses\n• Adaptability\n• Maintenance\n• Support for different platforms (e.g., Web, desktop and/or mobile)\n• Continuous integration/continuous delivery (CI/CD) support\n• Test management integration and test reporting\n\nThe first and most important cost factor is the timeline for the work that must be done and for the test automation itself.\n\nFrom a timing perspective, if the deadline is short, an approach often used is to hire only a few skilled TAEs to create the TAS. In terms of a longer roadmap and schedule, the organization can decide on the number of required TAEs with more context. When the SUT grows, improves, and becomes more complex, a decision can be made to hire more TAEs to implement and maintain the TAS and the tests.\n\nOther important cost factors are the tools and their licenses. The budget should contain the required test tools, hardware, and additional training for the TAEs. These factors have a strong connection to the integration to other tools and systems to do any additional non-testing functions like uploading test results to the test management system or triggering a build to the configuration management system. For these additional functions there are tools, either free or with fees, and libraries to use, but these must be considered during the creation of the test automation strategy and should be included in the budget.\n\nIt is always context dependent as to how many test environments and agents a development team has. The larger and more complex the SUT and release schedule is, the more resources the organization will require, which will increase the cost as well. A recent approach to limit resource costs use cloud providers and pay for on demand test hardware resources and runtime licenses which must be used carefully as it can backfire. Sometimes machines can be left running and become more expensive than on their own hardware. This approach can reduce the high costs of maintenance and operation for the TAE team."
     }
    ]
   },
   {
    "id": "2.2",
    "title": "Roles and Responsibilities within Test Automation",
    "los": [
     "TAS-2.2.1 (K2) Summarize the roles and skills necessary for a successful test automation solution"
    ],
    "loAnswers": [
     {
      "id": "TAS-2.2.1",
      "q": "Summarize the roles and skills necessary for a successful test automation solution",
      "a": "• **TAE:** strong programming, architecture and lifecycle knowledge. Also works well with test analysts and other stakeholders.\n• **Subject matter expert (SME):** at least one person who knows the business and the test objectives and drives the concept and roadmap.\n• **Soft skills:** train, motivate and build the team.\n\n100% automation is **not achievable**, so TAEs prioritize by business impact and risk."
     }
    ],
    "subsections": [
     {
      "id": "2.2.1",
      "title": "Summarize the Roles and Skills Necessary for a Successful Test Automation Solution",
      "content": "For a successful TAS, organizations require skilled TAEs who should have strong programming and technical architecture knowledge.\n\nDepending on the size and maturity of the project, there should also be at least one strong SME (e.g., a test lead, architect, and business analyst) who understands the actual business domain and the test objectives. The role of this person is to help drive and create the concept, based on test objectives, and a roadmap for the actual TAS. Team management and soft skills will be needed to train, motivate, and build the team for the actual work. [CTEL-TM-MTT]\n\nA TAE should have strong technical skills and knowledge about different SDLCs, and about the architecture of the SUT and its development environment. Apart from the technical aspects, a TAE should have the ability to cooperate with test analysts and other stakeholders about the objectives of test automation. Since exhaustive testing is not achievable, the same applies for test automation: 100% test automation coverage is not achievable. As time and effort are limited, the TAEs need to be able to prioritize the most impactful test conditions to cover from a business and investment perspective by contributing to risk assessments."
     }
    ]
   }
  ]
 },
 {
  "ch": 3,
  "chTitle": "Preparing for Test Automation",
  "time": "225 min",
  "keywords": "API testing, component testing, contract testing, shift left, shift right, system under test, test automation approach, test condition, test double, test level, test pyramid",
  "domainKeywords": "",
  "sections": [
   {
    "id": "3.1",
    "title": "Integration Across Test Levels",
    "los": [
     "TAS-3.1.1 (K2) Differentiate between test automation distributions",
     "TAS-3.1.2 (K2) Select a test automation approach based on the system under test architecture",
     "TAS-3.1.3 (K3) Demonstrate ways to optimize test automation distribution to achieve shift left and shift right approaches"
    ],
    "loAnswers": [
     {
      "id": "TAS-3.1.1",
      "q": "Differentiate between test automation distributions",
      "a": "**Four shapes:**\n• **Pyramid:** many low-level tests, few UI tests. Usually the target.\n• **Ice cream cone:** the pyramid upside down. Many UI tests, few component tests, defects found late.\n• **Hourglass:** many tests at the top and bottom, **service level missing**, so integration defects slip through.\n• **Umbrella:** only UI tests. Slow and expensive.\n\nService level means component integration, contract and API testing. Draw the **current** and the **target** state."
     },
     {
      "id": "TAS-3.1.2",
      "q": "Select a test automation approach based on the system under test architecture",
      "a": "The right distribution depends on culture, maturity, lifecycle and **architecture**.\n\nChoose a **realistic target** and move in steps, for example from umbrella to hourglass first.\n• **Mainframe:** component and API tests are difficult. Batch jobs, databases and the GUI are more common.\n• **Microservices:** add API testing and contract testing, also for the parts of a legacy system that are already modernized."
     },
     {
      "id": "TAS-3.1.3",
      "q": "Demonstrate ways to optimize test automation distribution to achieve shift left and shift right approaches",
      "a": "**Shift left = test earlier.** Work **bottom-up**: more and better component tests, test doubles instead of real services, contract tests. A call graph shows how APIs depend on each other.\n\n**Shift right = test later, in pre-production or production.** Learn from real users, support canary releases and dark launches, and find production defects early.\n\nFirst compare current and target state, then plan a roadmap with a prioritized backlog."
     }
    ],
    "subsections": [
     {
      "id": "3.1.1",
      "title": "Differentiate Between Test Automation Distributions",
      "content": "Mike Cohn devised the original concept of a test automation pyramid describing three levels: unit (the ISTQB calls this component), service, and UI. Since then, many variations have appeared, and they all share the same basic principles of describing the role of test levels and distribution of test cases across those levels (see the ISTQB CTFL Syllabus, section 5.1.6 Test Pyramid).\n\nThe focus in Mike Cohn’s original test automation pyramid is on what test types are carried out by the TAS. The service level can be broken down into three test types: component integration testing, contract testing and API testing.\n\nUnit testing, (the ISTQB calls this component testing) is for validating individual components, focusing on the code quality. Component integration testing allows for validation of the user interface (UI) and API by leveraging test doubles, such as mocks and stubs. Contract testing enables validation of the contracts between services. API testing focuses on the functional validation of given services with real data through real service connections. UI testing is end-to-end testing of a system, interacting with its GUI.\n\nIt is helpful to draw the current state of testing as a baseline and the target state. This provides a clear understanding of what is missing or what is an acceptable level of testing. This will indicate the amount of testing carried out on each test level and whether it is manual or automated testing. The target state also depends on the timeline, and what is achievable within that time frame. If feasible to achieve, then the pyramid shape should be the target shape.\n\nExamples of test distributions:\n• **Pyramid:** This is a balanced distribution of testing with less testing carried out on the higher test levels and more on the lower test levels with stable and quicker tests. If the available resources and time frame allows it, then this is often the target state pyramid.\n• **Ice cream cone:** This is the inverted version of the pyramid. There is a balanced amount of service testing, but testing is heavily dependent on finding the majority of defects in the UI test level, which is typically more costly to automate due to its complexity. Due to the lack of component testing, defects are found later in the SDLC.\n• **Hourglass:** Testing is heavy on the highest and lowest test levels, and service level testing is mostly missing, resulting in integration defects. If the business logic is provided by APIs (i.e., services), then many of the UI tests can easily be moved to lower test levels.\n• **Umbrella:** Testing is completely dependent on costly UI tests. This results in slow defect turnaround, costly maintenance of test cases and the TAS. If it is not technically possible to implement lower-level test cases, then moving away from the umbrella shape might not be achievable, and the focus should be on optimizing the UI test automation suite, reducing test execution time, and improving stability.\n\n[[img:tas-syl-1.png|Four test distributions: pyramid, ice cream cone, hourglass and umbrella]]\nFigure 1: Examples of Test Distributions"
     },
     {
      "id": "3.1.2",
      "title": "Select a Test Automation Approach Based on the System Under Test Architecture",
      "content": "There are many ways one can define the test levels in a test strategy. Which one to choose is heavily dependent on several factors such as the organization’s culture, overall maturity of software engineering, the SDLC followed and whether the SUT has a mainframe or microservices architecture.\n\nAlthough the pyramid shape is considered as the ideal test distribution, it is not always achievable, or takes a longer time to transition to that final state. It is good practice to have a realistic shape as the target state such as transforming from the umbrella shape to the hourglass one. Once that is achieved, a new target state can be determined.\n\nChoosing the appropriate test automation distribution for mainframe systems differs from modern software development and again depends on many factors as some of the levels might not be possible to automate at all. Access to mainframes is traditionally done through terminal emulation (i.e., green screens). Validation of the batch processes is possible but limited. Component testing is more difficult to carry out. As there are little to no microservices present, it is not always an option to validate data communication between interfaces with API testing. Testing through batch jobs, databases and a GUI is more prevalent.\n\nOrganizations that are modernizing their legacy solutions, slowly shifting towards a microservices architecture can introduce API testing and contract testing to the modernized parts of the system."
     },
     {
      "id": "3.1.3",
      "title": "Demonstrate Ways to Optimize Test Automation Distribution to Achieve Shift Left and Shift Right Approaches",
      "content": "Once the current state distribution is identified and the target state distribution is selected, then a roadmap of improvements can be planned. This determines what to test with automation (i.e., the scope of test automation) and how to test (i.e., the test automation strategy). A prioritized backlog of items to implement and the entry criteria for test automation need to be determined.\n\nIn case of an unbalanced test automation distribution, it is recommended to go with a bottom-up approach. If code coverage is low, then it is a sign of a lack of component test cases, and additional component test cases need to be written. As a second step, the quality of the component tests needs to be reviewed and, if necessary, improved. Suggesting best practices, following a test-driven development technique, and holding test technique workshops can improve the quality of the test automation.\n\nIntroducing component testing for UI and API tests, leveraging test doubles (e.g., mocks, stubs) helps achieve a shift left from expensive, slow, and unreliable tests. Removing the reliance on real services and data improves the consistency of test execution and provides early feedback that is easy to integrate into CI/CD pipelines.\n\nIn recent years, contract testing has been increasingly prominent. By validating the contract between a provider and a consumer, it is easier to find root causes of defects earlier. Teams will not be reliant on API tests, nor UI tests to detect defects from underlying services, and instead can decrease the number of such test cases. Building a call graph for APIs is a clever way to track which APIs are connected to each other, and which ones are the consumers or the producers of a selected API. This allows better identification of potential pain points of a system.\n\nWhile shift left is an approach that involves moving tests earlier in the SDLC, shift right moves tests later, when the SUT has been released, as a means to evaluate performance in a pre-production test environment or in production. By applying shift right, testers can monitor application and API performance while getting feedback from actual users. Although test automation is more prominent in a shift left approach, if it is combined with observability, then test automation can help in making decisions quicker on whether a full release can go ahead, or the release candidate needs to be rolled back.\n\nShift right testing aims to:\n• Understand user preferences\n• Support canary releases and dark launches to minimally disrupt user functionality\n• Identify defects in production early\n• Help expand the scope and use of test automation\n• Increase coverage"
     }
    ]
   },
   {
    "id": "3.2",
    "title": "Strategic Considerations in Different Software Development Lifecycle Models",
    "los": [
     "TAS-3.2.1 (K2) Explain how test automation projects conform with legacy software development lifecycle models",
     "TAS-3.2.2 (K2) Explain how test automation projects conform with Agile software development best practices that support test automation",
     "TAS-3.2.3 (K3) Prepare for test automation projects to conform with DevOps best practices that support test automation in continuous testing"
    ],
    "loAnswers": [
     {
      "id": "TAS-3.2.1",
      "q": "Explain how test automation projects conform with legacy software development lifecycle models",
      "a": "• **Waterfall:** testing comes after implementation. Automation starts late, runs rarely and gives late feedback, so the return on investment (ROI) is low.\n• **V-model:** test planning and design start early, but the automation is still **built late**. The ROI is better than in waterfall, but lower than in Agile."
     },
     {
      "id": "TAS-3.2.2",
      "q": "Explain how test automation projects conform with Agile software development best practices that support test automation",
      "a": "**Goal: in-sprint test automation.** The automation work is part of the **exit criteria of each user story**: test cases, automated tests, TAF updates and maybe the pipeline.\n\nEstimate the test effort together with the story, not in a separate ticket.\n\n**Less mature team?** First reach in-sprint testing, with automation one sprint behind. Then improve."
     },
     {
      "id": "TAS-3.2.3",
      "q": "Prepare for test automation projects to conform with DevOps best practices that support test automation in continuous testing",
      "a": "**DevOps** automates build, integration, test, deployment and production activities. The result is **continuous testing** with fast feedback.\n• Focus on **low-level** tests: component, component integration and contract.\n• Depend less on real data and services.\n• Run different suites after each step: local, pull request, merge, deploy.\n• Run large UI and API suites **separately**.\n• Use manual testing for exploration and user feedback."
     }
    ],
    "subsections": [
     {
      "id": "3.2.1",
      "title": "Explain How Test Automation Projects Conform with Legacy Software Development Lifecycle Models",
      "content": "In the waterfall model, the testing phase comes after the requirement analysis, system design and implementation phases. Due to that strict order, test automation activities start later. Longer cycles between testing means fewer opportunities to leverage test automation, and the feedback from test automation usually comes too late, resulting in a lower return on investment (ROI).\n\nIn the V-model, all the test planning along with documentation preparation happens in early phases. As an example, the architecture design phase produces the integration test design, which sets up testing earlier than in the waterfall. Unfortunately, the actual implementation of a TAS still comes later in the SDLC, and although the ROI of test automation is higher compared to the waterfall model, it still falls behind modern Agile software development practices."
     },
     {
      "id": "3.2.2",
      "title": "Explain How Test Automation Projects Conform with Agile Software Development Best Practices that Support Test Automation",
      "content": "One of the ideals of following Agile software development is to achieve in-sprint test automation. This means determining all the necessary test automation activities as part of the exit criteria for each of the user stories. It includes the test case definitions, implementation of automated test cases, updates to the TAF and in some cases integration to a CI/CD pipeline. Organizations that do not apply Agile practices correctly do not include an estimate of test effort and either administer them in a separate ticket or do not monitor them at all. By achieving in-sprint test automation, Agile teams ensure that they are ready to deploy the agreed scope within or by the end of each sprint. If a team is not mature from an Agile perspectives, then the first goal should be achieving in-sprint testing, while automation would lag behind by a sprint. From that, a team can work their way into achieving in-sprint test automation."
     },
     {
      "id": "3.2.3",
      "title": "Prepare for Test Automation Projects to Conform with DevOps Best Practices to Achieve Continuous Testing",
      "content": "Agile software development is focused on how work is organized, while DevOps is responsible for the end-to-end delivery of software. This is achieved by automating build, integration, test, deployment, and production activities. This facilitates continuous testing through feedback loops that ensure continuous improvement.\n\nEmphasis is more on implementing lower-level automated test cases including component, component integration and contract tests. Reducing reliance on real data and services, the tests will be executed in a shorter time. If feasible, test automation should be executed in the same pipeline where the SUT is built. Different test suites are triggered after each development and build phase (e.g., local, pull request, merge, and deploy).\n\nIf the testers have the capacity to build larger UI and API test suites, then those are executed separately to provide additional value. Manual testing efforts are suggested to focus on exploratory testing and end-user feedback, as a complementary activity to test automation."
     }
    ]
   },
   {
    "id": "3.3",
    "title": "Applicability and Viability of Test Automation",
    "los": [
     "TAS-3.3.1 (K2) Explain criteria for determining the suitability of tests for test automation",
     "TAS-3.3.2 (K2) Identify challenges that only test automation can address",
     "TAS-3.3.3 (K2) Identify test conditions that are difficult to automate"
    ],
    "loAnswers": [
     {
      "id": "TAS-3.3.1",
      "q": "Explain criteria for determining the suitability of tests for test automation",
      "a": "**Ask about each test case:**\n• Is it technically possible, and is the team ready?\n• Is the return on investment good enough?\n• Will it run **often**, and is it repeatable?\n• Is it easy to maintain when the SUT changes?\n• Does it cover an important business workflow?\n• Can steps and data be reused?\n\nA test analyst or a TAE with domain knowledge usually chooses."
     },
     {
      "id": "TAS-3.3.2",
      "q": "Identify challenges that only test automation can address",
      "a": "**Only automation can handle:**\n• Manual runs that take too long\n• Tests that must be synchronized or need **exact timing**\n• Results needed in a **pipeline**\n• Large **log files**\n• Many combinations of systems, browsers and devices\n• Very large volumes of runs or data\n• Non-functional tests with monitoring or huge numbers of users, such as stress testing"
     },
     {
      "id": "TAS-3.3.3",
      "q": "Identify test conditions that are difficult to automate",
      "a": "**Hard to automate:**\n• **Look and feel:** it is subjective and needs a human.\n• **Much human interaction:** for example a loan that an agent must check.\n• **Technical limits:** the operating system blocks access, for example to text messages.\n• **Long waiting times:** for example a two-hour session timeout that cannot be changed or mocked."
     }
    ],
    "subsections": [
     {
      "id": "3.3.1",
      "title": "Explain Criteria for Determining the Suitability of Tests for Test Automation",
      "content": "Selecting test cases for test automation is usually done by a test analyst who either understands which test cases can be automated, or by a TAE who has the necessary domain knowledge to make such decisions.\n\nThe following are considered when selecting and prioritizing test cases for test automation:\n• Is it technically possible to implement the test cases in an automated fashion?\n• Are there any technical challenges that impact the delivery of automated test cases? Is the team prepared and well trained to do the implementation work?\n• Does the coding effort provide an adequate ROI? (see section 5.1.1)\n• Is there value in running the test cases frequently?\n• Is it a functional or non-functional test? Is it part of the smoke test suite, regression test suite, or confirmation test suite?\n• Is the test case repeatable?\n• Is the test case easy to maintain when the SUT changes due to updates?\n• Does the test case cover frequently used business workflows?\n• Is there a functional overlap between tests that allow reusability of test steps and test data?"
     },
     {
      "id": "3.3.2",
      "title": "Identify Challenges that Only Test Automation Can Address",
      "content": "There are certain tests that can only be carried out with test automation. These include categories when:\n1. Manual test execution time takes longer than what is adequate\n2. Execution of test cases need to be synchronized\n3. Test results need to be available in a pipeline\n4. Large log files need to be parsed for defects\n5. Precision in timing in tests is required\n6. Test permutations are required across multiple OSs, browsers, devices, locations, or configurations\n7. A large volume of test executions and/or data input is required to maximize coverage\n8. Any non-functional testing that requires automated monitoring and analysis, or input from a huge amount of users such as stress testing or reliability testing"
     },
     {
      "id": "3.3.3",
      "title": "Identify Test Conditions that are Difficult to Automate",
      "content": "There are certain test conditions that make automating test cases a difficult challenge or even an impossible task. There are many real-life examples. Some of these are listed below:\n• Validation of design requirements including the consistency of the UI through different platforms. The overall look and feel of software are subjective and require a human’s review.\n• Any test case that involves too much human interaction. In the finance sector, a good example would be a loan application. In this process there can be cases of certain regulations or conditions (e.g., not enough income, and incorrect personal details). In such situations, agents need to double check the actual loan application and make manual decisions or contact the customer.\n• Technical difficulties blocking test automation activities, such as OS level restrictions. One example is native OS software which sends text messages to the users. Interactions or validations of those text messages are not possible with UI test automation tools, as the OS does not allow interactions outside of the target SUT.\n• Test conditions with a lengthy time dependency would make test automation inefficient and is often difficult to properly set up compared to manual test execution. As an example, the tester needs to login to the SUT, refresh the home page content and wait two hours for the SUT to automatically logout due to a session timeout. If the elapsed time cannot be altered in any manual way (e.g., mocks, server-side responses, and OS level time changes), then implementing such test cases in an automated fashion is not advised."
     }
    ]
   }
  ]
 },
 {
  "ch": 4,
  "chTitle": "Organizational Deployment and Release Strategies for Test Automation",
  "time": "135 min",
  "keywords": "component, confirmation testing, quality gate",
  "domainKeywords": "",
  "sections": [
   {
    "id": "4.1",
    "title": "Test Automation Solution Planning",
    "los": [
     "TAS-4.1.1 (K2) Identify ways how test automation supports shorter time to market",
     "TAS-4.1.2 (K2) Identify ways in which test automation helps verify reported defects according to requirements",
     "TAS-4.1.3 (K2) Define approaches that allow for the development of operationally relevant scenarios for test automation"
    ],
    "loAnswers": [
     {
      "id": "TAS-4.1.1",
      "q": "Identify ways how test automation supports shorter time to market",
      "a": "**Automation shortens the test cycle**, especially for regression testing.\n• Quick feedback with less manual work and the same scope\n• Component and component integration tests run early\n• **Quality gates** speed up deployment and find defects earlier\n• **Parallel execution** and **shift left** reduce the time further"
     },
     {
      "id": "TAS-4.1.2",
      "q": "Identify ways in which test automation helps verify reported defects according to requirements",
      "a": "**Confirmation testing** checks that a fixed defect is really gone.\n\nDefects can come back, for example because of configuration management problems. So automate the confirmation test and **add it to the regression suite**. You can start as soon as you know the steps that show the defect.\n\nIt has a narrow scope, saves time on many platforms, and shows how many test cycles a fix needed."
     },
     {
      "id": "TAS-4.1.3",
      "q": "Define approaches that allow for the development of operationally relevant scenarios for test automation",
      "a": "**Operational acceptance testing** checks if the system is ready for production, usually right before a release.\n\n**What can be automated:**\n• Static code analysis and security testing\n• End-to-end testing\n• **Failover** testing: hardware goes offline\n• **Backup and restore** testing\n• Performance efficiency testing\n• Review of operational documentation\n• **Monitoring** by service level agreement, with reused test scripts"
     }
    ],
    "subsections": [
     {
      "id": "4.1.1",
      "title": "Identify ways how test automation supports shorter time to market",
      "content": "Test automation helps bring software to the market faster because it helps cut down on the test cycle time. Testing prior to a software release requires a thorough amount of verification and validation. This can be particularly significant during regression testing as this type of testing promotes reuse, driving down cost, and providing consistency between test executions.\n\nTest automation helps decrease the manual test effort and provides quick feedback to developers while covering the same scope of testing. It also allows testing earlier in the software development lifecycle if component tests and component integration tests are automated, which are typically not performed in a manual fashion.\n\nA quality gate is an enforced measure built into your process that the software needs to meet before it can proceed to the next phase. Setting up quality gates based on test automation allows an accelerated deployment process to a pre-production or to a production environment. By leveraging these quality gates, defects can be found earlier, which results in the time to market being shorter. Test execution time can be reduced by leveraging parallel test execution and following a shift left approach. A shift left approach promotes a culture of quality consciousness and encourages testing earlier in the software development lifecycle. This may include multiple independent test cases or cross-browser testing.\n\nFor additional information, see sections 3.1.3, 6.1.2, and 6.2.1."
     },
     {
      "id": "4.1.2",
      "title": "Identify Ways in Which Test Automation Helps Verify Reported Defects",
      "content": "Confirmation testing performed following a code fix can address a reported defect. A tester typically follows the test steps necessary to replicate the defect to verify that the defect no longer exists.\n\nDefects have a way of reintroducing themselves into subsequent releases (e.g., this may indicate a configuration management or code repository management problem) and therefore confirmation tests are suitable candidates for test automation and can be added to the existing regression test suite.\n\nAn automated confirmation test typically has a narrow scope of functionality. Implementation can occur at any point once a defect is reported and the test steps needed to replicate it are understood.\n\nTracking automated confirmation tests allows for reporting the time and the number of test cycles expended in resolving defects.\n\nBy verifying fixes across multiple platforms, devices, browsers, and OS versions with test automation, the amount of time spent on testing is greatly reduced."
     },
     {
      "id": "4.1.3",
      "title": "Define Approaches that Allow for the Development of Operationally Relevant Scenarios for Test Automation",
      "content": "Operational acceptance testing assures software readiness for production systems and is typically conducted right before a release. This effort is meant to do a final validation of the systems, components, and other infrastructure of the SUT, and to test its readiness for production. This is necessary because despite a TAE’s best efforts, there is no guarantee that the SUT will behave the same way outside of the test environment and in production.\n\nA good operational test plan will include testing for reliability, testing for fault tolerance, integrity, and maintainability. Below are test automation approaches that can be used:\n• Static code analysis – Automated tools that analyze code for security and vulnerabilities. Test results are stored for trend analysis over time.\n• End-to-end testing – Automated test scripts that conduct end-to-end user scenarios and exercise all aspects of the test environment to uncover any defects.\n• Failover testing – Automated test scripts that specifically test what happens when an application’s hardware comes offline. Some examples include how does the application recover when physical servers, cloud servers, networks, computer disks and other hardware components malfunction. Test scripts are designed to measure success or failure of the SUT’s ability to automatically recover and this is particularly important for organizations implementing chaos engineering.\n• Backup and restore testing – Automated test scripts that test the success of making a backup of the current version and then rolling back to a previous point (i.e., an older version of the software)\n• Performance efficiency testing (e.g., load testing) – Automated test scripts that can be used to simulate many users exercising the SUT at once. Test results are stored for comparison and trended over time.\n• Operational documentation review – Automated test scripts can be used for this activity to compare versions of the SUT’s documentation and signal to development teams whether an update is needed based on new features being added to a particular release.\n• Security testing – Automated test scripts can be created in combination with industry standard security test tools to evaluate the SUT, in a static and dynamic manner. Test results are stored over time for comparison and trend analysis.\n• Monitoring based on an organization’s service level agreement – Automated test scripts used during the SDLC can be repurposed to monitor production operations and send alerts if an automated test fails. This is a proactive measure to catch production outages before real users experience them.\n\nTest automation for operational software validation can provide immense benefits especially if the automated tests can be executed repeatedly and in multiple environments. Dedicated automated test suites can be created so that test results can be generated and compared with previous test executions. This ensures consistency when new versions of the SUT are released. A reliable automated test suite of operational specific test conditions can reduce costs over time."
     }
    ]
   },
   {
    "id": "4.2",
    "title": "Test Automation Deployment Strategies",
    "los": [
     "TAS-4.2.1 (K2) Define a test automation deployment strategy",
     "TAS-4.2.2 (K2) Identify test automation risks in deployment",
     "TAS-4.2.3 (K2) Define approaches to mitigate test deployment risks"
    ],
    "loAnswers": [
     {
      "id": "TAS-4.2.1",
      "q": "Define a test automation deployment strategy",
      "a": "**Five topics for the deployment strategy:**\n• **Test environment:** the same script should run anywhere with few changes, such as a new URL.\n• **Tools:** can every environment reach the license server?\n• **Software access:** use parameters for users and credentials.\n• **Test script storage:** one central repository with configuration management.\n• **Data provisioning:** avoid static data. Preload it or create it with a setup script. A script makes you independent but needs maintenance."
     },
     {
      "id": "TAS-4.2.2",
      "q": "Identify test automation risks in deployment",
      "a": "**Technical issues:** too many abstractions, test data tables that are too large, and dependence on libraries that some environments do not have.\n\n**Project risks:** staffing, unplanned maintenance, delays, UI objects that cannot be captured, and outdated test cases.\n\n**Failure points:** moving to another environment, deployment to production, and forgetting that **automation is software that also needs testing**."
     },
     {
      "id": "TAS-4.2.3",
      "q": "Define approaches to mitigate test deployment risks",
      "a": "Put the test automation solution (TAS) **and its deployment procedure** under configuration management, and document both.\n\n**First-time deployment:** plan enough execution time for the whole suite, and use a **test fixture** to create the preconditions.\n\n**Maintenance deployment:** test the new version first. Check new functions, a test run, reports and performance. Sometimes the test suite must change too."
     }
    ],
    "subsections": [
     {
      "id": "4.2.1",
      "title": "Define a Test Automation Deployment Strategy",
      "content": "A good test automation deployment strategy will take into account, but not limited to, the overall test environment, the test tools that are available, access to the SUT, test script storage and other dependencies, and test data provisioning. With these high-level considerations in mind, a TAE can begin thinking about a strategy for developing and deploying the TAS.\n\n**Test environment** – The TAEs should consider how they are going to access the SUT in the different test environments. When they start to develop their test automation testware, whether they are using a keyword-driven approach or another solution, they must consider how this solution will run in multiple test environments. For example, a test script should be developed in such a way that it can run in a test environment and in a pre-production environment with minimal changes. Typically, it is a matter of changing a uniform resource locator (URL) for a Web-based application and then the test script runs the same way regardless of which test environment it is in.\n\n**Tools** – TAEs will also need to consider what tools they are using to build the TAS. If it is a commercial tool, chances are they will need to understand how it is licensed. The TAE may find that their test environment needs to have access to the tool’s license server. This needs to be considered when the test script is intended to be used in multiple test environments. Just because the licensing server is available in the test environment does not necessarily mean it will be available in the pre-production environment.\n\n**Software access** – Important considerations need to be understood on how to access the SUT. Test scripts can be designed to accept parameters so that specific users or credentials with special access can be quickly updated when the SUT end points change. This again becomes very important when moving into different test environments and the URL needs to change. In addition, it may be necessary to use different credentials (e.g., via user and test accounts, biometrics, and smart cards) depending on the pre-production environment. A good, automated test script design will include enough flexibility so that simple parameters can be set, and the test scripts executed as expected regardless of the test environment.\n\n**Test script storage** – The TAE will want to decide on a central location to store and manage automated test scripts. A good strategy would incorporate a source code repository that utilizes configuration management. In this way, the test scripts can be accessible from multiple test environments as long as they have access to the source code repository and versions can be created for the specific version of the SUT. All configurations and dependencies can be saved in the same repository as the test scripts and provide optimal portability. In short, the TAS, TAF, and all test cases can be stored and managed within repositories.\n\n**Data provisioning** – It will be important to understand if an automated test script is dependent on certain test data already existing in the test environment where the SUT is being tested. Good test script design will avoid static data (i.e., fixed data sets) as much as possible. However, there will be situations where it is not feasible. In these cases, the TAE will need to determine a solution to have the test data preloaded or use test automation to create setup test scripts that generate the necessary test data before the real test scripts run and test the SUT. There are pros and cons to both approaches. On the one hand it is convenient to have an administrator preload test data. However, the TAE then relies on another resource to have the availability to support them. Being self-sufficient with a setup test script removes the need to rely on another resource. However, it takes time to put these test scripts together and becomes another part of the solution that needs to be maintained.\n\nBy accounting for all of the items mentioned above, the test automation strategy will be able to provide proper planning and control of test automation activities."
     },
     {
      "id": "4.2.2",
      "title": "Identify Test Automation Risks in Deployment",
      "content": "Technical issues can lead to product risks and project risks (for additional information, see the CTFL Syllabus, section 5.2.2). Typical technical issues include:\n• Too many abstractions can lead to difficulty in understanding what the test automation code is really doing (e.g., with keywords in the keyword-driven approach)\n• Test data tables can become too large/complex/cumbersome to migrate to other test environments resulting in inconsistent status outcomes\n• Dependency on the TAS to use certain OS libraries or other components that may not be available in all the test environments of the SUT\n\nTypical deployment project risks include:\n• Staffing issues: Getting the right people to maintain the test automation may be difficult\n• Unplanned TAS maintenance due to SUT updates that cause the TAS to operate incorrectly\n• Delays in introducing test automation\n• Delays in updating the TAS based on the changes done to the SUT\n• The TAS cannot capture nonstandard UI objects\n• Allowing outdated test cases to remain in test suites, wasting test execution time\n\nPotential failure points of the TAS project include:\n• Migration to a different test environment\n• Deployment to a production environment\n• Forgetting that automation is software that should also be tested\n\nIt is important to realize that various technical issues, project risks, and potential failure points can jeopardize the success of test automation projects. Common technical issues include complexities arising from excessive abstractions, challenges with test data management, and dependencies on specific components. Project risks also need to account for difficulties in staffing, maintenance issues due to system updates, deployment delays, and the presence of outdated test cases. Additionally, potential failure points such as migration to different environments and neglecting the need to test the automation software itself, should be addressed with proper planning. Overall, monitoring and proactive measures will ensure the success of test automation projects."
     },
     {
      "id": "4.2.3",
      "title": "Define Approaches To Mitigate Deployment Risks",
      "content": "There are many risk mitigation strategies that can be employed to deal with these risk areas. Some of these are discussed below.\n\nThe TAS has an SDLC of its own, whether it is in-house developed or an acquired solution. One thing to remember is that the TAS, like any other software, needs to be under configuration management and its features documented. Otherwise, it becomes exceedingly difficult to deploy different parts of it and make them work together or work in certain test environments.\n\nAlso, there has to be a documented, clear, and easy to follow deployment procedure. This procedure is version dependent; therefore, it has to be included under configuration management as well.\n\nThere are two distinct cases when deploying a TAS:\n1. First-time deployment\n2. Maintenance deployment – the TAS already exists, and an update needs to be deployed\n\nThe risks related to the first-time deployment include:\n• Total test execution time of the test suite may be longer than the planned test execution time for the test cycle. In this case it is important to make sure to plan enough time for the test suite to execute in its entirety before the next scheduled test cycle begins.\n• Installation and configuration issues with test environments exist (e.g., database setup and initial load, and services start/stop). The TAS needs a test fixture (i.e., a predefined dataset) to create the necessary preconditions for automated test cases to run within the test environment.\n\nFor maintenance deployments, there are additional considerations. The TAS in itself needs to evolve, and the updates for it have to be deployed into production. Before deploying an updated version of the TAS into production, it needs to be tested. It is therefore necessary to check the new functionality, to verify that a test suite can be run on the updated TAS, that test reports can be sent, and that there are no performance defects or other quality issues. In some cases, the entire test suite may need to be changed to fit the latest version of the TAS."
     }
    ]
   },
   {
    "id": "4.3",
    "title": "Dependencies within the Test Environment",
    "los": [
     "TAS-4.3.1 (K2) Define test automation components in the test environment",
     "TAS-4.3.2 (K2) Identify infrastructure components and dependencies of test automation",
     "TAS-4.3.3 (K2) Define test automation data and interface requirements for integration within the system under test"
    ],
    "loAnswers": [
     {
      "id": "TAS-4.3.1",
      "q": "Define test automation components in the test environment",
      "a": "**Components in the test environment:**\n• **SUT:** as a whole or in parts\n• **Platform:** cloud, network, virtual machines, containers\n• **Test cases and test suites**\n• **Tools:** UI, API, data generation, monitoring, reporting\n• **TAF:** driver scripts, libraries, templates, data scripts, documentation\n\nKeep it simple. A complicated environment costs more in repairs than it gives back."
     },
     {
      "id": "TAS-4.3.2",
      "q": "Identify infrastructure components and dependencies of test automation",
      "a": "**What a TAS needs to run:**\n• **Host machines:** virtual, physical or devices, with the automation software\n• **Network:** access to the SUT and between hosts for parallel runs\n• **Platform:** cloud or containers, with permissions for the operating system\n• **Software dependencies:** for example the right language version\n• **Access to the SUT:** for example the right browser and version"
     },
     {
      "id": "TAS-4.3.3",
      "q": "Define test automation data and interface requirements for integration within the system under test",
      "a": "Before writing scripts, decide **how to reach the SUT** and **what data the tests need**.\n• **API:** test at the end point, without the UI. Know the order of calls and how data belongs together.\n• **Database interface:** check columns, rows and stored procedures. Some data must already exist.\n• **Interface compatibility:** contract testing shows that two systems can communicate. It can be consumer-driven, producer-driven or bidirectional."
     }
    ],
    "subsections": [
     {
      "id": "4.3.1",
      "title": "Define test automation components in the test environment",
      "content": "Test automation components typically consist of tools, virtual machines, automation test scripts, containers, and configurations. The test environment also includes the SUT. The test automation components in the test environment can be defined as follows:\n\n**SUT** – This is an obvious part of the test environment. The SUT can be tested as a whole or divided into subcomponents (e.g., API, Web-based interface, and database).\n\n**Platform** – The platform describes where the test automation components are hosted. This includes the cloud infrastructure, network, virtual machines, and containers that may be used to make test automation efficient and portable.\n\n**Test cases and test suites** – This describes individual test cases that are made up of test steps that direct both automated and manual actions. The test suites describe a logical grouping of test cases so that they can be executed together efficiently.\n\n**Tools** – Different test automation tools are used for several reasons. A collection of tools would include those for UI test automation, testing API endpoints, data generation, monitoring, requirements management, defect management, logging and reporting tools, and tools for generating trends based on metrics.\n\n**TAF** – This includes all the items that go into making up the TAF design. TAFs include driver scripts, common libraries, templates for automated test cases, data loading/provisioning scripts, documentation on how to use TAF components, and tutorials that help TAEs utilize the TAF. For additional information, see the CTAL-TAE Syllabus, section 3.1.\n\nMaintenance of the test components is a major consideration because overcomplicating the test environment may result in hours of unwanted time fixing defects in the TAF instead of benefiting from the solution. It is important to find the right blend of tools, configuration, and platform portability to make the components as reusable as possible."
     },
     {
      "id": "4.3.2",
      "title": "Identify Infrastructure Components and Dependencies of Test Automation",
      "content": "There are a number of infrastructure components and dependencies to be aware of when assembling test automation. Collectively they cover all of the prerequisites necessary to run a TAS. The major components and dependencies include:\n\n**Host machines** – These can be virtual machines, physical servers, laptops, and devices (e.g., tablet, and mobile). They have the test automation software installed on them and that is where test scripts are created and executed.\n\n**Network** – This is what gives the TAS access to the SUT. It can also include the networking together of multiple host machines to provide parallel execution of automated tests. Typically, host machines are required to be on the same network and configured properly to communicate with each other.\n\n**Platform** – Test automation, like any other software, can run on cloud platforms or designed to run in containers. As long as the platform provides permissions and access to the underlying OS, all necessary tools and dependencies can be installed.\n\n**Software dependencies** – To make the test automation tools perform correctly, it is necessary to understand all other dependencies that the test automation has. For example, a particular test automation tool may require the latest version of a programming language to be installed on the host machine first. TAEs need to account for these dependencies before and after selecting a tool.\n\n**SUT** – Once the components, dependencies, and overall infrastructure have been considered and configured properly, the last step is to ensure access to the SUT. In addition to the network, it is also necessary to consider how to interface with the SUT. For example, in a Web-based application, a browser needs to be installed on the host machine. The type of browser and version needs to be considered."
     },
     {
      "id": "4.3.3",
      "title": "Define Test Automation Data and Interface Requirements",
      "content": "Two considerations TAEs need to think about before developing test automation scripts are how they plan to interface with the SUT and what are the data dependencies of the test cases. The following are examples:\n\n**API –** If the SUT utilizes an API, this can be tested at the end point level instead of requiring a UI to interface at the application level. This may require a deeper understanding of the end points and data communications that are hidden by a UI. The TAE would have to understand in what order to call APIs to create a business process and how to correlate the data to keep the test case intact. APIs that are exposed to the Internet are also called web APIs or web services.\n\n**Database interface –** Some test automation tools have the ability to interface directly with the SUT’s underlying database. Test scripts can be written to verify data within columns and rows to ensure that stored procedures and other database rules are configured properly. This may require specific data values to already exist in the database for reliability testing.\n\n**Interface compatibility** – Use of contract testing ensures that two separate systems (e.g., two microservices) are compatible and are able to communicate with one another. Contracts testing can be consumer-driven, producer-driven, and bidirectional. Additional details can be found in the CTAL-TAE Syllabus, section 5.1.3.\n\nFurthermore, TAEs must carefully consider how they will interface with the SUT and understand the data dependencies within test cases. Whether testing through APIs, database interfaces, or ensuring interface compatibility between systems, attention to these considerations is essential for robust and effective test automation. By addressing these factors thoughtfully, TAEs can enhance the reliability and efficiency of their automation efforts, ultimately contributing to the quality and success of the SUT."
     }
    ]
   }
  ]
 },
 {
  "ch": 5,
  "chTitle": "Test Automation Impact Analysis",
  "time": "150 min",
  "keywords": "coverage, test report",
  "domainKeywords": "",
  "sections": [
   {
    "id": "5.1",
    "title": "Investment in Setting Up and Maintaining Test Automation",
    "los": [
     "TAS-5.1.1 (K3) Show the return on investment of building a test automation solution"
    ],
    "loAnswers": [
     {
      "id": "TAS-5.1.1",
      "q": "Show the return on investment of building a test automation solution",
      "a": "**ROI = savings / investment**\n\n**Savings:** manual and automated run time, number of test cases, number of runs.\n**Investment:** setup time, development and maintenance time per script, number of scripts, run time, failed scripts.\n\n**The turning point is where ROI reaches 1.** If the project ends before that, automation is not worth it. Tests at the right level of the test pyramid run faster and improve the ROI."
     }
    ],
    "subsections": [
     {
      "id": "5.1.1",
      "title": "Show Return On Investment of Building a Test Automation Solution",
      "content": "It is important to estimate the setup and maintenance costs of test automation before proceeding to start a project implementation. Beyond the values that automation can bring to a project, understanding the ROI calculation for the project is beneficial.\n\nThe ROI calculation can provide meaningful feedback at any given moment in a project lifecycle by demonstrating the return for an activity for the effort invested. The ROI calculation can be further adjusted by including both manual tester costs and TAE costs by simply multiplying the time spent with their respective labor costs.\n\nTo calculate the ROI, one needs to determine the investment of test automation (i.e., time and cost) and the savings achieved with it:\n\n**ROI = Savings / Investment**\n\nIt is important to note that the savings and the investment can be calculated considering different metrics and data, in different measures and units. In the scope of this syllabus, a simple model is used to demonstrate the approach, with time units and not the cost. If certain activities are only measured in cost, that amount can be converted to time using a rate specific to the project.\n\nGenerally, the savings achieved by test automation are because the same tests can be run in significantly shorter time than run manually. This also means they can be run more often. Therefore, the number of tests being executed can be increased.\n\nTo calculate savings, you need to consider the following metrics:\n• Time to run a test case manually\n• Time to run an automated test case\n• Number of test cases\n• Number of test runs\n\nTo calculate investment, you need to consider the following metrics:\n• Time to set up test automation\n• Average time to develop automated test scripts\n• Number of automated test scripts implemented\n• Average maintenance time of an automated test script\n• Time to run an automated test script\n• Percentage of failed automated test scripts\n• Number of test cases defined\n• Number of test runs\n\nBy adapting the outlined model to Agile software development, a project’s sprints can be forecast as illustrated in the graph below. One can determine the sprint from which test automation has returned its investment by using the graph.\n\n[[img:tas-syl-2.png|Graph of an ROI calculation with the point of return]]\nFigure 2: An Example of an ROI calculation showing the point of Return on Investment\n\nKeep in mind certain connections between the metrics measured to calculate the ROI, including:\n• If the planned project duration is less than the turning point of the ROI, it is not worth introducing test automation. In this case, by executing the tests manually, time and effort are saved.\n• As the investment depends significantly on the execution time of the automated tests, applying the test pyramid and implementing test cases at the right test level can reduce this execution time and improve ROI."
     }
    ]
   },
   {
    "id": "5.2",
    "title": "Test Automation Metrics",
    "los": [
     "TAS-5.2.1 (K2) Classify metrics for test automation"
    ],
    "loAnswers": [
     {
      "id": "TAS-5.2.1",
      "q": "Classify metrics for test automation",
      "a": "**Know what each metric tells you:**\n• **Pass-fail ratio:** passed / failed.\n• **Failures to defects:** one defect can make many tests fail.\n• **Execution time:** more important as the suite grows.\n• **Number of automated tests:** shows progress, **not coverage**.\n• **Functional coverage:** percentage of requirements covered.\n• **Code coverage:** lines run by component tests.\n\nMeasuring should cost little, so automate it."
     }
    ],
    "subsections": [
     {
      "id": "5.2.1",
      "title": "Classify Metrics for Test Automation",
      "content": "Analyzing trends based on factual data helps in decision making. By collecting metrics of a TAS, the testers are able to evaluate the TAS and make decisions on:\n• TAS suitability to the project\n• TAS adaptability for expanded functionality for new test conditions\n\t• A change in a user flow in the SUT\n\t• A change in how testing is performed\n• Maintainability of test automation because of defects found in the TAS\n\nThe cost of measuring should be as low as possible, and this can often be achieved by automating the collection and reporting of metrics. Some examples can be seen below.\n\n**Pass-fail ratio**\n\nThis is a common metric and tracks the ratio of the automated tests that passed to the automated tests that failed to achieve the expected result. The pass-fail ratio = the number of tests that passed / the number of tests that failed.\n\n**Ratio of failures to defects**\n\nA common problem with automated tests is that many of them can fail for the same reason, i.e., a single defect in the SUT. Measuring the number of automated tests that fail for a given defect can help indicate where this may be a problem. Additionally, one may collect the number of failures per defect and track the reason for failure: defect in the sub-system, in the whole system, issue with the test data, or infrastructure.\n\n**Test automation execution time**\n\nOne of the easier metrics to determine is the time it takes to execute the automated tests. In the beginning of the TAS this might not be important, but as the number of automated test cases increases, this metric may become quite important. This metric includes the build time of the TAS.\n\n**Number of automated test cases**\n\nThis metric can be used to show the progress made by the test automation project. But one has to take into account that the number of automated test cases does not reveal much information; for example, it does not indicate the level of coverage.\n\n**Functional coverage of test automation**\n\nThis coverage indicates the percentage of functional requirements covered by automated test cases.\n\n**Code coverage**\n\nCode coverage tracks how many lines of code is exercised by lower level (i.e., component) tests.\n\nThere is no absolute percentage that indicates adequate coverage, and 100% code coverage is often difficult to attain in anything other than the simplest software. However, it is generally agreed that more coverage is better as it increases confidence in the SUT. As additional low-level automated tests are added, code coverage is expected to increase."
     }
    ]
   },
   {
    "id": "5.3",
    "title": "The Value of Test Automation on the Project and Organization Level",
    "los": [
     "TAS-5.3.1 (K3) Identify organizational considerations for use of test automation",
     "TAS-5.3.2 (K3) Analyze project characteristics that help determine optimal implementation of test automation test objectives"
    ],
    "loAnswers": [
     {
      "id": "TAS-5.3.1",
      "q": "Identify organizational considerations for use of test automation",
      "a": "**Look around in the organization first:**\n• How do development teams work, and what documentation exists?\n• Is there another automation project you can **reuse**?\n• Which experts can share lessons learned?\n• Which **test environments** exist, and who uses them? Do not disturb other teams.\n• Which **tools and licenses** are already there?"
     },
     {
      "id": "TAS-5.3.2",
      "q": "Analyze project characteristics that help determine optimal implementation of test automation test objectives",
      "a": "**Project characteristics:**\n• **Domain:** regulations and standards\n• **Platforms:** one tool or several\n• **Technology:** use the developers' programming language\n• **Maturity:** short project means small solution, greenfield means step by step\n• **Stakeholder buy-in:** show risks, benefits and milestones\n• **Team knowledge:** the most important factor. Use a skill matrix.\n• **Management support and budget:** short proposal with business value\n• **Quality characteristics:** to judge the TAS"
     }
    ],
    "subsections": [
     {
      "id": "5.3.1",
      "title": "Identify Organizational Considerations for Use of Test Automation",
      "content": "Before starting test automation on any project, one needs to identify the following within the organization:\n\n**Policies and practices for software development**\n\nIt is good to check how the development teams are working and what kind of documentation is present. Any available documentation can be beneficial to identify how test automation can be connected into the processes of the development teams. Documentation can include the SUT’s technical specification, the software and development tools used, or any available policies about development, such as code review guidelines, defined coding standards, and merge processes.\n\n**Existing active test automation projects and their status**\n\nIn the case of an ongoing development project, there can be one or more ongoing TAS development projects by different teams. A general recommendation for the decision makers is to check these existing projects and their status, to see if any of them fit within the defined test objectives of the new TAS. By analyzing the solution, one can determine whether to reuse any of the existing TAS or to create a new one based on the current needs.\n\n**The organization’s subject matter experts for test automation**\n\nIt is recommended to look for SMEs who can assist in the roll out of a new TAS within the organization. The SMEs can share stories and lessons learned about their TAS and their rollout. From this, one can identify different risks that need to be considered or avoided to have a successful TAS rollout.\n\n**Availability of test environments**\n\nIn the case of large organizations, a general recommendation is to gather information about the existing test environments, their use, and availability. This information is crucial to avoid ruining any other team's work by rolling out a new TAS and using the system without any notification or agreement. Often, the needs of a project will require a new test environment, so the existing ones can be used as a baseline in creating a new one and the work can be done more easily if the responsible teams and persons are identified and available.\n\n**Test tools and licenses**\n\nIt is always worthwhile to get information about what tools and licenses the organization currently has. By identifying these, costs, and timelines, planning of a TAS can be reduced. And tools for a new project may already be available. For example, if cloud testing is set up through a defined provider, and the licenses are available for the new project, it does not make sense to use a different cloud provider. It is recommended to use the same tools and licenses to reduce project costs."
     },
     {
      "id": "5.3.2",
      "title": "Analyze Project Characteristics that Help Determine Optimal Implementation of Test Automation Test Objectives",
      "content": "There are several major project characteristics that can define an optimal way of working, and to help define successful test automation objectives.\n\n**Domain**\n\nIt is important to understand that each domain differs either in regulations or standards. For example, there are different regulations and risks in the tourism domain compared to finance or healthcare. It is always recommended to check the different standards and domain restrictions to make sure that the planned test automation objectives comply.\n\n**Platforms**\n\nIn terms of test automation test objectives, it is also emphasized to evaluate which platforms the project covers and where it would be beneficial to do test automation. Planning for multiple platform test automation can be more difficult since there may be a need for multiple solutions to cover the different platforms. In many cases, such as for mobile and web, the same tools can be used. But planning will determine reusability of the TAS.\n\n**Programming language and technology stack**\n\nThe implementation details of a project, like its programming language and technology stack, also determine what kind of test automation test objectives an organization should define. It is recommended to use the same programming languages that the developers are using on a given project. By doing so, collaboration can be much easier, and cross learning by carrying out code reviews together will improve the quality of the SUT and the knowledge of the TAEs even further.\n\n**Maturity of the project**\n\nBy analyzing the maturity of the project, information can be derived to design the ideal test automation objective. By identifying the different factors such as the number of test cases, existing CI/CD pipelines, number of testers and TAEs, different test objectives and a roadmap can be created. For example, if there are a lot of manual test cases that have high priority and their manual test execution time is long, it is important to aim to get these automated first to save time and effort. Apart from the above factors, the timeline of the project is also very important. If the project is short or will end shortly and there is not much time to get things done, it is not worth planning a big and robust TAS. However, if the project is a greenfield project, it is worth devising a step-by-step minimum viable product-based incremental roadmap.\n\n**Stakeholder buy-in**\n\nMany times, test automation is not leveraged due to key stakeholders not buying into it. That can be due to fears of velocity dropping below their target, tight deadlines, budgeting, or other concerns. After analysis of the project maturity, if there is room to start implementing a TAS, a strategic stakeholder needs to identify the product risks, list the benefits of introducing test automation, and come up with an appropriate plan. This plan needs to highlight the milestones to be achieved with and by test automation and indicate how the testability of the SUT needs to be improved to successfully introduce a TAS that will address the identified risks. Lastly, this plan needs to be presented to the stakeholders.\n\n**Team knowledge and relevant experience**\n\nThe most important and relevant factor for successful test automation is a testers’ skills and experience. It is beneficial to work with the testers and use their knowledge to define test objectives that they and the business analysts are comfortable with. Often test managers or test leaders create a competency and skill matrix to identify the available knowledge within the teams, and to identify the gaps at the same time. These gaps can be identified with different goals such as training and assigned implementation tasks.\n\n**Test management support and budgeting**\n\nDepending on the size and maturity of the given project, the available budget and test management support should be considered, while defining the test objectives for test automation. It is important to define test objectives that can be met, which in return will enable support from test management.\n\nWhen making a test automation strategy proposal to management, the documentation needs to be concise, clearly defining currently identified gaps or future costs for test automation is implemented correctly. A list of recommendations and their benefits pointing out the business value and cost reductions will encourage test management to approve developing or improving a TAS.\n\n**Quality characteristics**\n\nThe ISO/IEC 25010:2011 defines the quality characteristics that are listed in the ISTQB CTFL Syllabus, section 2.2.2. Test Types. These quality characteristics can then be used for evaluating the current TAS, or determining metrics that will be collected by the TAS."
     }
    ]
   },
   {
    "id": "5.4",
    "title": "Decisions Made from Test Automation Reports",
    "los": [
     "TAS-5.4.1 (K2) Analyze test report data to inform decision making"
    ],
    "loAnswers": [
     {
      "id": "TAS-5.4.1",
      "q": "Analyze test report data to inform decision making",
      "a": "**Different readers need different reports:** management, operational or technical. Choose the key metrics for each.\n\n**Use the data to:**\n• Find trends and root causes\n• Decide between maintenance, improvements and new features\n• Expand coverage and focus on defect clusters\n• Advise developers and improve the lifecycle\n• Improve the reports themselves"
     }
    ],
    "subsections": [
     {
      "id": "5.4.1",
      "title": "Analyze Test Report Data to Inform Decision Making",
      "content": "The format and the content of a test automation report may vary depending on the stakeholders receiving it. It can be created for management, operational or technical stakeholders. Additional information can be found in the CTAL-TAE Syllabus, section 6.1.3.\n\nUpon receiving a test automation report, it can be incorporated into a broader test report, or it can be consolidated, and then escalated within the organizational structure.\n\nDifferent stakeholders find different values in such a test automation report. A strategic approach is to identify key metrics that are important for the stakeholders involved by emphasizing these important metrics.\n\nData collected with automation can help:\n• Identify trends and perform root cause analysis\n• Shift test automation efforts to maintenance\n• Shift test automation efforts to improvements and further development of a TAF\n• Add capabilities to the overall TAS\n• Increase shift left and shift right approaches to testing\n• Expand the functional coverage of test automation in future sprints\n• Focus more on defect clusters\n• Advise developers of areas to improve the code\n• Advise on the overall SDLC processes\n• Change the content and format of future test automation reports\n\nBased on the information described above, the TAEs in collaboration with other stakeholders can identify gaps and certain improvement points in the existing test automation coverage and test results."
     }
    ]
   }
  ]
 },
 {
  "ch": 6,
  "chTitle": "Implementation and Improvement Strategies for Testing Automation",
  "time": "150 min",
  "keywords": "coverage, precondition, test suite",
  "domainKeywords": "",
  "sections": [
   {
    "id": "6.1",
    "title": "Transitioning Activities from Manual Testing to Continuous Testing",
    "los": [
     "TAS-6.1.1 (K2) Describe the factors and planning activities in transitioning from manual testing to test automation",
     "TAS-6.1.2 (K2) Describe the factors and planning activities in transitioning from test automation to continuous testing"
    ],
    "loAnswers": [
     {
      "id": "TAS-6.1.1",
      "q": "Describe the factors and planning activities in transitioning from manual testing to test automation",
      "a": "**Start with regression testing.** Expect higher costs at first, because manual and automated testing run side by side.\n\n**Plan for:**\n• **Functional overlap:** make shared steps, such as login, one reusable component.\n• **Data sharing:** one single source.\n• **Test interdependency:** pass on values such as an order ID.\n• **Preconditions:** analyze and automate them.\n• **Functional coverage:** all manual tests automated is not all possible tests.\n• **Executable tests:** the manual test must work **before** you automate it."
     },
     {
      "id": "TAS-6.1.2",
      "q": "Describe the factors and planning activities in transitioning from test automation to continuous testing",
      "a": "**Continuous testing** runs suites right after each code change.\n\nTo adapt the TAS:\n• Update and test the **test suites** and the **test harness** (stubs, drivers, interfaces).\n• Check what must change in the infrastructure.\n• New defects in the updated TAS? Weigh risks against benefits.\n• Write release notes with known defects.\n\nA **pipeline** can then test the SUT right after deployment. It needs access to the SUT, the repository and the data scripts."
     }
    ],
    "subsections": [
     {
      "id": "6.1.1",
      "title": "Describe the Factors and Planning Activities in Transitioning from Manual Testing to Test Automation",
      "content": "The easiest opportunity for transitioning from manual testing to test automation is to target regression testing. A regression test suite grows as today’s functional and non-functional tests become tomorrow’s regression tests. It is only a matter of time before the number of regression tests becomes greater than the time and resources available to a traditional manual test team.\n\n**Transitioning costs**\n\nDuring transition from manual testing to automated testing, the project should expect increased costs as both manual testing and automated testing take place simultaneously. Once automated tests are deemed to adequately replace or supersede manual test execution activities, more effort can be shifted towards exploratory testing and defining additional test cases for test automation, which has a different cost compared to manual regression testing.\n\n**Functional overlap**\n\nFunctional overlap occurs when test script developers include the same exact test automation steps in different test cases. For example, most test cases will start with a login sequence of test steps. This can include entering a username, password, and selecting a login button. Adding it in each test case increases maintenance activities. If there is ever an additional test step added to the login process, the same change will have to be updated in every test case. A better approach is to make a repeatable test automation component out of the login process and have all test cases reference that functionality. See the CTAL-TAE Syllabus, section 3.1.5 for details about the flow model pattern.\n\n**Data sharing**\n\nTests often share test data. This can occur when tests use the same record of test data to execute different SUT functionality. An example of this might be test case “A” which verifies an employee’s available vacation time, while test case “B” verifies what courses the employee took as part of their career development goals. Each test case uses the same employee but verifies different parameters. In a manual test environment, the employee test data would typically be duplicated many times across each manual test case which verified employee test data using this employee. However, in an automated test, test data which is shared should, where possible and feasible, be stored and accessed from a single source to avoid duplication, or the introduction of errors.\n\n**Test interdependency**\n\nWhen executing complex regression tests, one test may have a dependency on one or more other tests. This occurrence can be quite common. For example, a new “Order ID” gets created as a result of a test step. Subsequent tests may want to verify that: a) the new order is correctly displayed in the system, b) changes to the order are possible, or c) deleting the order is successful. In each case, the “Order ID” value which is dynamically created in the first test must be captured for reuse by later tests. Depending on the design of the TAS, this can be addressed. If the “Order ID” cannot be found by subsequent test cases, they will fail.\n\n**Test execution preconditions**\n\nAll too often TAEs will immediately begin test script development without first understanding the preconditions that go into making sure a test case can execute reliably. This can become extremely challenging when trying to execute a test case against the same SUT in multiple test environments. Examples of preconditions include usernames, account roles, data table values, and other specific data entries that make the test case repeatable. A good strategy will include upfront analysis to understand what information needs to exist in the SUT before automating a particular test case. Additionally, the strategy can be enhanced by automating the creation of preconditions prior to the real test cases running, to save time. This may include running precondition test scripts that populate the SUT from the UI or automated batch processes that load test data to a database.\n\n**Functional coverage**\n\nIdentify the functional gaps in testing that can be candidates for test automation, as explained in Chapter 3. 100% of the manual test cases that are automated does not represent 100% of all possible test cases that can be automated with test tools. As more tests become automated, testers get back test execution time which they can use to identify additional SUT tests to increase coverage.\n\n**Executable tests**\n\nBefore converting a manual regression test into an automated regression test, it is important to verify that the manual regression test operates correctly. This then provides the correct starting point to ensure a successful conversion to an automated regression test. If the manual regression test does not execute correctly, it may be because it was poorly written, uses invalid test data, is out of date or out of sync with the current SUT, or because of an SUT defect. Automating it prior to understanding and/or resolving the root cause of the failure will create a non-functioning automated regression test which is wasteful and unproductive. It is important to demonstrate equivalent functionality that the new automated tests bring, to convey confidence in automated tests that will replace the old manual tests."
     },
     {
      "id": "6.1.2",
      "title": "Describe the Factors and Planning Activities in Transitioning from Test Automation to Continuous Testing",
      "content": "Continuous testing involves utilizing test assets far more frequently than in traditional SDLCs. This is done by starting to constantly run test suites immediately after code changes are done and made available in the test environments. This helps provide immediate feedback and reduces defect costs by catching defects earlier in the process. This can be handled with sophisticated development tools and the willingness to shift testing earlier in the build process.\n\nAdapting the TAS for continuous testing requires the following:\n• The test suites need to change to run on the updated TAS: make the necessary changes to the test suites and test them before deploying them on the TAS\n• Stubs, drivers, and interfaces used in testing need to change to fit with the updated TAS: make the necessary changes to the test harness and test it before deploying it on the TAS\n• The infrastructure needs to change to accommodate the updated TAS: make an assessment of the infrastructure components that need to be changed\n• The updated TAS has additional defects or performance defects: perform an analysis of risks versus benefits. If the defects discovered make it impossible to update the TAS, it may be best not to proceed with the update or to wait for a next version of the TAS. If the defects are negligible compared to the benefits of correcting them, the TAS can still be updated.\n• Be sure to create release notes of known defects to notify the TAEs and other stakeholders and try to get an estimate of when the defects are going to be fixed\n\nAll of the points mentioned in this section become particularly important when utilizing CI/CD. Putting together pipelines and automating the build process is a natural fit with the TAS being developed. If the build orchestration tool is in the correct test environment, the pipeline can be extended to include automated tests to verify the SUT right after deployment. This requires that the test automation tool be properly configured and can access the SUT, and that it can reach out to the code repository and access data provisioning scripts."
     }
    ]
   },
   {
    "id": "6.2",
    "title": "Test Automation Strategy Across the Organization",
    "los": [
     "TAS-6.2.1 (K3) Conduct an evaluation of the test automation assets and practices to identify improvement areas"
    ],
    "loAnswers": [
     {
      "id": "TAS-6.2.1",
      "q": "Conduct an evaluation of the test automation assets and practices to identify improvement areas",
      "a": "**Warning sign:** maintaining the TAS takes longer than testing manually.\n\n**Before the first deployment:** isolate the environment, use code coverage tools and a traceability matrix to find gaps, agree on configuration management and guidelines, and automate preconditions.\n\n**With each update:** review tools, split scripts into modules, remove overlap, find more tests to automate, and adapt all suites.\n\n**Pipeline too slow?** Keep only a **smoke test suite** in it and run the full regression separately."
     }
    ],
    "subsections": [
     {
      "id": "6.2.1",
      "title": "Conduct an Evaluation of the Test Automation Assets and Practices to Identify Improvement Areas",
      "content": "Just like any other development activity, it is important to have a strategy for pausing the TAS development and looking for opportunities to refactor the solution. The areas to monitor are initial implementation, maintenance, and the ability to evaluate the solution from a repeatability standpoint. Some good categories to keep track of are how many hours are spent developing the TAS, how many hours are spent fixing the TAS, and how much time savings do the testers realize compared to manual testing. An indicator that something is wrong is if the TAS maintenance time is greater than the manual testing time.\n\nBefore starting with the first deployment of a TAS, it is important to be sure it can run in its own environment, it is isolated from random changes, and test cases can be updated and managed. Both the TAS and its infrastructure must be maintained. In the case of first-time deployment, the following basic steps are needed:\n• Code coverage tools indicate how much of the code is exercised by the component test suite, and where gaps exist that can be covered through additional component tests\n• SUT functional coverage can be determined by creating a requirements traceability matrix, which uncovers which functionality is not yet covered by any test cases\n• Define a consistent infrastructure usage of the TAS across projects or the whole organization\n• Develop a consistent configuration management strategy for the test suites\n• Create common TAS development guidelines leveraging best practices described in the CTAL-TAE Syllabus, section 3.1.4\n• Implement preconditions. Often a test cannot be executed prior to setting preconditions. These preconditions may include selecting the correct database or the test data from which to test or setting initial values or parameters. Many of these initialization steps that are required to establish a test’s preconditions can be automated. This allows for a more reliable and dependable solution when these steps cannot be missed prior to executing the tests. As regression tests are converted to test automation, these preconditions need to be a part of the test automation process.\n\nWhen incremental TAS updates occur for new features or maintenance purposes, the following should be considered:\n• Evaluate updates to test tools or other newer test tools that can provide extended capabilities for the TAS\n• Evaluate ways in which to further optimize TAS features and performance\n• Identify opportunities to further decompose and modularize test scripts to enhance reusability\n• Ensure knowledge and awareness of reusable components and consistent utilization\n• Collect evidence on potential improvement areas and to provide recommendations and their benefits\n• Evaluate and correct areas of functional overlap. When automating existing regression tests, it is good practice to identify any functional overlap that exists between test cases and, where possible, reuse previously developed test automation components.\n• Evaluate additional manual test cases for opportunity to automate them and create backlog items for implementation\n• Highlight test design and test data management improvement opportunities\n• Ensure all existing test suites are adapted to the latest version of the TAS\n• If test automation is causing the pipeline to queue, decrease the scope of integrated tests to the most critical ones, i.e., create a smoke test suite. The larger regression test suite can be triggered separately or executed on demand."
     }
    ]
   }
  ]
 }
];
