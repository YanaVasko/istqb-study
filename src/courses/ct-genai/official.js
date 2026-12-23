/* Official ISTQB sample exam questions, answers and rationales for CT-GenAI v1.1.
   Source: istqb.org, Sample Exam set A v1.1 (27 April 2026) and its answer document.
   © International Software Testing Qualifications Board (ISTQB®). Extracts for non-commercial use, source acknowledged.
   Wording is unchanged; layout (line breaks) is adapted for the app. The three drag-and-drop demo items have no answer options and are left out. */
export const SAMPLE_A = [
 {
  "id": "ai-a-01",
  "lo": "GenAI-1.1.1",
  "k": "K1",
  "pts": 1,
  "q": "Match each type of AI technology (1-4) with its CORRECT description (A-D):\n\n1. Symbolic AI\n2. Classical machine learning\n3. Deep learning\n4. Generative AI\n\nA. Uses neural networks to automatically learn features from data.\nB. Uses rule-based systems to mimic human decision-making.\nC. Uses deep learning to create new data by learning from its training data.\nD. Uses a data-driven approach that requires feature selection.",
  "opts": [
   "1D, 2B, 3A, 4C",
   "1D, 2C, 3B, 4A",
   "1C, 2B, 3D, 4A",
   "1B, 2D, 3A, 4C"
  ],
  "ans": [
   3
  ],
  "official": "Considering:\n• Symbolic AI uses a rule-based system to mimic human decision-making, representing knowledge using symbols and logical rules (1B).\n• Classical machine learning uses a data-driven approach that requires data preparation, feature selection and model training (2D).\n• Deep learning uses neural networks (machine learning structures) to automatically learn features from data (3A).\n• Generative AI uses deep learning techniques to create new data by learning and mimicking patterns from its training data (4C).\nThus:\na) Is not correct.\nb) Is not correct.\nc) Is not correct.\nd) Is correct."
 },
 {
  "id": "ai-a-02",
  "lo": "GenAI-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Consider the realm of Large Language Models (LLMs). Which of the following options BEST explains why context window limitations affect LLM’s text processing capabilities?",
  "opts": [
   "Because context windows restrict temporal processing sequences, preventing LLMs from maintaining chronological consistency across extended text analysis.",
   "Because context windows prevent cross-referencing capabilities, limiting LLMs’ ability to connect information across different document sources simultaneously.",
   "Because context windows force LLMs to discard earlier information, which may contain relevant details needed for understanding later content.",
   "Because context windows constrain parsing granularity levels, restricting LLMs from adjusting between character-level and document-level analysis approaches."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct because context windows do not control temporal sequencing but limit the scope of text that can be simultaneously considered.\nb) Is not correct because context windows affect scope within the current input, not cross-document referencing capabilities.\nc) Is correct. When text exceeds the context window size, the model cannot simultaneously consider all parts of the document. As the model processes new tokens, it must effectively “forget” or discard tokens that fall outside its context window boundary.\nd) Is not correct because context windows do not determine parsing approaches but limit the amount of text that can be processed simultaneously."
 },
 {
  "id": "ai-a-03",
  "lo": "GenAI-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes tokenization in processing text for LLMs?",
  "opts": [
   "Tokenization converts tokens into high-dimensional vectors to capture their meaning.",
   "Tokenization creates the building blocks used to understand and generate text.",
   "Tokenization generates contextually appropriate responses using neural networks.",
   "Tokenization predicts the next token in a sequence based on learned relationships."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. This describes embeddings, not tokenization.\nb) Is correct. Tokenization involves splitting text into smaller units (tokens) that represent the building blocks of natural language generation tasks and enable LLMs to understand and generate text. See also the definition of “Tokenization” in the syllabus (see “Appendix D – Generative AI Specific Terms”).\nc) Is not correct. This describes the general function of LLMs, not tokenization.\nd) Is not correct. This refers to how LLMs generate text, not tokenization."
 },
 {
  "id": "ai-a-04",
  "lo": "GenAI-1.1.3",
  "k": "K2",
  "pts": 1,
  "q": "In the context of software testing, which of the following statements (i-v) about foundation, instruction-tuned, and reasoning LLMs are CORRECT?\n\ni. Foundation LLMs excel at generating test cases from high-level requirements without structured input.\nii. Reasoning LLMs excel at creating test scripts that strictly follow predefined organizational templates.\niii. Instruction-tuned LLMs excel at autonomously prioritizing test execution based on real-time user feedback.\niv. Reasoning LLMs excel at synthesizing data from defect reports to detect trends and prioritize test efforts.\nv. Instruction-tuned LLMs excel at generating test cases that adhere to Gherkin language syntax.",
  "opts": [
   "i, ii, and iii",
   "ii, iii, and iv",
   "i, ii, and v",
   "iv, and v"
  ],
  "ans": [
   3
  ],
  "official": "Considering:\ni. Is not correct. While foundation LLMs can generate test cases, they do not inherently “excel” at this task without structured input. Generating test cases without structured input misrepresents their capabilities.\nii. Is not correct. Creating template-based test scripts requires executing explicit instructions, which is the role of instruction-tuned LLMs, not reasoning LLMs. Reasoning LLMs specialize in logical inference and problem-solving, not rigid template adherence.\niii. Is not correct. Instruction-tuned LLMs are designed to follow structured prompts, not make autonomous decisions. Prioritizing tests based on feedback requires reasoning, which is beyond their scope.\niv. Is correct. Reasoning LLMs are explicitly designed for synthesizing multiple data sources and performing logical inference, problem-solving, and decision-making. Detecting trends and prioritizing test efforts aligns with their role in contextual analysis and the description provided.\nv. Is correct. Instruction-tuned LLMs are specifically trained to follow instructions, including adhering to requested formats, styles, and syntax rules. Generating test cases conforming to Gherkin language syntax, is a task well-suited to their capabilities.\nThus:\na) Is not correct.\nb) Is not correct.\nc) Is not correct.\nd) Is correct."
 },
 {
  "id": "ai-a-05",
  "lo": "GenAI-1.1.4",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes the relation between multimodal LLMs and vision-language models?",
  "opts": [
   "Multimodal LLMs are a subset of vision-language models designed to handle diverse inputs.",
   "Vision-language models are a subset of multimodal LLMs focusing on visual and textual data.",
   "Vision-language models are unrelated to multimodal LLMs and focus only on the user interface.",
   "Multimodal LLMs and vision-language models are interchangeable terms."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Vision-language models are a subset of multimodal LLMs, not the reverse.\nb) Is correct. Vision-language models specifically integrate visual and textual data, making them a subset of multimodal LLMs.\nc) Is not correct. Vision-language models are closely related to multimodal LLMs and focus on both visual and textual data.\nd) Is not correct. Multimodal LLMs and vision-language models have distinct scopes and are not interchangeable."
 },
 {
  "id": "ai-a-06",
  "lo": "GenAI-1.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which TWO of the following options represent key capabilities of LLMs in test tasks?",
  "opts": [
   "Identifying ambiguities and inconsistencies in requirements.",
   "Generating complete application code for deployment.",
   "Automating the execution of all test scripts without human intervention.",
   "Performing exploratory testing on software applications.",
   "Creating diverse test data with various combinations and boundary values."
  ],
  "ans": [
   0,
   4
  ],
  "official": "a) Is correct. LLMs can analyze and clarify requirements by identifying ambiguities and inconsistencies.\nb) Is not correct. Generating complete application code is not a key capability of LLMs in test tasks.\nc) Is not correct. LLMs can support test automation by suggesting improvements to test scripts and identifying design patterns but do not directly execute test scripts or fully automate test scripts without human oversight.\nd) Is not correct. LLMs cannot perform manual exploratory testing because it is an intuitive and adaptive process that requires human creativity, experience, and decision-making.\ne) Is correct. LLMs can generate diverse test data, including combinations and boundaries."
 },
 {
  "id": "ai-a-07",
  "lo": "GenAI-1.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST explains the difference between AI chatbots and LLM-powered testing applications in the context of software testing?",
  "opts": [
   "AI chatbots are more suited for specific test tasks, while LLM-powered testing applications focus on ad hoc interactions.",
   "Both AI chatbots and LLM-powered testing applications are designed to perform identical tasks without any configuration differences.",
   "LLM-powered testing applications rely on conversational prompts, while AI chatbots require integration into test tools and test processes.",
   "AI chatbots offer conversational interfaces for ad hoc test tasks, while LLM-powered testing applications provide customized solutions for specific test tasks."
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. AI chatbots are best suited for ad hoc interactions, not specific test tasks.\nb) Is not correct. AI chatbots and LLM-powered testing applications have distinct purposes and are not identical in functionality or configurability.\nc) Is not correct. LLM-powered testing applications focus on integration into test processes, not conversational prompts. AI chatbots do not require integration into test tools and into test processes because their primary function is to facilitate ad hoc interactions rather than performing specific test tasks.\nd) Is correct. AI chatbots provide conversational interfaces for ad hoc tasks, while LLM-powered testing applications deliver customized solutions for specific needs."
 },
 {
  "id": "ai-a-08",
  "lo": "GenAI-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "A tester is examining a structured prompt used to obtain LLM assistance for performance test analysis. One of the components of this prompt reads: “Test reports from performance testing tools, system monitoring logs during peak usage periods, and application performance benchmarks from previous releases”.\n\nIn which component of the six-part prompt structure would this description MOST LIKELY appear?",
  "opts": [
   "Context",
   "Input data",
   "Constraints",
   "Output format"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Context provides background information about the test environment or system being tested, not specific (input) data to be analyzed. While this mentions performance testing, it is listing actual data sources rather than providing background information.\nb) Is correct. The description lists specific data sources (test reports, monitoring logs, performance benchmarks) that will be processed by the LLM to perform the analysis task.\nc) Is not correct. Constraints outline restrictions or special considerations for how the task should be performed. The description lists actual data sources rather than restrictions on the analysis approach.\nd) Is not correct. Output format specifies the expected structure and characteristics of the LLM’s response. The description lists actual data sources, without any reference to how results should be presented."
 },
 {
  "id": "ai-a-09",
  "lo": "GenAI-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "A tester wants an LLM to analyze a requirements specification for potential defects. In the structured prompt the tester is using, one line reads: “The potential defects must be provided in a markdown table with the following columns: ID, requirement reference, defect type, description, severity”.\n\nIn which component of the six-part prompt structure would this line MOST LIKELY appear?",
  "opts": [
   "Instructions",
   "Constraints",
   "Output format",
   "Context"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The given line does not describe what task to perform, but rather how to present the results. Instructions tell the LLM what to do, while this line tells the LLM how to format the output.\nb) Is not correct. The given line is not imposing restrictions or limitations on the analysis process, but rather specifying the desired presentation format. Constraints might include aspects like “exclude cosmetic issues” whereas this line is about formatting the output.\nc) Is correct. The given line matches the syllabus definition of output format specifications that guide how the LLM should format the output.\nd) Is not correct. The given line provides no background information such as the context of the requirements specification. Instead, it is about formatting the output."
 },
 {
  "id": "ai-a-10",
  "lo": "GenAI-2.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following BEST differentiates prompt chaining, few-shot prompting, and meta prompting techniques?",
  "opts": [
   "Prompt chaining focuses on providing examples, few-shot prompting breaks tasks into subtasks, and meta prompting refines prompts manually.",
   "Few-shot prompting provides guidance with examples, prompt chaining breaks tasks into multiple prompts, and meta prompting allows the model to iteratively refine its own prompts.",
   "Meta prompting emphasizes breaking down tasks into steps, prompt chaining uses examples, and few-shot prompting focuses on manual optimization of prompts.",
   "Prompt chaining provides guidance without examples, few-shot provides guidance with examples, and meta prompting relies on tester-defined prompts."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Prompt chaining is actually defined by decomposing a task into sequential prompts, not by “providing examples”. Few-shot prompting is the technique that supplies examples, not the one that “breaks tasks into subtasks”. Meta prompting relies on the LLM to revise prompts by itself, not on the tester “refining prompts manually”.\nb) Is correct. Few-shot prompting provides guidance with examples, prompt chaining decomposes tasks into intermediate steps (multiple prompts), and meta prompting uses AI to refine its own prompts iteratively.\nc) Is not correct. Meta prompting’s core purpose is automatic prompt refinement by the LLM, not “breaking tasks into steps”. Prompt chaining is characterized by step-by-step decomposition, not by “using examples” as stated. Few-shot prompting is the method that supplies examples to the model and it is not centered on “manual optimization of prompts”.\nd) Is not correct. Prompt chaining is defined by stepwise decomposition, not “guidance without examples”. Meta prompting relies on the LLM to generate/refine prompts, not solely on tester-defined wording."
 },
 {
  "id": "ai-a-11",
  "lo": "GenAI-2.1.3",
  "k": "K2",
  "pts": 1,
  "q": "What is the primary function of a system prompt in interactions with LLMs?",
  "opts": [
   "To provide a framework for the LLM behavior for the entire conversation.",
   "To provide specific questions or instructions from the user to the LLM.",
   "To adjust dynamically with each user interaction and set the conversation's context.",
   "To include visible input from the user and set rules for the conversation."
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The system prompt stays constant throughout the interaction session and establishes the fundamental framework for how the LLM should respond.\nb) Is not correct. This describes the function of a user prompt, not a system prompt.\nc) Is not correct. The system prompt does not adjust dynamically; it remains constant.\nd) Is not correct. The system prompt is hidden and does not include visible input from the user."
 },
 {
  "id": "ai-a-12",
  "lo": "GenAI-2.2.1",
  "k": "K3",
  "pts": 2,
  "q": "You are tasked with applying the following test approach to a set of stable requirements for a new project: generate test conditions, prioritize them based on risk level, and identify potential coverage gaps. The requirements have already been thoroughly reviewed for defects.\n\nWhich of the following sequences of steps (i-v) should you follow to effectively apply Generative AI to implement this test approach using a prompt chaining technique to implement this test approach?\n\ni. Submit the requirements to the LLM and prompt it to produce test conditions based on those requirements.\nii. Provide the test conditions to the LLM, ensuring it understands the context for prioritization, and prompt it to prioritize those test conditions accordingly.\niii. Provide the prioritized test conditions to the LLM and prompt it to analyze them to determine whether all aspects of the requirements are addressed in the test conditions.\niv. Submit the requirements to the LLM and prompt it to produce prioritized test conditions that address all aspects of the requirements.\nv. Submit the requirements to the LLM and prompt it to detect inconsistencies and ambiguities in those requirements.",
  "opts": [
   "i, ii, and iii",
   "iv, and ii",
   "i, iii, and v",
   "v, and iv"
  ],
  "ans": [
   0
  ],
  "official": "Considering:\ni. Is correct because it ensures the process begins with generating test conditions from the requirements which aligns with the syllabus description that test analysis with GenAI involves generating test conditions based on the test basis, for example on requirements.\nii. Is correct because it clarifies the need for acceptance criteria (test conditions) to improve LLM-generated outputs and follows the syllabus guidance that LLMs can prioritize test conditions based on risk level when provided with proper context.\niii. Is correct because it directs the LLM to perform coverage analysis, addressing all aspects of the requirements, which matches the syllabus statement that LLMs can perform coverage analysis to determine whether all aspects of the test basis are covered.\niv. Is not correct because relying on minimal input without guidance does not align with the prompt chaining technique or ensure effectiveness. This options attempts to do everything in one step rather than breaking it down.\nv. Is not correct because defect identification is not central to the test objective of generating prioritized test conditions and identifying coverage gaps. The scenario specifically states the requirements are stable and already thoroughly reviewed for defects (which typically include ambiguities and inconsistencies).\nThus:\na) Is correct.\nb) Is not correct.\nc) Is not correct.\nd) Is not correct."
 },
 {
  "id": "ai-a-13",
  "lo": "GenAI-2.2.2",
  "k": "K3",
  "pts": 2,
  "q": "Consider applying the few-shot structured prompting technique to generate Gherkin-style test cases (i.e., scenario-based) for the following user story and acceptance criterion:\n\n- User story: “As a user, I want to reset my password so that I can regain access to my account if I forget it.”\n- Acceptance criterion: “When a user submits a registered email address then they receive a password reset email.”\n\nYou can rely on predefined examples that include user stories, acceptance criteria, and Gherkin-style test cases. Your task is to create a prompt to guide the LLM in generating accurate test cases aligned with the acceptance criterion for the user story above.\n\nWhich one of the following prompts is BEST suited to this task?",
  "opts": [
   "Prompt A\nRole: Act as a test analyst.\nContext: You are testing a password reset functionality.\nInstruction: Generate Gherkin-style test cases for the user story and acceptance criterion. using the following predefined examples as a guide: << predefined examples >>.\nInput Data: <<< user story >>> and <<< acceptance criterion >>>.\nConstraints: Rely on best practices to create test cases.\nOutput Format: Generate test cases with expected results.",
   "Prompt B\nRole: Act as a test analyst specializing in Gherkin-style test cases.\nContext: You are testing a password reset functionality.\nInstruction: Generate Gherkin-style test cases for the user story and acceptance criterion, using the following predefined examples as a guide: << predefined examples >>.\nInput Data: <<< user story >>> and <<< acceptance criterion >>>.\nConstraints: Use \"Given-When-Then\" syntax and ensure alignment with the acceptance criterion.\nOutput Format: Respect the given Gherkin-style test case format.",
   "Prompt C\nRole: Act as a test analyst.\nContext: You are testing a password reset functionality.\nInstruction: Generate Gherkin-style test cases for the user story and acceptance criterion. Rely on best practices to create test cases.\nInput Data: <<< user story >>> and <<< acceptance criterion >>>.\nConstraints: Use \"Given-When-Then\" syntax and ensure alignment with the acceptance criterion.\nOutput Format: Respect the given Gherkin-style test case format.",
   "Prompt D\nRole: Act as a test analyst.\nContext: You are testing a password reset functionality.\nInstruction: Generate at least two Gherkin-style test cases for the user story and acceptance criterion. Focus on edge cases.\nInput Data: <<< user story >>> and <<< acceptance criterion >>>.\nConstraints: Ensure all test cases follow \"Given-When-Then\" syntax.\nOutput Format: Respect the given Gherkin-style test case format."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While it specifies using predefined examples, it does not explicitly require the use of the “Given-When-Then” syntax, which is crucial for Gherkin-style test cases. It also indicates reliance on vague best practices in defining the constraints and does not specifically ensure alignment with the acceptance criterion.\nb) Is correct. Comprehensive and leverages predefined examples to guide the LLM.\nc) Is not correct. Lacks emphasis on using predefined examples and indicates reliance on vague best practices in defining the instructions.\nd) Is not correct. Focuses on edge cases but neglects comprehensive coverage and the use of examples for guidance."
 },
 {
  "id": "ai-a-14",
  "lo": "GenAI-2.2.3",
  "k": "K3",
  "pts": 2,
  "q": "You are tasked with applying structured prompting to analyze regression test results. Here is an initial draft of the prompt:\n\nRole: Act as a test analyst.\nContext: Analyze raw regression test results from a recent test execution cycle.\nInstruction: Identify discrepancies in the test results.\nInput Data: Use the attached file containing raw test results.\nConstraints: Use the known anomalies list for cross-checking.\nOutput Format: Provide a list of discrepancies using a table format.\n\nYou are asked to improve this prompt. Which of the following improvements would BEST align the prompt with structured prompt engineering best practices for comprehensive regression test report analysis?",
  "opts": [
   "Add a step to cluster similar issues and cross-check findings against the known anomalies list.",
   "Specify that the role is a regression test analyst specializing in actionable insights.",
   "Expand the instruction to include separating expected results and actual results, clustering issues, and highlighting discrepancies.",
   "Include references to regression testing principles such as \"Given-When-Then\" in the constraints."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Addresses clustering and cross-checking but misses other critical steps like separating test results.\nb) Is not correct. Improves role clarity but does not expand instructions or address structured steps.\nc) Is correct. Expands instructions to include all critical structured analysis steps. Separating expected results and actual results helps to pinpoint mismatches effectively, clustering issues facilitates better prioritization and reduces redundancy, and highlighting discrepancies helps to focus attention on the most important findings.\nd) Is not correct. Introduces irrelevant constraints, misaligning the prompt with the task requirements."
 },
 {
  "id": "ai-a-15",
  "lo": "GenAI-2.2.4",
  "k": "K3",
  "pts": 2,
  "q": "You are using an LLM to assist in preparing actionable test metrics from raw data. The metrics include test progress, defect trends, and coverage, which are graphically displayed and explained with text. Your goal is to improve the test process to ensure the generated metrics are accurate, actionable, and easily interpretable by stakeholders.\n\nHere is an initial draft of a prompt used to instruct the AI:\n\nRole: Act as a test manager.\nContext: You are provided with raw data from test tools.\nInstruction: Generate test progress metrics, defect trend metrics, and coverage metrics from the raw data.\nInput Data: Use the attached file containing raw test results.\nConstraints: Ensure that the output is concise and understandable.\nOutput Format: Display metrics on a dashboard.\n\nYou are asked to improve this prompt. Which of the following improvements would BEST enhance the LLM’s ability to produce accurate and actionable metrics?",
  "opts": [
   "Specify that the role is a test manager focusing on actionable insights and decision support, ensuring comprehensive analysis of test data.",
   "Add an instruction to include potential risks identified from the trends in the generated metrics, along with their impact assessment and priority levels.",
   "Expand the output format to include a plain-language summary that interprets the metrics and outlines next steps for stakeholders.",
   "Emphasize constraints that the output is also easily interpretable by stakeholders, using clear language and avoiding technical jargon throughout the response."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Clarifies the role but does not add any concrete instruction that improves accuracy, actionability, or interpretability of the delivered metrics.\nb) Is not correct. Adds a risk-analysis task that could distract the model from the core metrics and still offers no mechanism for making results clear to stakeholders.\nc) Is correct. Expanding the output format with a plain-language summary that interprets the metrics and outlines next steps directly supports stakeholder understanding and actionability (see also the syllabus in section 2.2.4: “Enhanced test metrics visualization and reporting”).\nd) Is not correct. Merely re-states an existing constraint and gives no specific guidance on how the LLM should achieve stakeholder-level interpretability."
 },
 {
  "id": "ai-a-16",
  "lo": "GenAI-2.2.5",
  "k": "K3",
  "pts": 2,
  "q": "Your goal is to create test cases for an AI-based system that suffers from the test oracle problem, preventing you from determining expected results. You can only count on a few existing test cases with known expected results. Through appropriate analysis, you have identified a set of well-defined transformation rules that specify how changes to inputs affect expected results. These rules can be applied to all existing test cases. You have decided to rely on Generative AI, providing a given LLM with the following information: the existing test cases with their inputs and expected results, a clear description of the transformation rules, and guidelines for generating additional test cases by precisely applying these rules to the relevant existing test cases. With the specified information, the chosen LLM can directly generate additional test cases in line with your expectations.\n\nWhich of the following prompting techniques is BEST suited to achieve your goal in this scenario?",
  "opts": [
   "Few-shot prompting",
   "Prompt chaining",
   "Meta prompting",
   "Zero-shot prompting"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Few-shot prompting is ideal in this scenario because it allows you to provide some examples (the existing test cases with inputs and expected results) to guide the LLM. By illustrating how these transformation rules are applied to generate new test cases, few-shot prompting can help the LLM understand and replicate the process to generate additional test cases.\nb) Is not correct. While prompt chaining could be used, it could unnecessarily complicate this very straightforward task.\nc) Is not correct. While meta-prompting could be used, it is not as direct and specific as few-shot prompting to address this very straightforward task .\nd) Is not correct. Zero-shot prompting would not be effective since it would not leverage existing test cases as examples."
 },
 {
  "id": "ai-a-17",
  "lo": "GenAI-2.3.1",
  "k": "K2",
  "pts": 1,
  "q": "You are leveraging Generative AI to assist in testing an entertainment software application. The Generative AI model generates test cases for user interaction scenarios, test scripts for API interactions, and synthetic test data to address edge cases.\n\nTo effectively evaluate the Generative AI model’s performance and to refine prompts, which combination of metrics and actions BEST ensures comprehensive assessment and improvement?",
  "opts": [
   "Evaluate the diversity of test cases to ensure varied input scenarios and use test execution success rate to validate the functionality of generated API test scripts.",
   "Apply accuracy and completeness metrics to validate test cases against entertainment software requirements and rely on time efficiency to compare AI-generated test scripts with manual test efforts.",
   "Focus on precision to ensure generated test data meets entertainment software compliance standards, while contextual fit and test execution success rate assesses the alignment and usability of test scripts.",
   "Prioritize relevance and contextual fit for all outputs to maintain consistency with entertainment software requirements and include diversity metrics to expand edge case coverage."
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Diversity ensures comprehensive coverage of edge cases, and test execution success rate evaluates the reliability of API test scripts (see the description and example for the \"diversity\" metric provided by the syllabus within the table in section 2.3.1).\nb) Is not correct. While accuracy and completeness are important, relying primarily on time efficiency does not fully evaluate coverage or test execution reliability.\nc) Is not correct. Precision and contextual fit are valuable but do not address diversity or thoroughly evaluate test execution success for API test scripts.\nd) Is not correct. Relevance and contextual fit are crucial, but without considering metrics like test execution success rate or accuracy, critical aspects of evaluation are missed."
 },
 {
  "id": "ai-a-18",
  "lo": "GenAI-2.3.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following techniques for evaluating and iteratively refining prompts is BEST suited for determining why an LLM consistently generates test cases with wrong expected results that contradict the input requirements, thereby providing insights to optimize the prompt and prevent similar errors?",
  "opts": [
   "Output analysis",
   "A/B testing of prompts",
   "Adjusting prompt length and specificity",
   "Integrating user feedback"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Output analysis examines LLM outputs for inaccuracies or inconsistencies. By classifying the wrong expected results that contradict the requirements, it reveals why the prompt misled the LLM and provides concrete insights for prompt refinement.\nb) Is not correct. A/B testing of prompts is better suited for comparing different prompt versions than for diagnosing the cause of wrong expected results.\nc) Is not correct. While adjusting the length and specificity of prompts can improve the quality of responses by adding or reducing context, it does not directly address the cause of wrong expected results.\nd) Is not correct. While using the insights gathered from testers about the usefulness and clarity of generated output can help refine prompts to better meet real-world testing needs, it does not directly address the cause of wrong expected results."
 },
 {
  "id": "ai-a-19",
  "lo": "GenAI-3.1.1",
  "k": "K1",
  "pts": 1,
  "q": "What is a hallucination in the context of LLM outputs?",
  "opts": [
   "A logical error where the LLM fails to follow a multi-step reasoning process accurately.",
   "A bias in the LLM output caused by the training data favoring certain perspectives.",
   "A generation of irrelevant or factually incorrect output by the LLM for a given task.",
   "A limitation of the LLM to understand non-English perspectives in test generation tasks."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This describes reasoning errors, not hallucinations.\nb) Is not correct. This described biases in AI output, not hallucinations.\nc) Is correct. Hallucinations occur when the LLM generates output that is factually incorrect or irrelevant to a given task. See the syllabus in section 3.1.1.\nd) Is not correct. This describes biases due to underrepresentation in training data, not hallucinations."
 },
 {
  "id": "ai-a-20",
  "lo": "GenAI-3.1.2",
  "k": "K3",
  "pts": 2,
  "q": "You are using Generative AI to create test cases for an e-commerce (e-shop) application. The following features have been explicitly mentioned in the project briefing:\n\n• cart management\n• discount code application\n• order confirmation email generation\n\nBased on these details, which of the following AI-generated test cases MOST LIKELY represents a hallucination?",
  "opts": [
   "Verify that a user can add multiple items to their cart and proceed to checkout.",
   "Verify that a user cannot apply an expired discount code during checkout.",
   "Verify that a user receives a confirmation email after successfully placing an order.",
   "Verify that a user can create a wishlist to save favorite items for later."
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Cart management is explicitly mentioned in the project briefing, making this test case relevant.\nb) Is not correct. Discount code application is explicitly mentioned in the project briefing, making this test case relevant.\nc) Is not correct. Order confirmation emails are explicitly mentioned in the project briefing, so this test case is valid.\nd) Is correct. Wishlist management is not mentioned in the project briefing, making this the most likely hallucinated test case."
 },
 {
  "id": "ai-a-21",
  "lo": "GenAI-3.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options refers to a benefit that is MOST directly associated with using clear and structured input data formats when working with LLMs for test tasks?",
  "opts": [
   "Helps reduce the effort to fine-tune the LLMs for test tasks.",
   "Helps LLMs generate less ambiguous outputs for test tasks.",
   "Helps LLMs generate more context-relevant outputs for test tasks.",
   "Helps LLMs generate more creative outputs for test tasks."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The effort to fine-tune LLMs for test tasks is associated with further training of these models on a targeted dataset, enabling them to learn the domain-specific knowledge and nuances needed to perform those test tasks. The use of clear and structured input data formats does not affect this effort.\nb) Is correct. When input data is presented in a clear and structured way, potential misunderstandings are minimized. Ambiguity often arises from unclear and poorly structured data.\nc) Is not correct. Context relevance is more dependent on providing the right contextual information rather than just using clear and structured input data formats.\nd) Is not correct. The use of clear and structured input data formats does not increase the creativity of LLMs in generating outputs. In particular, the use of these formats does not encourage novel responses, as it requires LLMs to generate responses that adhere to the specified formats."
 },
 {
  "id": "ai-a-22",
  "lo": "GenAI-3.1.4",
  "k": "K1",
  "pts": 1,
  "q": "Which strategy can help reduce variability in LLM outputs by narrowing the probability distribution during inference?",
  "opts": [
   "Increasing the learning rate.",
   "Lowering the temperature setting.",
   "Increasing the random seed.",
   "Lowering the random seed."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Learning rate is a setting (chosen before training begins) that controls the learning process of neural networks. This setting determines how much to change the model's weights during training. It is not related to inference variability. Increasing it can lead to faster convergence during training but does not affect the variability of outputs during inference.\nb) Is correct. Temperature is a parameter that controls the randomness of the output by acting on the probability distribution during inference. Lowering the temperature reduces randomness, leading to more consistent outputs.\nc) and d) are not correct. While setting a random seed can improve reproducibility, it does not in itself narrow the probability distribution during inference. Moreover, whether its value is high or low is irrelevant."
 },
 {
  "id": "ai-a-23",
  "lo": "GenAI-3.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about data privacy concerns related to using Generative AI for software testing is INCORRECT?",
  "opts": [
   "Generative AI can unintentionally expose sensitive data through its outputs.",
   "Generative AI tools may store and process sensitive data without explicit user consent, leading to misuse.",
   "Using Generative AI tools without adhering to data protection regulations, such as General Data Protection Regulation (GDPR), can lead to legal disputes.",
   "An LLM is likely to expose real sensitive data if it hallucinates while generating synthetic test data, regardless of the data it was trained on."
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. This is a privacy concern, as “Unintentional data exposure” relates to generative AI (GenAI) outputs revealing sensitive information accidentally.\nb) Is not correct. This is a privacy concern, as it involves the lack of control over how sensitive data is stored or processed.\nc) Is not correct. This is a privacy concern related to non-compliance with regulations such as the General Data Protection Regulation (GDPR), leading to legal risks.\nd) Is correct. An LLM does not expose real sensitive data if it hallucinates when generating synthetic test data, as long as it was not trained on real sensitive data. In this case hallucinations would be purely synthetic and based on patterns and structures the model learned during training. The LLM could unintentionally generate synthetic test data that matches real sensitive data (and this is definitely a concern) but it would not be exposing real sensitive data. However, this unintentional generation is very unlikely."
 },
 {
  "id": "ai-a-24",
  "lo": "GenAI-3.2.2",
  "k": "K2",
  "pts": 1,
  "q": "An attacker injects falsified test results into the training dataset of an LLM intended to recommend optimal test coverage strategies. What type of attack vector does this description BEST refer to?",
  "opts": [
   "Malicious code generation",
   "Context Manipulation",
   "Request manipulation",
   "Data poisoning"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Malicious code generation involves “manipulating an LLM to generate backdoors (e.g., external command calls) during use”, not injecting false data into training datasets.\nb) Is not correct. Context Manipulation involves “sending requests designed to extract confidential training data”, not injecting false data into training datasets.\nc) Is not correct. Request manipulation involves “introducing data that disrupts the AI’s output” during runtime use, not injecting false data into training datasets.\nd) Is correct. According to the syllabus in section 3.2.2, data poisoning involves “manipulating training data” with the specific example of “providing fake evaluations when rating the results of an AI-generated test report”. The question describes this attack vector: an attacker is injecting falsified test (execution) results into the training dataset, which directly manipulates the training data to compromise the LLM’s ability to accurately recommend optimal test coverage strategies."
 },
 {
  "id": "ai-a-25",
  "lo": "GenAI-3.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Match each type of attack vector against an LLM (1-4) with the corresponding example (A-D):\n\n1. Context Manipulation\n2. Request manipulation\n3. Data poisoning\n4. Malicious code generation\n\nA. An attacker maliciously modifies the data associated with traceability links between requirements and test cases into the dataset used for fine-tuning an LLM, compromising its accuracy in generating test cases from requirements.\nB. An attacker maliciously crafts and provides deceptive prompts that induce an LLM, fine-tuned to assist testers in automated test script generation, to produce vulnerable test scripts with hidden security flaws.\nC. An attacker maliciously provides large specially crafted prompts that induce an LLM, fine-tuned to assist testers in generating test cases, to accidentally reveal confidential API keys inherited from past test projects.\nD. An attacker maliciously submits carefully modified reference screenshots into a visual testing framework that uses an LLM for comparative visual analysis, to trick the LLM into systematically ignoring genuine UI issues during regression testing.",
  "opts": [
   "1C, 2D, 3A, 4B",
   "1B, 2D, 3A, 4C",
   "1D, 2C, 3B, 4A",
   "1C, 2B, 3D, 4A"
  ],
  "ans": [
   0
  ],
  "official": "Considering:\n• Context Manipulation is based on sending requests designed to extract confidential training data. (1C)\n• Request manipulation is based on introducing an image that disrupts the LLM output. (2D)\n• Data poisoning is based on manipulating recommendations through fake evaluations used in training. (3A)\n• Malicious code generation is based on manipulating a LLM to generate backdoors (e.g., external command calls) during use. (4B)\nThus:\na) Is correct.\nb) Is not correct.\nc) Is not correct.\nd) Is not correct."
 },
 {
  "id": "ai-a-26",
  "lo": "GenAI-3.2.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following strategies BEST addresses data privacy risks in the context of Generative AI-powered software testing?",
  "opts": [
   "Using multiple LLMs to evaluate and compare test results for improved accuracy.",
   "Replacing sensitive test data with an anonymized version of the same.",
   "Allowing unrestricted access to sensitive test data to improve Generative AI model training.",
   "Disabling encryption of sensitive test data to streamline data storage and transmission processes."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While evaluating outputs by comparing multiple LLMs is a useful practice, in this case it focuses on output quality in terms of accuracy without addressing data privacy risks.\nb) Is correct. Anonymization is an effective strategy to mitigate data privacy risks.\nc) Is not correct. Unrestricted access to sensitive data increases the risk of sensitive data breach.\nd) Is not correct. Disabling encryption of sensitive data weakens security and increases the risk of sensitive data theft."
 },
 {
  "id": "ai-a-27",
  "lo": "GenAI-3.3.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options about the impact of LLM usage on energy consumption and CO₂ emission is CORRECT?",
  "opts": [
   "Image generation tasks consume substantially more energy than text generation tasks, but produce fewer CO₂ emissions.",
   "Generative AI-powered searches consume significantly less energy than traditional web searches due to their optimized algorithms.",
   "Image generation tasks consume substantially more energy than text generation tasks due to their higher computational complexity.",
   "Text generation tasks consume very little energy, allowing them to be performed by millions of users without significant energy consumption."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Image generation is by far much more energy- and CO₂-intensive than text generation. Energy consumption and CO₂ emissions are typically correlated unless a key factor (like energy source differences) is specified.\nb) Is not correct. On the contrary, GenAI-powered searches consume considerably more energy than traditional web searches.\nc) Is correct. Image generation requires significantly more computational resources than text generation, making it much more energy intensive.\nd) Is not correct. The cumulative impact of text generation across millions of users is not negligible."
 },
 {
  "id": "ai-a-28",
  "lo": "GenAI-3.4.1",
  "k": "K1",
  "pts": 1,
  "q": "Which TWO of the following standards, or parts of them, are MOST relevant to the use of Generative AI in software testing?",
  "opts": [
   "ISO/IEC 25010:2023",
   "ISO/IEC 23053:2022",
   "ISO/IEC/IEEE 29119-2:2021",
   "ISO/IEC 42001:2023",
   "ISO/IEC/IEEE 29119-3:2021"
  ],
  "ans": [
   1,
   3
  ],
  "official": "a) Is not correct. ISO/IEC 25010:2023 is a standard (not mentioned in the syllabus, but mentioned in the CTFL syllabus) that defines a product quality model that relate to quality properties of ICT/software products. It does not address the use of GenAI in software testing.\nb) Is correct. ISO/IEC 23053:2022 is a standard (mentioned in section 3.4.1 of the syllabus) that provides a framework for data quality, transparency, and fault tolerance when using GenAI for testing.\nc) Is not correct. ISO/IEC/IEEE 29119-2:2021 is a part (volume) of the standard (not mentioned in the syllabus, but mentioned in the CTFL syllabus) that deals with test processes. It does not address the use of GenAI in software testing.\nd) Is correct. ISO/IEC 42001:2023 is a standard (mentioned in section 3.4.1 of the syllabus) that specifies requirements for managing AI-based systems within an organization, providing best practices for GenAI in software testing and promoting consistency and reliability.\ne) Is not correct. ISO/IEC/IEEE 29119-3:2021 is a part (volume) of the standard (not mentioned in the syllabus, but mentioned in the CTFL syllabus) that deals with test documentation. It does not address the use of GenAI in software testing."
 },
 {
  "id": "ai-a-29",
  "lo": "GenAI-4.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following components of an LLM-powered testing application is responsible for combining user input with structured and semantically similar data to prepare a prompt for the LLM?",
  "opts": [
   "Back-end",
   "Front-end",
   "Authentication component",
   "Post-processing component"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The back-end is responsible for retrieving data from relational and vector databases, combining it with user input, and preparing the prompt tailored for the LLM.\nb) Is not correct. The front-end serves as the user interface for submitting input, but it does not prepare the prompt for the LLM.\nc) Is not correct. The authentication component ensures secure access but is unrelated to data retrieval or prompt preparation.\nd) Is not correct. The post-processing component refines the output generated by the LLM but does not handle prompt preparation."
 },
 {
  "id": "ai-a-30",
  "lo": "GenAI-4.1.2",
  "k": "K2",
  "pts": 1,
  "q": "You are a tester working on a banking application that includes features such as user login, account management, and secure transactions. The system documentation, including API specifications and security requirements, is stored in a vector database, while historical test cases are stored in a relational database. Your task is to generate test cases using a Retrieval-Augmented Generation (RAG) framework to ensure alignment with the latest specifications and requirements.\n\nWhich of the following options represents the MOST appropriate use of the RAG framework in this scenario?",
  "opts": [
   "Submit a query specifying one function to be tested. The RAG framework will retrieve relevant specifications and requirements from the vector database, combine them with historical test cases, and automatically generate accurate and context-aware test cases through the LLM.",
   "Submit a query specifying all functions to be tested. The RAG framework will retrieve relevant specifications and requirements from the vector database, combine them with historical test cases, and automatically generate accurate and context-aware test cases through the LLM.",
   "Use the RAG framework to retrieve historical test cases from the relational database and security requirements from the vector database. Manually review the retrieved information before refining the query for the LLM to generate targeted test cases.",
   "Rely on the LLM’s internal training data to generate test cases while using the RAG framework or reference retrieval without directly integrating retrieved information into the generation process."
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. RAG automatically retrieves the relevant specifications and historical test-case chunks and feeds them to the LLM, which then generates accurate, context-aware test cases.\nb) Is not correct. RAG is better used when asked to retrieve specific targeted information from the vector database and not the whole dataset.\nc) Is not correct. Manually reviewing and refining the query adds unnecessary effort, which contradicts RAG’s design to automate retrieval and use retrieved data dynamically in the LLM’s response generation.\nd) Is not correct. Relying on the LLM’s internal data ignores RAG’s core capability of enhancing responses by integrating external, up-to-date information."
 },
 {
  "id": "ai-a-31",
  "lo": "GenAI-4.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options BEST describes the enhancements that autonomous and semi-autonomous LLM-powered agents bring to automating test processes?",
  "opts": [
   "They can enhance both efficiency and quality in automating test processes through a balanced use of single-agent and multi-agent systems.",
   "They can enhance quality in automating test processes by adding complex verification checks although at the expense of efficiency.",
   "They can enhance both efficiency and quality in automating test processes by leveraging their ability to operate with varying levels of human interaction.",
   "They can enhance both efficiency and quality in automating test processes while eliminating the need for verification within these test processes."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Autonomous and semi-autonomous agents can be implemented as single-agent and/or multi-agent systems to improve both efficiency and quality in test processes. However, the key enhancements that these agents bring refer to increased efficiency and quality in test processes due to their ability to balance autonomy with human oversight.\nb) Is not correct. While autonomous and semi-autonomous agents incorporate verifications to ensure quality, these verifications are also designed to be efficient. The use of automated checks actually aims to streamline the test processes and enhance quality without sacrificing efficiency (and vice versa) which, in turn, is also enhanced.\nc) Is correct. Autonomous agents increase efficiency by executing test tasks within the test processes with minimal human intervention and by using automated checks designed to be efficient. Semi-autonomous agents involve strategic human oversight, which ensures the quality of test results. These two types of agents allow implementing a balanced approach to achieve both efficiency and quality by leveraging their ability to operate with varying levels of human interaction.\nd) Is not correct. The complete elimination of verification is neither realistic nor desirable. Verification remains crucial even when using advanced technologies like autonomous and semi-autonomous LLM-powered agents."
 },
 {
  "id": "ai-a-32",
  "lo": "GenAI-4.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about fine-tuning language models for specific test tasks is INCORRECT?",
  "opts": [
   "Fine-tuning involves training a pre-trained model on task-specific data to enhance its performance and domain knowledge.",
   "Fine-tuning equips a language model with new capabilities by replacing its general knowledge with task-specific reasoning, ensuring the absence of overfitting.",
   "Fine-tuning modifies a pre-trained model’s parameters using a targeted dataset to adapt it for a specific domain or task.",
   "Fine-tuning requires high-quality, task-specific datasets to avoid biased or inaccurate results."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. This is a correct description of fine-tuning, which enhances a model’s performance in a specific domain through task-specific training.\nb) Is correct. This statement is incorrect because fine-tuning does not replace the model's general knowledge, and overfitting remains a potential challenge.\nc) Is not correct. This is a correct description, as fine-tuning involves parameter adjustment using targeted datasets.\nd) Is not correct. This is a correct description of the challenges associated with fine-tuning, as high-quality datasets are crucial for effective adaptation."
 },
 {
  "id": "ai-a-33",
  "lo": "GenAI-4.2.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following BEST describes the primary focus of Large Language Model Operations (LLMOps) when deploying and managing LLMs for test tasks?",
  "opts": [
   "Preventing reliance on Generative AI in test processes.",
   "Managing LLMs effectively across their lifecycle, including privacy, security, and cost considerations.",
   "Limiting LLM usage to chatbot-based testing solutions to reduce complexity.",
   "Fully automating all test tasks without requiring human oversight."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Large Language Model Operations (LLMOps) focuses on managing LLMs, not preventing their use.\nb) Is correct. LLMOps manages LLMs across their lifecycle, addressing privacy, security, and cost for testing.\nc) Is not correct. LLMOps applies to various applications, not just chatbot-based solutions.\nd) Is not correct. LLMOps does not aim to fully automate all test tasks or eliminate human oversight."
 },
 {
  "id": "ai-a-34",
  "lo": "GenAI-5.1.1",
  "k": "K1",
  "pts": 1,
  "q": "Which of the following statements about shadow AI is CORRECT?",
  "opts": [
   "Shadow AI enforces compliance with organizational data policies and general AI regulations.",
   "Shadow AI eliminates the need for clear licensing agreements in AI tools.",
   "Shadow AI reduces the risk of intellectual property disputes.",
   "Shadow AI may lead to unauthorized accesses to sensitive information."
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Using unapproved GenAI tools does not enforce organizational data policies.\nb) Is not correct. Shadow AI introduces risks related to unclear licensing agreements, which can lead to intellectual property disputes.\nc) Is not correct. Shadow AI increases, rather than reduces, the risk of intellectual property disputes.\nd) Is correct. Unapproved AI tools often lack robust security measures, increasing the risk of data breaches or unauthorized access."
 },
 {
  "id": "ai-a-35",
  "lo": "GenAI-5.1.2",
  "k": "K2",
  "pts": 1,
  "q": "What is a key aspect to consider when defining a Generative AI strategy for software testing?",
  "opts": [
   "Prepare training programs designed to ensure that team members obtain certifications specific to each LLM they use.",
   "Select LLMs that can be integrated appropriately with existing test environments and test tools.",
   "Ensure that as much input data as possible is available to increase the likelihood of obtaining effective LLM outputs.",
   "Collect standard supervised machine learning metrics to evaluate the effectiveness of LLM outputs."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While certifications for specific LLMs could be useful (and more available in the future), training programs should be designed to ensure that test team members have the technical skills necessary to use GenAI tools effectively.\nb) Is correct. Selecting LLMs that are compatible with existing test infrastructure and scalability requirements is a critical aspect of a GenAI strategy. Test tools and test environments are fundamental elements of test infrastructure.\nc) Is not correct. Data quality and structured, secure input are crucial for achieving reliable results with GenAI. It is necessary to have an adequate amount of high-quality input data (according to the test objectives), not as much data as possible.\nd) Is not correct. Section 5.1.2 states that a GenAI strategy for software testing must collect task-specific metrics to measure the effectiveness of LLM outputs. The metrics listed in section 2.3.1 (e.g., relevance, execution-success rate, time efficiency) are tailored to test tasks rather than borrowed wholesale from classical supervised-machine learning."
 },
 {
  "id": "ai-a-36",
  "lo": "GenAI-5.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes one of the key criteria to select an appropriate LLM for specific test tasks within a test organization?",
  "opts": [
   "A key selection criterion involves evaluating the LLM’s performance for the test tasks against the publicly available benchmarks for LLMs in code generation.",
   "A key selection criterion involves evaluating recurring costs such as those associated with the computational resources required to run the LLM.",
   "A key selection criterion involves evaluating the LLM against the publicly available community benchmarks to ensure full compatibility with them.",
   "A key selection criterion involves evaluating recurring costs such as those associated with a proof of concept aimed at demonstrating the suitability of an LLM for the test tasks."
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. A key selection criterion involves evaluating the model’s performance for the test tasks against the organization's benchmarks using metrics such as those presented in the syllabus itself (see the syllabus in section 5.1.3). The specified criterion may be relevant if the test tasks involve code generation. However, it is not applicable for other types of test tasks.\nb) Is correct. A key selection criterion involves evaluating recurring costs (see the syllabus in section 5.1.3), and this answer refers to a typical example of a recurring cost.\nc) Is not correct. Evaluating the LLM against the publicly available community benchmarks to ensure full compatibility with them is not one of the key criteria mentioned in the syllabus (in section 5.1.3) for selecting an appropriate LLM for specific test tasks.\nd) Is not correct. A key selection criterion involves evaluating recurring costs (see the syllabus in section 5.1.3), but this answer refers to a typical example of a non-recurring cost."
 },
 {
  "id": "ai-a-37",
  "lo": "GenAI-5.1.4",
  "k": "K1",
  "pts": 1,
  "q": "What are the key phases in the adoption of Generative AI in a test organization?",
  "opts": [
   "Discovery, initiation and usage definition, utilization and iteration",
   "Awareness, usage prioritization, performance monitoring",
   "Planning, experimentation, evaluation and refinement",
   "Training, testing, implementation, and scaling"
  ],
  "ans": [
   0
  ],
  "official": "The syllabus describes the following 3 key phases:\n• Discovery\n• Initiation and usage definition\n• Utilization and iteration\nThus:\na) Is correct: explicitly mentions all these 3 key phases.\nb) Is not correct: does not explicitly mention any of these 3 phases (only mentions some objectives and/or activities associated with these phases).\nc) Is not correct: does not explicitly mention any of these 3 phases (only mentions some objectives and/or activities associated with these phases).\nd) Is not correct: does not explicitly mention any of these 3 phases (only mentions some objectives and/or activities associated with these phases)."
 },
 {
  "id": "ai-a-38",
  "lo": "GenAI-5.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options BEST refers to an example of knowledge and/or skills required for testers to work effectively with LLMs in test processes?",
  "opts": [
   "Mastering techniques specifically aimed at preventing LLMs from hallucinating and incurring reasoning errors when performing specific test tasks.",
   "Selecting and implementing suitable test automation approaches, such as keyword-driven test automation, for automating test processes.",
   "Choosing the most appropriate LLM based on criteria such as its capability to be adapted or customized to perform specific test tasks.",
   "Ensuring the validation and test data used in the development of the LLMS are of the highest quality."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. Hallucinations in LLMs are intrinsic challenges with current AI technologies, and testers cannot prevent hallucinations and reasoning errors from occurring. Instead, testers should be able to (identify and) mitigate the risks of hallucinations and reasoning errors (and also biases) when testing with GenAI.\nb) Is not correct. While proficiency in test automation is valuable, it does not specifically address the integration of GenAI into test processes.\nc) Is correct. The syllabus names “assessing LLM capabilities” as a key competency. This naturally entails comparing candidate models and selecting the one that can be adapted or fine-tuned for particular test tasks. That is a direct example of knowledge/skills testers need to work effectively with LLMs.\nd) Is not correct. It refers to skills that are required for developing the LLMs such as AI researchers and data scientists, not testers using GenAI for test tasks. These testers focus on ensuring the quality of the test data they directly use when interacting with LLMs."
 },
 {
  "id": "ai-a-39",
  "lo": "GenAI-5.2.2",
  "k": "K1",
  "pts": 1,
  "q": "What is the BEST approach for cultivating skills within test teams to specifically support the adoption of Generative AI?",
  "opts": [
   "Rely mainly on external expert courses with hands-on practice, aiming to integrate AI into all daily test tasks at once.",
   "Encourage independent experimentation with various LLMs without following a structured process.",
   "Adopt a hands-on, gradual learning process supported by guided exercises, peer learning, and knowledge-sharing communities.",
   "Rely mainly on theoretical courses from external experts, aiming to gradually integrate AI into daily test tasks in line with actual learning."
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. While external expert courses with hands-on practice can be beneficial, mainly relying on them diminishes the importance of internal practice and community building. Moreover, integrating AI into all daily test tasks in a ‘big-bang’ fashion is not recommended.\nb) Is not correct. While experimentation is part of the learning process, independent experimentation without structure may not lead to consistent or effective skill development.\nc) Is correct. Focusing on developing practical skills through structured activities, peer learning, and knowledge-sharing communities is a recommended approach.\nd) Is not correct. Mainly relying on theoretical courses from external experts diminishes the importance of developing practical skills and know-how through sharing within the organization."
 },
 {
  "id": "ai-a-40",
  "lo": "GenAI-5.2.3",
  "k": "K1",
  "pts": 1,
  "q": "Which of the following answers BEST describes how the roles and responsibilities of testers and test managers within a test organization are impacted by the adoption of Generative AI for software testing?",
  "opts": [
   "Testers shift their focus from manually designing test cases to guiding and verifying AI-generated testware.",
   "Test managers shift their focus from managing test projects to understanding the inner working of Generative AI technologies.",
   "Testers shift their focus from manually designing test cases to overseeing AI-based test processes.",
   "Test managers shift their focus from relying on people to relying solely on Generative AI to boost productivity in test tasks."
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Testers evolve into AI-assisted testing specialists, refining prompts and verifying AI outputs.\nb) Is not correct. The responsibilities of the test managers are updated to include the development of an AI-based test strategy, AI-based risk management, and oversight of AI-based test processes. Thus, their focus is still on test management and not on understanding the (technically complex) inner workings of GenAI technologies.\nc) Is not correct. Testers do not shift their focus to overseeing AI-based test processes. This oversight is the responsibility of test managers.\nd) Is not correct. Test managers must balance human and AI capabilities to achieve efficient results."
 }
];
