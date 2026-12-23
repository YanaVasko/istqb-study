export const SYLLABUS_SECTIONS = [
 {
  "ch": 1,
  "chTitle": "Introduction to Generative AI for Software Testing",
  "time": "100 min",
  "keywords": "",
  "domainKeywords": "AI chatbot, context window, deep learning, embedding, feature, foundation LLM, generative AI, generative pre-trained transformer, instruction-tuned LLM, large language model, machine learning, multimodal model, reasoning LLM, symbolic AI, tokenization, transformer",
  "sections": [
   {
    "id": "1.1",
    "title": "Generative AI Foundations and Key Concepts",
    "los": [
     "GenAI-1.1.1 (K1) Recall different types of AI: symbolic AI, classical machine learning, deep learning, and generative AI",
     "GenAI-1.1.2 (K2) Explain the basics of generative AI and large language models",
     "GenAI-1.1.3 (K2) Distinguish between foundation, instruction-tuned and reasoning LLMs",
     "GenAI-1.1.4 (K2) Write and execute a given prompt addressing a test task using a multimodal LLM model"
    ],
    "loAnswers": [
     {
      "id": "GenAI-1.1.1",
      "q": "Recall different types of AI: symbolic AI, classical machine learning, deep learning, and generative AI",
      "a": "Four types, from rules to creation:\n• **Symbolic AI:** symbols and logical rules that mimic human decisions.\n• **Classical machine learning:** learns from data, but people prepare the data and **select the features**.\n• **Deep learning:** neural networks that **learn the features themselves**.\n• **Generative AI:** uses deep learning to **create new content**, such as text, images or code."
     },
     {
      "id": "GenAI-1.1.2",
      "q": "Explain the basics of generative AI and large language models",
      "a": "An LLM is trained on very large text datasets and predicts the **next token**.\n• **Tokenization:** text is split into small units called tokens.\n• **Embeddings:** tokens become vectors; similar meanings are close together.\n• **Transformer:** the neural network that learns how tokens relate.\n• **Context window:** how much text, in tokens, the model can consider at once. Larger means more coherence but more computing time.\n\nOutput is **non-deterministic**: the same input can give different answers. Plausible is not the same as correct."
     },
     {
      "id": "GenAI-1.1.3",
      "q": "Distinguish between foundation, instruction-tuned and reasoning LLMs",
      "a": "Each type builds on the one before:\n• **Foundation LLM:** general purpose, trained on broad data, usually needs adaptation.\n• **Instruction-tuned LLM:** fine-tuned with prompt and response pairs, so it **follows instructions** well.\n• **Reasoning LLM:** trained further for **logic and multi-step problems**.\n\nTesting uses instruction-tuned and reasoning LLMs. Choose by how much reasoning the task needs."
     },
     {
      "id": "GenAI-1.1.4",
      "q": "Write and execute a given prompt addressing a test task using a multimodal LLM model",
      "a": "**Multimodal LLMs** process several kinds of data: text, images, sound and video. **Vision-language models** are a **subset** that combines images and text.\n\nIn testing you can give a screenshot or wireframe together with a user story or defect report. The model can then spot differences between expected results and what is on the screen, or create test cases from both."
     }
    ],
    "subsections": [
     {
      "id": "1.1 Intro",
      "title": "Introduction",
      "content": "Generative Artificial Intelligence (GenAI) is a branch of artificial intelligence that uses large, pre-trained models to generate human-like output, such as text, images, or code. Large language models (LLMs) are GenAI models that are pre-trained on large textual datasets, enabling them to determine context and produce relevant responses according to user prompts.\n\nKey concepts include tokenization (i.e. breaking text into units for efficient processing), context windows (limiting the amount of information considered at once to maintain relevance), and multimodal models (capable of processing multiple data types such as text, images, and audio for rich interactions). In software testing, these LLMs can support tasks such as reviewing and improving acceptance criteria, generating test cases or test scripts, identifying potential defects, analyzing defect patterns, generating synthetic test data, or supporting documentation generation, across the entire test process."
     },
     {
      "id": "1.1.1",
      "title": "AI Spectrum: Symbolic AI, Classical Machine Learning, Deep Learning, and Generative AI",
      "content": "Artificial Intelligence (AI) is a broad field that encompasses different types of technologies, each with its own unique way of solving problems, such as symbolic AI, classical machine learning, deep learning, and GenAI (among other technologies that are outside the scope of this syllabus):\n• Symbolic AI uses a rule-based system to mimic human decision-making. Essentially, symbolic AI represents knowledge using symbols and logical rules.\n• Classical machine learning is a data-driven approach that requires data preparation, feature selection and model training, and can be used for tasks such as defect categorization and predicting software problems.\n• Deep learning uses machine learning structures called neural networks to automatically learn features from data. Deep learning models can find patterns in very large and complex datasets, such as images, video, audio, or text, without the need for users to manually define features, though in practice, it may still require human involvement in tasks such as data annotation, model tuning, or result validation.\n• Generative AI uses deep learning techniques to create new content (text, images, code) by learning and mimicking patterns from its training data. Models such as LLMs can generate text, write code, and simulate reasoning or problem-solving within the scope of their training.\n\nIn summary, the field of AI has evolved in several directions, each with different strengths and limitations. The key advantage of using GenAI for software testing is that it uses pre-trained models that can be applied directly to test tasks without the need for an additional training phase, although this does come with some risks (see Section 3.1)."
     },
     {
      "id": "1.1.2",
      "title": "Basics of Generative AI and LLMs",
      "content": "Based on the generative pre-trained transformer deep learning model, LLMs are trained on very large datasets, including books, articles, and websites. Small language models (SLMs) are compact models with fewer parameters compared to large language models, designed to provide lightweight and focused GenAI solutions.\n\nLLMs can handle language nuances as well as generate coherent content. Two key concepts that help LLMs process and generate content are tokenization and embeddings. Tokenization and embeddings convert language into a numerical form that the model can process effectively.\n• Tokenization in language models is the process of breaking down text into smaller units called tokens. Tokens can be as small as a character or as large as a sub-word or word. When an LLM processes a sentence, it first tokenizes the input so that each token can be understood individually, while maintaining the overall context.\n• Embeddings are numerical representations of tokens that encode their semantic, syntactic, and contextual relationships in a format suitable for processing by generative AI models. Each token is transformed into a vector in a high-dimensional space, capturing nuanced information about its meaning and usage. Tokens with similar meanings or contextual roles have embeddings that are positioned closely together in this space. This proximity enables LLMs to understand word relationships, retain context, and generate coherent and contextually appropriate responses.\n\nLLMs utilize a neural network architecture known as the transformer model. Transformer models excel in language tasks by processing the context of extensive text sequences and learning how tokens relate to each other. During inference, LLMs predict the next token in a sequence, leveraging these learned relationships to generate coherent and contextually appropriate text. The transformer model can be used to generate new text that is statistically plausible, based on training data and the prompt. But plausible is not necessarily correct.\n\nLLMs exhibit non-deterministic behavior primarily due to the probabilistic nature of their inference mechanisms and hyperparameter settings. This inherent randomness can lead to variations in outputs even when the same input is provided multiple times.\n\nIn the realm of LLMs, the context window refers to the amount of preceding text, measured in tokens, that the model can consider when generating responses. A larger context window allows the model to maintain coherence over longer passages, for example when analyzing large test logs. However, increasing the number of tokens in the context window also increases the computational complexity and processing time required for the model to perform effectively."
     },
     {
      "id": "1.1.3",
      "title": "Foundation, Instruction-Tuned and Reasoning LLMs",
      "content": "Large Language Models are developed through progressively specialized training stages to enhance their effectiveness across a wide range of tasks. These stages give rise to three main categories: foundation LLMs, instruction-tuned LLMs, and reasoning LLMs.\n• **Foundation LLMs**: These are general-purpose models trained on vast and diverse datasets comprising text, code, images, and other modalities. Their extensive pretraining enables them to support various tasks across domains such as natural language processing, computer vision, and speech recognition. While powerful and flexible, foundation models typically require further adaptation to meet specific task requirements.\n• **Instruction-tuned LLMs**: Derived from foundation models, instruction-tuned LLMs are fine-tuned using datasets that pair prompts with expected responses. This stage enhances their alignment with human instructions, improving usability in real-world applications. The tuning process involves optimizing for task adherence, instruction following, and response coherence, thereby improving the model's ability to interpret and act on user intent effectively.\n• **Reasoning LLMs**: Reasoning models extend instruction-tuned models by emphasizing structured cognitive abilities such as logical inference, multi-step problem-solving, and chain-of-thought reasoning. These models are further trained or fine-tuned on carefully selected tasks that demand contextual understanding, intermediate reasoning steps, and synthesis of complex information. As a result, they are better suited for high-cognitive-load tasks, including those in technical domains.\n\nIn the context of GenAI applications for software testing, both instruction-tuned (sometimes referred to as non-reasoning) and reasoning LLMs are utilized. The selection depends on the complexity and reasoning demands of the specific testing task at hand."
     },
     {
      "id": "1.1.4",
      "title": "Multimodal LLMs and Vision-Language Models",
      "content": "Multimodal LLMs extend the traditional transformer model to process multiple data modalities, including text, images, sound, and video. These models are trained on large and diverse datasets that enable them to learn relationships between different types of data. To handle various modalities, tokenization is adapted for each data type — for example, images are converted into embeddings using vision-language models before being processed in the transformer model.\n\nVision-language models, a subset of multimodal LLMs, specifically integrate visual and textual information to perform tasks such as image captioning, visual question answering, and analyzing the consistency between textual and visual input.\n\nIn software testing, multimodal LLMs, especially LLMs augmented with vision-language models offer significant opportunities. They can analyze visual elements of applications, such as screenshots and GUI wireframes, along with associated textual descriptions, such as defect reports or user stories. This capability allows testers to identify discrepancies between expected results and actual visual elements on a screenshot. In addition, LLMs augmented with vision-language models can generate rich, realistic test cases that incorporate both textual data and visual cues, thereby increasing overall coverage."
     }
    ]
   },
   {
    "id": "1.2",
    "title": "Leveraging Generative AI in Software Testing: Core Principles",
    "los": [
     "GenAI-1.2.1 (K2) Give examples of key LLM capabilities for test tasks",
     "GenAI-1.2.2 (K2) Compare interaction models when using GenAI for software testing"
    ],
    "loAnswers": [
     {
      "id": "GenAI-1.2.1",
      "q": "Give examples of key LLM capabilities for test tasks",
      "a": "LLMs can help with: **requirements analysis** (ambiguities, gaps), **test cases**, **test oracles** (expected results), **test data**, **test automation** scripts, **test result analysis** and **testware** such as plans and reports.\n\nThey support the tester. They do not run all tests or replace human judgment."
     },
     {
      "id": "GenAI-1.2.2",
      "q": "Compare interaction models when using GenAI for software testing",
      "a": "• **AI chatbot:** a conversation. Good for quick feedback, questions, exploring ideas and onboarding. Easy to use for anyone.\n• **LLM-powered testing application:** the LLM is built in through an **API** for defined, often automated tasks. More customization and scalability.\n\nBoth need good prompts."
     }
    ],
    "subsections": [
     {
      "id": "1.2 Intro",
      "title": "Introduction",
      "content": "GenAI provides transformative capabilities in various test activities. LLMs excel at processing natural language and code, generating coherent text and code, answering questions, summarizing information, translating languages, and analyzing images in a multimodal context.\n\nTest professionals in all roles can leverage GenAI in two complementary ways: through GenAI chatbots that provide instant responses to queries, and through LLM-powered applications integrated into test tools."
     },
     {
      "id": "1.2.1",
      "title": "Key LLM Capabilities for Test Tasks",
      "content": "LLMs can interpret requirements, specifications, screenshots, code, test cases, and defect reports, making them tools for understanding and clarifying the information needed throughout the test process and generating elements of the testware. Below are some of the key LLM capabilities relevant to software testing:\n• **Requirements analysis and improvement**: LLMs can help analyze requirements, and other elements of the test basis, by identifying ambiguities, inconsistencies, or missing information. They can generate meaningful questions to help clarify requirements during discussions with stakeholders.\n• **Test case creation support**: LLMs can help generate test cases and suggest test objectives based on system requirements, user stories or any other elements of the test basis.\n• **Test oracle generation**: LLMs can help generate expected results.\n• **Test data generation**: LLMs can generate datasets, set boundary values, and create different combinations of test data.\n• **Test automation support**: LLMs can help generate test scripts from test case description and improve existing test scripts by suggesting changes and identifying appropriate test techniques.\n• **Test result analysis**: LLMs can help analyze test results by creating summaries and classifying anomalies based on severity and priority.\n• **Testware creation**: LLMs can help create various documents, including test plans, test reports and defect reports, and keep them updated as the project evolves.\n\nThese capabilities demonstrate how LLMs can impact various aspects of software testing through the whole test process."
     },
     {
      "id": "1.2.2",
      "title": "AI Chatbots and LLM-Powered Testing Applications for Software Testing",
      "content": "AI chatbots and LLM-powered testing applications can both assist testers, though they differ in functionality, flexibility, and integration approaches.\n\nAI Chatbots provide a user-friendly, conversational interface that enables testers to communicate directly with LLMs. This natural language interaction allows testers to input questions, commands, or prompts and receive immediate, contextually aware responses. Through techniques such as prompt chaining, testers can iteratively refine outputs, making chatbots particularly effective for routine tasks, exploratory testing, and even onboarding new testers by providing quick access to testing knowledge and practices. These AI chatbots are especially beneficial in scenarios requiring fast feedback, clarification of test concepts, or dynamic exploration of requirements and potential test cases. Their intuitive interface makes them accessible even to non-technical stakeholders, broadening the potential user base and encouraging wider adoption.\n\nLLM-Powered Testing Applications, in contrast, involve the integration of LLM capabilities via APIs to perform well-defined and often automated testing tasks. These applications offer greater customization and scalability, allowing organizations and tool vendors to embed generative AI into existing test frameworks. This enables the automation of repetitive or complex tasks, such as test case generation, defect analysis, or test data synthesis. In more advanced implementations, organizations can create AI agents specifically designed to perform certain testing roles (see section 4).\n\nRegardless of how the tester interacts with LLMs — whether through chatbots or integrated LLM-powered applications—successful implementation of generative AI in testing requires strong prompt engineering (see section 2). Carefully designed prompts and clear, specific instructions are essential to improve the likelihood that LLM-generated outputs are accurate, relevant, and aligned with testing objectives. This practice helps maximize the value derived from generative AI and enables more consistent, reliable support for a wide range of testing activities."
     }
    ]
   }
  ]
 },
 {
  "ch": 2,
  "chTitle": "Prompt Engineering for Effective Software Testing",
  "time": "365 min",
  "keywords": "acceptance criteria, test script, test case, test condition, test data, test design, test report",
  "domainKeywords": "few-shot prompting, meta prompting, natural language processing, one-shot prompting, prompt, prompt chaining, prompt engineering, system prompt, user prompt, zero-shot prompting",
  "sections": [
   {
    "id": "2.1",
    "title": "Effective Prompt Development",
    "los": [
     "GenAI-2.1.1 (K2) Give examples of the structure of prompts used in generative AI for software testing",
     "GenAI-2.1.2 (K2) Differentiate core prompting techniques for software testing",
     "GenAI-2.1.3 (K2) Distinguish between system prompts and user prompts"
    ],
    "loAnswers": [
     {
      "id": "GenAI-2.1.1",
      "q": "Give examples of the structure of prompts used in generative AI for software testing",
      "a": "A structured prompt has **six parts**:\n• **Role:** who the LLM should be.\n• **Context:** background, such as the test object.\n• **Instruction:** the task to do.\n• **Input data:** the material to work on, such as user stories or logs.\n• **Constraints:** restrictions to respect.\n• **Output format:** how the answer must look."
     },
     {
      "id": "GenAI-2.1.2",
      "q": "Differentiate core prompting techniques for software testing",
      "a": "• **Prompt chaining:** split a task into steps and check each result before the next prompt.\n• **Few-shot prompting:** give several examples. Zero-shot has none, one-shot has one.\n• **Meta prompting:** let the LLM write or improve the prompt together with you.\n\nYou can combine them."
     },
     {
      "id": "GenAI-2.1.3",
      "q": "Distinguish between system prompts and user prompts",
      "a": "• **System prompt:** set once by the developer or tester, usually hidden from the user. It fixes role, tone and rules for the **whole conversation**.\n• **User prompt:** the visible question or task, **different each time**.\n\nThe LLM answers by using both together."
     }
    ],
    "subsections": [
     {
      "id": "2.1 Intro",
      "title": "Introduction",
      "content": "Effective prompt design improves the chance that GenAI tools perform software test tasks accurately and efficiently and that testers obtain useful results from the LLMs. A structured prompt includes different components (see section 2.1.1). Each of these components contributes to the clarity and precision of a prompt that effectively communicates requirements and expectations to LLMs.\n\nVarious prompt engineering techniques enhance the effectiveness of prompts in software testing. Techniques such as prompt chaining, few-shot prompting, and meta prompting help address complex testing challenges (see section 2.1.2).\n\nThe combination of structured prompts (see section 2.1.1) with core prompting techniques is aimed at achieving good results when querying an LLM for software testing tasks (see section 2.1.3)."
     },
     {
      "id": "2.1.1",
      "title": "Structure of Prompts for Generative AI in Software Testing",
      "content": "A structured prompt for software testing typically includes six components:\n• **Role**: The role defines the perspective or persona that the GenAI model should take when generating a response. Specifying the role helps the LLM determine its responsibilities and adopt an appropriate tone or approach, such as acting as a tester, test manager, or test automation engineer.\n• **Context**: Context provides the background information that the GenAI model needs to determine the test conditions. This includes details about the test object, the specific functionality to be tested, and any relevant contextual information.\n• **Instruction**: Instructions are directives given to the GenAI that outline the specific task to be performed. Clear, imperative and concise instructions include a task description and any relevant requirements for the task.\n• **Input data**: Input data includes any information needed to perform the task, such as user stories, acceptance criteria, screenshots, code, existing test cases or output examples. Providing detailed and structured input data helps the LLM to generate more accurate and context-aware results.\n• **Constraints**: Constraints outline any restrictions or special considerations that the LLM should adhere to. Constraints help to specify how instructions should be applied to input data.\n• **Output format**: Output specifications denote the expected format, structure or characteristics of the response. These indicators help shape the output of the LLM.\n\nThese components form the basic structure of the prompt. This structure should be combined with the implementation of prompting techniques (see Section 2.1.2), depending on the task to be performed and the LLM to be used."
     },
     {
      "id": "2.1.2",
      "title": "Core Prompting Techniques for Software Testing",
      "content": "In recent years, many LLM prompting techniques have been proposed for different GenAI use cases. Among these, three core prompting techniques are commonly used for test tasks with GenAI in conjunction with the 6-component prompt structure described above (see section 2.1.1): prompt chaining, few-shot prompting, and meta prompting.\n• Prompt chaining involves breaking a task into a series of intermediate steps (multiple prompts). The result of each step is manually or automatically checked and refined before proceeding to the next step. This approach leads to greater accuracy as each response informs the next prompt. Prompt chaining is particularly useful in test processes where tasks are complicated and require decomposition into subtasks and systematic checking of intermediate LLM outputs. It also allows for dynamic interactions in test processes.\n• Few-shot prompting involves providing the LLM with examples in the prompt. While zero-shot prompting (no example) relies on the model's pre-existing knowledge to generate a response, one-shot prompting provides one example to demonstrate the expected result for a given input. Few-shot prompts contain more than one example (a few) to further consolidate the desired response behavior of the model.\n\nThis technique helps guide the model by providing a clear reference and ensuring that results are consistent and in line with expectations. Few-shot prompting is particularly effective for tasks where examples can illustrate the required behavior, allowing the model to generalize effectively and produce reliable results.\n• Meta prompting leverages the AI's ability to generate or refine its own prompts. In an iterative cycle, the LLM can generate prompts that can be evaluated and refined by the tester. This approach optimizes prompt quality by taking advantage of the LLM’s knowledge about optimized prompts. Meta prompting is especially beneficial when efficiency and prompt optimization are critical, as it reduces the manual effort required to design effective prompts. Another advantage of meta prompting is that if the tester is unsure how to craft an effective prompt, they can collaborate with the LLM to co-create it. This reflects a form of pairing with the GenAI tool where the tester and the AI work together interactively to achieve a shared goal. This concept of pairing highlights a new way of collaborating with AI tools, enhancing both productivity and learning not only in prompt engineering, but also in pair programming and pair testing.\n\nThese prompting techniques can be used effectively in combination to improve LLM outcomes (see section 2.2.5)."
     },
     {
      "id": "2.1.3",
      "title": "System Prompt and User Prompt",
      "content": "System prompts and user prompts serve different purposes in interactions with LLMs, each playing a distinct role in shaping the conversation. The system prompt is typically defined by the developer or tester, to guide the overall behavior of the LLM, and is not visible or editable by the chatbot’s user in most interfaces.\n\nA system prompt acts as a predefined command set that defines the LLM's behavior, personality, and operational parameters. Operational parameters determine how the LLM responds — for example, using a formal tone, keeping answers concise, respecting domain-specific rules or avoiding certain behavior. The system prompt sets the rules for the entire conversation. It may contain parts of a structured prompt such as the role, context and constraints.\n\nThe system prompt stays constant throughout the interaction session and establishes the fundamental framework for how the LLM should respond. For example, a system prompt might say: \"You are a professional software testing assistant. Always respond clearly, use formal language, and focus on ISTQB-aligned practices. Avoid speculation and cite testing principles when relevant.\" The user prompt, on the other hand, represents the actual input or question from the chatbot’s user. It changes with each interaction and can include specific instructions, questions, or tasks that the chatbot’s user wants the LLM to address. Unlike the system prompt, user prompts are directly visible and form the immediate context for each response.\n\nFor example, a user prompt might be: “List the key differences between black-box and white-box testing with examples.”\n\nTypical usage involves setting the system prompt once at the start of the conversation, then sending successive user prompts for each interaction. The LLM generates responses by considering both the unchanging system prompt and the current user prompt together. For effective implementation, system prompts should be clear and specific about the LLM's role and possible constraints. It may also contain context and general instructions, e.g. regarding the expected output.\n\nUser prompts must be focused and well-structured, including explicit instructions as well as additional relevant context and output format instructions."
     }
    ]
   },
   {
    "id": "2.2",
    "title": "Applying Prompt Engineering Techniques to Software Test Tasks",
    "los": [
     "GenAI-2.2.1 (K3) Apply generative AI to test analysis tasks",
     "GenAI-2.2.2 (K3) Apply generative AI to test design and test implementation tasks",
     "GenAI-2.2.3 (K3) Apply generative AI to automated regression testing",
     "GenAI-2.2.4 (K3) Apply generative AI to test monitoring and control task",
     "GenAI-2.2.5 (K3) Select and apply appropriate prompting techniques for a given context and test task"
    ],
    "loAnswers": [
     {
      "id": "GenAI-2.2.1",
      "q": "Apply generative AI to test analysis tasks",
      "a": "GenAI can help you to: find **defects in the test basis**, generate **test conditions**, **prioritize** them by risk, check **coverage** and suggest **test techniques**.\n\nTypical chain: generate conditions, check, prioritize, check, then analyze coverage. The quality of the input decides the quality of the output."
     },
     {
      "id": "GenAI-2.2.2",
      "q": "Apply generative AI to test design and test implementation tasks",
      "a": "GenAI can help to create **test cases**, **synthetic test data** that protects privacy, **test scripts** and a **test execution schedule**.\n\nFor Gherkin test cases, use **few-shot prompting** with examples, ask for Given/When/Then and tie the output to the acceptance criteria. Then check that each criterion is covered."
     },
     {
      "id": "GenAI-2.2.3",
      "q": "Apply generative AI to automated regression testing",
      "a": "GenAI can write **keyword-driven scripts**, do **impact analysis** to choose tests, **self-heal** scripts after small UI or API changes, and create **reports** and **defect reports**.\n\nFor report analysis, tell the LLM to compare expected and actual results, cluster similar issues and check against known anomalies. Always review the output according to risk."
     },
     {
      "id": "GenAI-2.2.4",
      "q": "Apply generative AI to test monitoring and control task",
      "a": "GenAI can help with:\n• **Monitoring:** analyze metrics and trends, warn about deviations.\n• **Control:** suggest new priorities, schedules and resources.\n• **Completion:** draft the report and lessons learned.\n• **Reporting:** dashboards plus **plain-language summaries** for stakeholders."
     },
     {
      "id": "GenAI-2.2.5",
      "q": "Select and apply appropriate prompting techniques for a given context and test task",
      "a": "Match the technique to the task:\n• **Prompt chaining:** complex work that needs precision and a human check at each step.\n• **Few-shot prompting:** repetitive work or a fixed output format, such as Gherkin.\n• **Meta prompting:** flexible or new tasks where you do not know the best prompt yet.\n\nCombining is allowed: meta prompt first, add examples, then split into steps."
     }
    ],
    "subsections": [
     {
      "id": "2.2 Intro",
      "title": "Introduction",
      "content": "Applying prompt engineering techniques to software testing enables GenAI to support test tasks such as test analysis, test design, test automation, test case prioritization, defect detection, coverage analysis, and test monitoring and test control. By using and combining techniques such as prompt chaining, few-shot prompting, and meta prompting, teams can tailor AI prompts to the specific test objectives, making outputs more precise, relevant, and effective. High-quality input is crucial for meaningful GenAI results."
     },
     {
      "id": "2.2.1",
      "title": "Test Analysis with Generative AI",
      "content": "GenAI can support test analysis tasks by generating and prioritizing test conditions, identifying defects in the test basis and providing coverage analysis. The input data includes requirements, user stories, technical specifications, GUI wireframes and other relevant information. The output consists of typical test analysis work products, such as prioritized test conditions (e.g., acceptance criteria). Here are some typical test analysis tasks that can be supported by GenAI:\n• **Identify potential defects in the test basis**: GenAI can help analyze the test basis for inconsistencies, ambiguities, or incomplete information that could lead to defects. By comparing similar requirement patterns or applying knowledge from previous defect reports, the LLM can flag potential anomalies and suggest improvements.\n• Generating test conditions based on the test basis, for example on requirements/user stories:\n\nLLMs can analyze requirements and user stories to generate test conditions. Using natural language processing, they can interpret the meaning of requirements and break them down into measurable, testable statements. This can help translate requirements into specific test conditions.\n• **Prioritize test conditions based on risk level**: With information on the risk likelihood and risk impact of failure for each test condition, an LLM can help prioritize test effort. By considering aspects such as regulatory compliance, user-facing features (e.g., login functionality or payment processing), and historical defect data, the LLM can recommend priority levels.\n• **Support coverage analysis**: By mapping requirements and user stories to test conditions, an LLM can perform coverage analysis to determine whether all aspects of the test basis are covered. This is particularly useful for projects with complex requirements, where gaps in coverage can lead to escaped defects.\n• **Suggest test techniques**: GenAI can suggest relevant test techniques (e.g., boundary value analysis, equivalence partitioning) based on the type of requirement or user story being tested. This can help testers apply the most effective test techniques for specific test conditions.\n\nThe quality and relevance of inputs provided to the LLM in relation to the task to be completed directly impact the accuracy and precision of the output generated by the LLM."
     },
     {
      "id": "2.2.2",
      "title": "Test Design and Test Implementation with Generative AI",
      "content": "As described in the CTFL syllabus, test design involves the elaboration and refinement of test conditions, which are then translated into test cases and other testware. Test implementation entails the creation or acquisition of the necessary testware to perform the tests.\n\nBoth manual tests and automated test scripts can be created, prioritized, and arranged within a test execution schedule with the support of GenAI. GenAI can significantly support this large group of test activities by assisting in the creation and evaluation of various testware, including test cases, test data, test scripts, and test environments.\n\nHere are some typical test design and test implementation tasks that can be supported by GenAI:\n• **Test case generation**: Natural language processing enables GenAI to create draft test cases based on functional and non-functional requirements. When prompted with suitable information, an LLM can suggest test preconditions and inputs, expected results, and coverage criteria, producing test cases that meet different test objectives, from basic functional verification to complex end-to-end testing.\n• **Test data synthesis**: GenAI can create representative, data privacy-preserving synthetic test data that resembles production data, covering extreme situations and varied test conditions. This synthetic test data can be used for functional and non-functional testing. AI-generated test data can be tailored to application requirements, simulating realistic scenarios without exposing sensitive information.\n• **Automated test script generation**: GenAI can generate manual test procedures and automated test scripts from structured test cases, interpreting test steps and translating them into code compatible with various test automation frameworks. These test scripts can be updated or extended based on new requirements.\n• **Test execution scheduling and prioritization**: GenAI can analyze test cases and their interdependencies, optimizing test execution schedules based on priority, associated risks, resource availability and test objectives."
     },
     {
      "id": "2.2.3",
      "title": "Automated Regression Testing with Generative AI",
      "content": "As each new iteration or release is completed, the number of regression test cases to be run often increases, making them ideal candidates for automation, particularly in Continuous Integration / Continuous Delivery (CI/CD) pipelines due to the high frequency of test execution. GenAI can streamline this process by assisting in the creation, maintenance, and optimization of automated regression test suites. By dynamically adapting to codebase changes and performing impact analysis, GenAI can identify which areas of the software are most likely to be affected by recent modifications, focusing regression test efforts where they are most needed.\n\nHere are some typical automated regression testing and test reporting activities that can be supported by GenAI prompting:\n• Automated test script implementation with keyword-driven automation: LLMs can be used to implement test scripts based on keyword-driven test automation frameworks, where pre-defined keywords represent common test steps. GenAI can map these keywords to specific test cases, generate test scripts and assist testers and test automation engineers in their work.\n• **Impact analysis and test optimization**: GenAI can be used to analyze code changes in order to identify high-risk areas, thereby enabling targeted regression testing where it is most needed.\n• **Self-healing and adaptive tests**: GenAI can be used to automatically adjust test scripts to handle minor UI or API changes, preventing unnecessary failures from small modifications and ensuring that test suites remain stable over time.\n• **Automated test reporting and insights**: GenAI enables the generation of detailed, timely available test reports with success metrics, failures, and key insights, providing stakeholders with dashboards that highlight testing trends and offer predictive insights on potential failure points.\n• **Enhanced defect reporting and root cause analysis**: GenAI can facilitate the automatic compilation of comprehensive defect reports with test logs, screenshots, and test environment data.\n\nThese activities can be applied to a variety of regression tests, including functional and non-functional regression tests. However, the testers must be aware that GenAI can make mistakes. The generated output must therefore be carefully checked, depending on the associated risk (see section 3). Furthermore, GenAI can assist end-to-end GUI and API-based automated regression tests, each with its distinctive challenges and solutions. GUI tests frequently become unstable due to recurrent changes to the user interface. GenAI can automatically adapt test scripts to handle changes like dynamic locators and modified interactions, reducing the need for manual intervention. API regression tests face challenges such as changing request/response formats, endpoints, and authentication. GenAI can adapt test scripts automatically to evolving API specifications and generate diverse test data, maintaining comprehensive coverage and reducing the need for manual updates."
     },
     {
      "id": "2.2.4",
      "title": "Test Monitoring and Test Control with Generative AI",
      "content": "Test monitoring tasks require the retrieval of large quantities of (sometimes unstructured) data, which are often already available in test management tools that GenAI can help analyze and synthesize. GenAI facilitates a number of test monitoring and test control tasks, including:\n• **Test monitoring and metrics analysis**: GenAI can facilitate the automation of test monitoring, as well as the analysis of trends to predict potential risks and alert teams of any deviations from the plan. This enables teams to remain informed and take action to maintain quality standards.\n• **Test control**: GenAI can assist with test control by providing insights for reprioritizing tests, adjusting test schedules, and reallocating resources as needed. This promotes that testing remains flexible and focused on high-priority areas.\n• **Test completion insights and continuous learning**: GenAI can assist by generating test completion reports, highlighting successes and lessons learned. This allows teams to refine test strategies and improve future test processes.\n• **Enhanced test metrics visualization and reporting**: GenAI can assist in the creation of dynamic dashboards and natural language summaries, ensuring that all stakeholders have access to the relevant metrics. This assistance provides the information needed to make quick decisions and gives a clear view of test progress."
     },
     {
      "id": "2.2.5",
      "title": "Choosing Prompting Techniques for Software Testing",
      "content": "The following list shows the suitability of the three prompting techniques mentioned in section 2.1.2 according to the characteristics of the test task.\n\n• **Prompt chaining**: Recommended for complex tasks requiring precision with human verification at each step. It breaks tasks into smaller steps, useful for test analysis, test design and test automation, where each test step is checked for functional correctness.\n• **Few-shot prompting**: Recommended for repetitive or specific/constrained output format tasks. It provides examples to GenAI for repetitive generation with a specific pattern, for example in Gherkin style test case (e.g., scenario-based), keyword-driven testing or test reporting with a specific output format.\n• **Meta prompting**: Recommended for flexible, dynamic tasks, useful for crafting prompts for new tasks. General description of the objective and the task to be performed, which guides the LLM in the creation of the prompt. Useful for all kinds of complex tasks such as test report analysis and anomaly detection.\n\nIt is even possible to use multiple techniques for a single use case. For example, meta prompting can be used to create an initial prompt. This generated prompt may contain examples that must be adapted and can be enhanced (few-shot prompting). Finally, it can be useful to divide the task into smaller subtasks to enable validation of the intermediate steps (prompt chaining)."
     }
    ]
   },
   {
    "id": "2.3",
    "title": "Evaluate Generative AI Results and Refine Prompts for Software Test Tasks",
    "los": [
     "GenAI-2.3.1 (K2) Understand the metrics for evaluating the results of generative AI on test tasks",
     "GenAI-2.3.2 (K2) Give examples of techniques for evaluating and iteratively refining prompts"
    ],
    "loAnswers": [
     {
      "id": "GenAI-2.3.1",
      "q": "Understand the metrics for evaluating the results of generative AI on test tasks",
      "a": "Learn what each metric answers:\n• **Accuracy:** is it correct overall?\n• **Precision:** is what it found right for the objective?\n• **Recall:** did it find everything relevant?\n• **Relevance and contextual fit:** does it suit this context?\n• **Diversity:** does it cover varied inputs without repetition?\n• **Execution success rate:** how much runs as is?\n• **Time efficiency:** how much time is saved?\n\nOutput varies, so measure on enough data."
     },
     {
      "id": "GenAI-2.3.2",
      "q": "Give examples of techniques for evaluating and iteratively refining prompts",
      "a": "• **Iterative modification:** change the prompt step by step.\n• **A/B testing:** compare prompt versions with set metrics.\n• **Output analysis:** study the errors to find **why** they happen.\n• **User feedback:** ask testers how useful and clear the output is.\n• **Length and specificity:** try more or less detail.\n\nShare good prompts in the team."
     }
    ],
    "subsections": [
     {
      "id": "2.3 Intro",
      "title": "Introduction",
      "content": "Evaluating the performance of GenAI in software testing requires a clear set of metrics to assess the quality, relevance, and effectiveness of the generated outputs. These metrics, whether general or task-specific, help optimize LLM prompting."
     },
     {
      "id": "2.3.1",
      "title": "Metrics for Evaluating the Results of Generative AI on Test Tasks",
      "content": "Several metrics can be used to evaluate the quality and efficiency of GenAI results on a test task:\n\n• **Accuracy**: Measures the overall correctness of the generated output against expert-written test cases, requirements, or other standards. Example: The degree to which the generated test cases cover all specified requirements.\n• **Precision**: Evaluates the correctness of the generated output with respect to a specific objective. Example: The degree to which the generated test cases correctly identify anomalies.\n• **Recall**: Measures the ability of a model to identify all relevant instances within a dataset. Example: The degree to which generated test cases cover valid and invalid equivalence partition of a data class.\n• **Relevance and Contextual Fit**: Determines whether the generated output is applicable and appropriate for a given context. Example: The degree to which the generated test cases are consistent with the test basis and integrate the domain-specific requirements.\n• **Diversity**: Enables a wide range of inputs and scenarios are covered, avoiding repetition. Example: The degree to which the generated test cases cover various user behaviors and to which they explore edge cases.\n• **Execution Success Rate**: Measures the proportion of generated test artefacts that can be executed successfully as is in the test environment. Example: Determining how many of the generated test scripts can be executed without syntax errors or output format issues in a test environment.\n• **Time Efficiency**: Evaluates the time saved compared to manual test efforts. Example: Time required by the AI to generate test cases versus the time a human would take to manually create equivalent tests.\n\nIn addition to these general metrics, task-specific metrics can be tailored to evaluate how well the GenAI supports specific test activities.\n\nTo evaluate these metrics effectively, testers may perform manual reviews or automate them e.g. by comparing the LLM output against a predefined reference. Given the non-deterministic nature of GenAI, the metrics must be based on statistically relevant data."
     },
     {
      "id": "2.3.2",
      "title": "Techniques for Evaluating and Iteratively Refining Prompts",
      "content": "Building on the metrics presented above, specific techniques for prompt evaluation and refinement are used to improve AI results:\n• **Iterative prompt modification**: Start with a base prompt and iteratively modify it based on actual results, gradually adding more context or adjusting wording (e.g., regarding terminology) to improve specificity and relevance.\n• **A/B testing of prompts**: Create multiple versions of prompts and evaluate which version produces better results based on predefined metrics. This approach helps determine which prompt phrasing or prompt structure produces the most accurate and relevant results.\n• **Output analysis**: Examine AI-generated output for inaccuracies or inconsistencies, e.g. with respect to test basis. Understanding the types of errors and inconsistencies can help refine prompts to avoid similar defects in future iterations.\n• **Integrate user feedback**: Gather input from testers about the usefulness and clarity of generated output, e.g. regarding the level of detail of generated tests. Analyze their insights and use them to refine prompts to better meet real-world testing needs.\n• **Adjust prompt length and specificity**: Experiment with different prompt lengths and levels of detail. Sometimes adding more context can improve the quality of the response. In other cases shorter prompts may yield better generalization.\n\nBy using these techniques, test teams can organize prompt evaluation and optimization sessions to ensure continuous improvement of GenAI prompts. Sharing practices across the test team or test organization not only helps standardize prompt techniques and maintain consistent quality but also promotes a culture of learning and iterative improvement. This collaborative approach contributes to the evolution of GenAI test methodologies by enabling test teams to build on collective insights, avoid repeated errors, and refine their use of GenAI tools more effectively over time, e.g. by sharing prompt libraries."
     }
    ]
   }
  ]
 },
 {
  "ch": 3,
  "chTitle": "Managing Risks of Generative AI in Software Testing",
  "time": "160 min",
  "keywords": "security, vulnerability, data privacy",
  "domainKeywords": "hallucination, temperature, reasoning error, bias, context manipulation",
  "sections": [
   {
    "id": "3.1",
    "title": "Hallucinations, Reasoning Errors and Biases",
    "los": [
     "GenAI-3.1.1 (K1) Recall the definitions of hallucinations, reasoning errors and biases in Generative AI systems",
     "GenAI-3.1.2 (K3) Identify hallucinations, reasoning errors and biases in LLM output",
     "GenAI-3.1.3 (K2) Summarize mitigation techniques for GenAI hallucinations, reasoning errors and biases in software test tasks",
     "GenAI-3.1.4 (K1) Recall mitigation techniques for non-deterministic behavior of LLMs"
    ],
    "loAnswers": [
     {
      "id": "GenAI-3.1.1",
      "q": "Recall the definitions of hallucinations, reasoning errors and biases in Generative AI systems",
      "a": "• **Hallucination:** output that is **factually wrong or irrelevant** to the task, such as a test for a criterion that does not exist.\n• **Reasoning error:** wrong **logic**, for example in cause and effect or in prioritization.\n• **Bias:** output that favors certain views because of the **training data**."
     },
     {
      "id": "GenAI-3.1.2",
      "q": "Identify hallucinations, reasoning errors and biases in LLM output",
      "a": "• **Hallucinations:** compare with requirements and documents, ask domain experts, check consistency.\n• **Reasoning errors:** review the logic, run the generated tests.\n• **Biases:** check that testware represents the strategy fairly, for example that non-functional tests are not missing.\n\nIn a question, look for something that is **not in the given information**."
     },
     {
      "id": "GenAI-3.1.3",
      "q": "Summarize mitigation techniques for GenAI hallucinations, reasoning errors and biases in software test tasks",
      "a": "Reduce the problems with: **complete context**, **smaller steps** (prompt chaining), **clear data formats**, **the right model** for the task, and **comparing results** from several models. RAG and fine-tuning help too."
     },
     {
      "id": "GenAI-3.1.4",
      "q": "Recall mitigation techniques for non-deterministic behavior of LLMs",
      "a": "• **Lower the temperature:** less randomness and more consistent output, but less creativity.\n• **Set a random seed:** the same random sequence is used again, which improves reproducibility.\n\nFull reproducibility cannot be guaranteed."
     }
    ],
    "subsections": [
     {
      "id": "3.1 Intro",
      "title": "Introduction",
      "content": "GenAI systems, especially LLMs, are prone to certain defects, including hallucinations, reasoning errors, and biases. These defects reduce the quality of GenAI output on test tasks, resulting in generated testware that fails to meet testers' expectations. These hallucinations, reasoning errors, and biases need to be identified by testers in the LLM output, and measures should be taken to mitigate these risks. The non-deterministic behavior of LLMs (see section 1.1.2) makes it difficult to fix these types of defects; they may appear to be fixed for one LLM output but reappear in another conversation with the same LLM."
     },
     {
      "id": "3.1.1",
      "title": "Hallucinations, Reasoning Errors and Biases in Generative AI",
      "content": "Hallucinations occur when an LLM generates output that appears factually incorrect or irrelevant to a given task. In software testing, hallucinations can manifest as LLMs creating fictitious or irrelevant test cases, generating incorrect or non-functioning test scripts, or suggesting test cases that verify non-existent acceptance criteria. This can mislead testers and compromise the validity of test outputs. Reasoning errors occur when LLMs misinterpret logical structures, such as cause-and-effect relationships, conditional logic, or step-by-step problem-solving processes, leading to incorrect conclusions. Unlike humans, LLMs lack true logical reasoning and rely on pattern matching, which can lead to faulty logic when performing tasks such as mathematical reasoning. Test planning and test case prioritization are examples of test tasks that require logical reasoning and where LLMs can make reasoning errors.\n\nLLM biases originates from the data on which the model was trained. These biases can lead to outputs that favor certain types of information, approaches, or assumptions. For example, LLMs trained primarily on English-language data may underrepresent non-English perspectives. In software testing, biases can influence LLM responses when, for instance, generating test data or refining acceptance criteria for test cases.\n\nThe hallucinations, reasoning errors and biases in GenAI output result from the nature of their training data and the inherent limitations of the transformer model (see section 1). Recognizing and addressing these challenges increases the quality of generative AI results in test processes."
     },
     {
      "id": "3.1.2",
      "title": "Identify Hallucinations, Reasoning Errors and Biases in LLM Output",
      "content": "Effective integration of GenAI systems into software testing requires the ability to detect hallucinations, reasoning errors and biases in LLM output. Depending on the type of problem, different approaches to detection can be applied. The following are common approaches that are applied through review or a combination of review and automated verification:\n\nHallucination detection:\n• **Cross-verification**: Compare AI-generated output with existing documentation, requirements, and known system behavior. Automated tools can help cross-reference the output with established data sources to flag discrepancies.\n• **Domain expertise consultation**: Engage subject matter experts to validate the accuracy of generated content. Their expertise is essential for capturing nuanced insights that automated systems might overlook.\n• **Consistency checks**: Verify that generated outputs are consistent with each other and with known information. Automated systems can help identify patterns and flag inconsistencies.\n\nReasoning error detection:\n• **Logical validation**: Evaluate the logical flow (e.g., the consistency, coherence, and structured reasoning within the generated text) of AI-generated content for coherence and correctness through review cycles. Automated tools can help, but complex cases may require human judgment.\n• **Output testing**: For example, running the generated test cases or test scripts against the test objects to verify the test results. This can be partially or fully automated, depending on the type of testware being generated.\n\nBias detection:\n• Reviewing whether generated testware (e.g., test code or synthetic test data) fairly and accurately represent the defined test strategy and coverage requirements.\n• Assessing biases related to test types, such as underrepresented non-functional tests in the generated output of the LLM.\n\nThe actual implementation of these detection methods will depend on the estimated risk level of hallucinations, reasoning errors or biases in the test task being performed with GenAI."
     },
     {
      "id": "3.1.3",
      "title": "Mitigation Techniques of GenAI Hallucinations, Reasoning Errors and Biases in Software Test Tasks",
      "content": "To minimize undesirable outcomes of GenAI in software testing, several strategies can be employed to reduce hallucinations, reasoning errors and biases. These problems are more likely to occur when prompts are not properly designed (see section 2) or when relevant contextual input data is lacking for a given test task. Key techniques for mitigating risks associated with AI hallucinations, reasoning errors and biases include:\n• **Provide complete context**: Ensure that the prompt contains all relevant information (see section 2.1.1), offering a comprehensive context to guide the AI in producing accurate results.\n• **Divide prompts into manageable segments**: Split complex prompts into smaller steps by using prompt chaining techniques (see section 2.1.2), systematically verifying each output before moving to the next. This step-by-step approach can help detect reasoning errors early in the generation process.\n• **Use clear, interpretable data formats**: Avoid formats that may be ambiguous or challenging for the GenAI to interpret. Structured, straightforward formats help the model focus on the essential aspects of the task.\n• **Select the appropriate GenAI model for the task**: Use an LLM specifically trained for the task at hand (see section 5.1.3).\n• **Compare results across models**: When appropriate, evaluating the prompt with several LLMs and comparing outputs helps detect output errors and select the most reliable results.\n\nsection 4 introduces two complementary techniques for improving LLM results: Retrieval-Augmented Generation and Fine-Tuning."
     },
     {
      "id": "3.1.4",
      "title": "Mitigation of Non-Deterministic Behavior of LLMs",
      "content": "The inherent non-deterministic behavior of LLMs can lead to variations in output, even when the same input is provided. This arises from the probabilistic sampling processes used during inference. Consequently, achieving consistent and reproducible results when using LLMs can be challenging, particularly for long outputs, which increases the risk of variability.\n\nWhile complete reproducibility cannot be guaranteed, certain strategies can help reduce variability:\n• **Adjusting LLM’s temperature parameter settings**: Lowering the temperature during response generation (inference) narrows the probability distribution, reducing randomness and resulting in more consistent outputs. However, this will also limit creativity and diversity in responses, making outputs more repetitive or overly deterministic.\n• **Setting random seeds**: Some LLM implementations allow setting a seed value for the random number generator, ensuring the same pseudo-random (i.e., deterministic random values) sequence is used, which improves reproducibility.\n\nReducing the risk of hallucinations and reasoning errors in LLM output involves addressing this non-deterministic behavior, e.g., by automating some aspects of output verification to ensure a structured and consistent evaluation process."
     }
    ]
   },
   {
    "id": "3.2",
    "title": "Data Privacy and Security Risks of Generative AI in Software Testing",
    "los": [
     "GenAI-3.2.1 (K2) Explain key data privacy and security risks associated with using generative AI in software testing",
     "GenAI-3.2.2 (K2) Give examples of data privacy and vulnerabilities in using Generative AI in software testing",
     "GenAI-3.2.3 (K2) Summarize mitigation strategies to protect data privacy and enhance security in Generative AI for software testing"
    ],
    "loAnswers": [
     {
      "id": "GenAI-3.2.1",
      "q": "Explain key data privacy and security risks associated with using generative AI in software testing",
      "a": "**Privacy:** unintentional exposure of data, no control over how data is used, breaking rules such as GDPR.\n**Security:** attacks on the test infrastructure, manipulation of the LLM, and malicious input data that misleads it."
     },
     {
      "id": "GenAI-3.2.2",
      "q": "Give examples of data privacy and vulnerabilities in using Generative AI in software testing",
      "a": "Four attack vectors:\n• **Context manipulation:** requests that extract confidential training data.\n• **Request manipulation:** input that disrupts the output, such as a misleading image.\n• **Data poisoning:** manipulated **training** data.\n• **Malicious code generation:** the LLM is made to create backdoors."
     },
     {
      "id": "GenAI-3.2.3",
      "q": "Summarize mitigation strategies to protect data privacy and enhance security in Generative AI for software testing",
      "a": "**Protect data:** minimize it, anonymize or pseudonymize it, encrypt it and control access, train people.\n**Protect the use:** review output, compare with another LLM, choose a secure environment, audit regularly and stay up to date.\n\nCombine several strategies."
     }
    ],
    "subsections": [
     {
      "id": "3.2 Intro",
      "title": "Introduction",
      "content": "GenAI in testing introduces risks related to data privacy and security due to the handling of sensitive information and potential vulnerabilities in LLM-powered test infrastructure. Robust data protection is essential to prevent breaches, unauthorized access, and exposure of confidential data."
     },
     {
      "id": "3.2.1",
      "title": "Data Privacy and Security Risks Associated with Using Generative AI",
      "content": "GenAI can process large amounts of data that may contain sensitive or personally identifiable information. This raises the following data privacy concerns:\n• **Unintentional data exposure**: GenAI models may generate outputs that accidentally reveal sensitive information.\n• **Lack of control over data usage**: GenAI tools may store and process sensitive data without explicit user consent or control. This can lead to potential misuse or unauthorized access.\n• **Compliance risks**: Using GenAI tools without complying with data protection regulations, such as the General Data Protection Regulation (GDPR, Regulation (EU) 2016/679), could lead to legal disputes.\n\nAdditionally, specific security risks arise when testing with GenAI, such as:\n• LLM-powered test infrastructure can be vulnerable to security attacks, such as data breaches or unauthorized access.\n• Malicious actors can exploit vulnerabilities in LLMs, like manipulative attacks (see section 3.2.2), to alter their behavior or extract sensitive information.\n• Attackers can intentionally introduce malicious input data to mislead LLMs and compromise their accuracy or security."
     },
     {
      "id": "3.2.2",
      "title": "Data Privacy and Vulnerabilities in Generative AI for Test Processes and Tools",
      "content": "The following list gives some examples of attack vectors in GenAI test processes and tools.\n\n• **Context Manipulation**: Sending requests designed to extract confidential training data. Example: Exceeding the LLM contextual window with long prompts to overload the AI’s memory could lead it to reveal random snippets of its training data and potentially expose sensitive information.\n• **Request manipulation**: Introducing data that disrupts the AI's output. Example: Images that lure the AI into a different context, thus provoking hallucinations on e.g., acceptance criteria.\n• **Data poisoning**: Manipulating training data. Example: Providing fake evaluations when rating the results of an AI-generated test report.\n• **Malicious code generation**: Manipulating an LLM to generate backdoors (e.g., external command calls) during use. Example: Generation of code to open a communication channel with a specific, malicious IP."
     },
     {
      "id": "3.2.3",
      "title": "Mitigation Strategies to Protect Data Privacy and Enhance Security in Testing with Generative AI",
      "content": "As GenAI becomes mainstream, and with the inherent risks involved, regulations and standards emerge to mitigate them (see section 3.4.1).\n\nData protection regulations like GDPR do not restrict the applications of GenAI explicitly but do provide safeguards that may limit what can be done, particularly regarding lawfulness and limitations on purposes of collection, processing, and storage of data.\n\nTo mitigate these risks, organizations should implement robust data privacy measures, including:\n• **Data minimization**: Avoiding the processing of sensitive data unless legally permitted and using only the necessary amount of non-sensitive data in testing with GenAI to reduce data privacy risks.\n• **Data anonymization and pseudonymization**: Masking or replacing sensitive information with non-identifiable data.\n• **Secure data storage and transmission**: Implementing strong encryption and access controls.\n• **Resources training**: Organizations should establish clear training programs and policies to ensure the responsible use of GenAI tools, promote ethical practices, and mitigate potential risks.\n\nAdditional mitigation strategies can be considered when implementing GenAI for testing:\n• **Systematic review of the generated output**: Human evaluation is essential for ensuring quality and accuracy of GenAI-powered test tasks.\n• **Evaluation by comparison with another LLM**: This involves using several LLMs on a given task to evaluate outputs by comparing their responses.\n• **Choice of a secure, operational environment**: Depending on the level of confidentiality required, organizations can opt for different secure solutions: Using a commercial, secure offering from an LLM provider, operating the LLM in a secure cloud or installing the LLM in the organization's infrastructure.\n• **Regular security audits and vulnerability assessments**: Identifying and addressing weaknesses in GenAI systems.\n• **Staying updated with security best practices**: Keeping up to date with the latest security guidelines and technologies.\n\nThe strategies are often complementary to each other and a combination of these is required to ensure data security while using GenAI. It is highly recommended to involve senior Security Engineers, Legal counsel, the Chief Technology Officer (CTO), or the Chief Information Security Officer (CISO), if present in the organization."
     }
    ]
   },
   {
    "id": "3.3",
    "title": "Energy Consumption and Environmental Impact of Generative AI in Software Testing",
    "los": [
     "GenAI-3.3.1 (K2) Explain the impact of task characteristics and model usage on the energy consumption of Generative AI in software testing"
    ],
    "loAnswers": [
     {
      "id": "GenAI-3.3.1",
      "q": "Explain the impact of task characteristics and model usage on the energy consumption of Generative AI in software testing",
      "a": "Energy use depends on the **complexity of the task** and the **computing resources**. Creating an image needs far more energy than creating text. One request looks small, but millions of them add up to significant CO₂.\n\nAvoid unnecessary requests."
     }
    ],
    "subsections": [
     {
      "id": "3.3 Intro",
      "title": "Introduction",
      "content": "Studies show that training and processing LLMs require intensive use of a large number of specialized computing resources. LLMs are made available as web-based services, and their use increases the load on devices, networks, and data centers, leading to higher energy consumption."
     },
     {
      "id": "3.3.1",
      "title": "The Impact of Using GenAI on Energy Consumption and CO₂ Emissions",
      "content": "The environmental impact of GenAI should not be underestimated, as energy consumption rises sharply as usage increases. The complexity of the task and the computational resources required influence energy consumption. For example, generating a single image using a powerful AI model can consume as much energy as fully charging a smartphone, while generating text consumes only a small percentage of a smartphone's charge.\n\nEven if it is hard to get accurate data on the environmental impact of GenAI, it is clear that these energy-intensive operations collectively contribute to significant CO₂ emissions. While a single search or text generation task may seem negligible, their cumulative effect across millions of users worldwide results in substantial environmental strain.\n\nAdopting best practices, such as limiting unnecessary model interactions, is critical to mitigating the environmental risks posed by GenAI."
     }
    ]
   },
   {
    "id": "3.4",
    "title": "AI Regulations, Standards, and Best Practice Frameworks",
    "los": [
     "GenAI-3.4.1 (K1) Recall examples of AI regulations, standards and best practice frameworks relevant to Generative AI in software testing"
    ],
    "loAnswers": [
     {
      "id": "GenAI-3.4.1",
      "q": "Recall examples of AI regulations, standards and best practice frameworks relevant to Generative AI in software testing",
      "a": "• **ISO/IEC 42001:2023** (standard): managing AI systems in an organization.\n• **ISO/IEC 23053:2022** (standard): framework for AI systems that use machine learning.\n• **EU AI Act** (regulation): law that classifies AI by **risk level**.\n• **NIST AI Risk Management Framework** (US framework): guidelines on fairness, transparency and security."
     }
    ],
    "subsections": [
     {
      "id": "3.4 Intro",
      "title": "Introduction",
      "content": "GenAI is transforming software testing by assisting testers in a variety of test tasks (see section 2). However, these opportunities also bring significant risks, such as reasoning errors, data privacy, vulnerabilities, and environmental impacts (see sections 3.1, 3.2, and 3.3). Addressing these risks should consider general regulations, standards, and best practice frameworks for AI."
     },
     {
      "id": "3.4.1",
      "title": "AI Regulations, Standards and Frameworks Relevant to GenAI in Software Testing",
      "content": "Below is an overview of key guidelines relevant to the use of GenAI in software testing:\n\n• **ISO/IEC 42001:2023** Information technology – Artificial intelligence – Management system (Standard). Specifies requirements for managing AI systems within an organization. In software testing: Promotes that GenAI in testing adheres to recommended practices, promoting consistency and reliability.\n• **ISO/IEC 23053:2022** Framework for Artificial Intelligence (AI) Systems Using Machine Learning (Standard). Provides a framework for AI lifecycle processes, emphasizing safety and transparency. In software testing: Provides a framework for data quality, transparency, and safety when using GenAI for testing.\n• **EU AI Act** (Regulation). Establishes a legal framework addressing AI risks, classifying applications by risk level. In software testing: Mandates compliance in transparency, accountability, and bias mitigation for GenAI used in testing.\n• **NIST AI Risk Management Framework (US)** (Framework). Offers guidelines for managing AI risks, focusing on fairness, transparency, and security. In software testing: Supports fairness and mitigates risks in GenAI, preventing biased test results.\n\nAs AI technologies and their regulatory landscapes continue to evolve, it is imperative for test organizations to stay updated on the development of regulations, standards, national laws, and best practice frameworks, such as those in this list."
     }
    ]
   }
  ]
 },
 {
  "ch": 4,
  "chTitle": "LLM-Powered Test Infrastructure for Software Testing",
  "time": "110 min",
  "keywords": "test infrastructure",
  "domainKeywords": "fine-tuning, LLM-powered agent, Large Language Model Operations, retrieval-augmented generation, vector database",
  "sections": [
   {
    "id": "4.1",
    "title": "Architectural Approaches for LLM-Powered Test Infrastructure",
    "los": [
     "GenAI-4.1.1 (K2) Explain key architectural components and concepts of LLM-powered test infrastructure",
     "GenAI-4.1.2 (K2) Summarize Retrieval-Augmented Generation",
     "GenAI-4.1.3 (K2) Explain the role and application of LLM-powered agents in automating test processes"
    ],
    "loAnswers": [
     {
      "id": "GenAI-4.1.1",
      "q": "Explain key architectural components and concepts of LLM-powered test infrastructure",
      "a": "• **Front-end:** where the tester types.\n• **Back-end:** authentication, data retrieval, **prompt preparation**, contact with the LLM and post-processing.\n• **LLM:** creates the answer; third-party through an API or in-house.\n• **Data sources:** relational databases for structured data, vector databases for search by meaning."
     },
     {
      "id": "GenAI-4.1.2",
      "q": "Summarize Retrieval-Augmented Generation",
      "a": "**RAG** adds your own data to the answer of an LLM.\n\n**Preparation:** split documents into chunks, clean them, create embeddings, store them in a vector database.\n**At runtime:** 1. **Retrieval** of chunks with a similar meaning. 2. **Generation** of an answer from these chunks and the knowledge of the model.\n\nThe model itself is not retrained."
     },
     {
      "id": "GenAI-4.1.3",
      "q": "Explain the role and application of LLM-powered agents in automating test processes",
      "a": "An **LLM-powered agent** can act: it calls functions known as **tools**.\n• **Autonomous:** minimal human intervention.\n• **Semi-autonomous:** regular human checks.\n• **Multi-agent:** specialized agents work together; coordinating them is **orchestration**.\n\nAgents can still hallucinate. Verify results automatically, or use semi-autonomous agents for critical tasks."
     }
    ],
    "subsections": [
     {
      "id": "4.1 Intro",
      "title": "Introduction",
      "content": "AI chatbots and LLM-powered test tools are two types of test infrastructures using LLMs. (see section 1.2.2).\n\nBeyond the basic architecture of an LLM-powered test infrastructure (see section 4.1.1), Retrieval-Augmented Generation (see section 4.1.2) and LLM-powered agent architectures (see section 4.1.3) extend the functionality and usefulness of using LLMs in software testing."
     },
     {
      "id": "4.1.1",
      "title": "Key Architectural Components and Concepts of LLM-Powered Test Infrastructure",
      "content": "An LLM-powered test infrastructure refers to a system that integrates an LLM into the test process to enhance automation, reasoning, and decision-making. Unlike a traditional AI chatbot, which primarily focuses on conversational interactions, an LLM-powered test tool is designed to support software testing by processing test-related queries, analyzing requirements, generating test cases, and evaluating outputs.\n\nThe typical architecture of an LLM-powered test infrastructure follows a multi-component design that facilitates secure and efficient interaction with the LLM. The architecture consists of front-end and back-end components, along with external data sources and an integrated LLM:\n• The front-end serves as the user interface where testers interact with the system by inputting queries or commands.\n• The back-end processes user input and manages critical functions such as authentication, data retrieval, prompt preparation, and interaction with the LLM.\n• The LLM, which may be hosted as a third-party service (accessed via API) or a custom in-house model, generates responses based on structured prompts.\n\nThis architecture goes beyond a traditional client-server model by incorporating intelligent processing components, such as LLMs and multi-source back ends:\n1. The LLM is not just a server but a smart processing component that interprets and reasons based on testware.\n2. Unlike rule-based chatbots that follow scripted responses, an LLM-powered test infrastructure generates test insights dynamically from context—such as requirements, code, or test results.\n3. The back end integrates multiple data sources, such as:\n   • Relational databases (for structured data used in testing, such as test cases).\n   • Vector databases (for semantic retrieval of related content using embeddings; see section 4.1.2).\n4. The back end enhances the LLM’s raw output through post-processing, ensuring its responses align with the test conditions of the test process before presenting them to the front-end."
     },
     {
      "id": "4.1.2",
      "title": "Retrieval-Augmented Generation",
      "content": "Retrieval-Augmented Generation (RAG) enhances LLMs by incorporating additional data sources into their response generation process, thereby increasing the relevance and accuracy of their outputs.\n\nRAG combines retrieval systems with language models to generate context-aware responses. During preprocessing, large documents are broken into smaller chunks (e.g., 256-512 tokens) to ensure focused retrieval and compatibility with the model context window. Each chunk is cleaned, processed, and encoded into a high-dimensional vector (embedding) using pre-trained models. These embeddings, which can be stored in vector databases, enable efficient similarity-based retrieval at runtime (inference). A user query is encoded, relevant chunks are retrieved based on semantic similarity, and these chunks are used as context for the language model to generate a grounded response.\n\nA relevant response is essentially an output generated by the language model that is deeply rooted in relevant, accurate, and contextually appropriate information gathered during the retrieval process. It promotes that the response is not only based on the model's pre-existing training but also enriched with precise data pertinent to the prompt. This synergy between retrieval and generation enhances the accuracy and relevance of the responses, making them more reliable and informative for the user. In the user prompt processing phase, a RAG system works through a two-step process:\n1. Retrieval: Given a user query, the system retrieves relevant information from the previously created vector databases. This retrieval is typically based on semantic similarity between the embeddings of the prompt and those of the chunks.\n2. Generation: The retrieved information is then fed to the LLM, which generates a response that combines its existing knowledge with the newly acquired data, resulting in more accurate and contextually appropriate output.\n\nRAG in software testing enables LLM-powered test infrastructure to access the company's enterprise data sources such as databases, documentation, and repositories to retrieve contextual information in real time, ensuring that test tasks such as test analysis or test design are aligned with the latest specifications, requirements, and existing test data."
     },
     {
      "id": "4.1.3",
      "title": "The Role of LLM-Powered Agents in Automating Test Processes",
      "content": "LLM-powered agents are specialized GenAI applications powered by LLMs and designed for semi-autonomous or autonomous processing of defined tasks. At their core, these agents rely on LLMs for natural language understanding and generation, complemented by the possibility to process instructions, retrieve context, and take intelligent actions.\n\nUnlike traditional AI chatbots that focus solely on question-response interactions, LLM-powered agents can perform tasks or \"act\" by invoking a predefined set of functions, commonly referred to as \"tools.\" This capability allows them to interact with and manipulate external systems, making them highly versatile in task execution. LLM-powered agents’ degree of autonomy can vary:\n• Autonomous agents operate independently, performing tasks with minimal human intervention using predefined rules, reinforcement learning, and adaptive feedback loops.\n• Semi-autonomous agents perform tasks with periodic human oversight to ensure that the output meets user-defined goals.\n\nMulti-agent architectures involve a collaborative system where several agents, each with specialized roles, communicate and coordinate to solve complex problems more efficiently than a single agent. This coordinated effort among multiple AI agents is known as \"orchestration\" where LLM-powered agents can automate test tasks by emulating human reasoning and decision making.\n\nIn modern testing tools, LLM-powered agents are often exposed to users through AI assistants integrated into the testing workflow. These assistants can automate test activities across the entire test lifecycle by transforming user stories or requirements into test artefacts. This includes performing test analysis, test design, test implementation, test execution, and test reporting in a semi-autonomous manner. This enables a continuous, end-to-end automation workflow that reduces manual effort and shortens feedback cycles, while shifting test automation from script-based execution to goal-driven, agent-based test automation.\n\nHowever, these agents suffer from the same problems of possible hallucinations, reasoning errors, and biases observed when using LLMs (see Section 3.1). These agents can produce incorrect or misleading results, which can weaken the reliability of automated test processes. These risks can be mitigated by implementing automated verification procedures for the agents’ results or using semi-autonomous agents for critical tasks."
     }
    ]
   },
   {
    "id": "4.2",
    "title": "Fine-Tuning and LLMOps: Operationalizing Generative AI for Software Testing",
    "los": [
     "GenAI-4.2.1 (K2) Explain the fine-tuning of language models for specific test tasks",
     "GenAI-4.2.2 (K2) Explain LLMOps and its role in deploying and managing LLMs for test tasks"
    ],
    "loAnswers": [
     {
      "id": "GenAI-4.2.1",
      "q": "Explain the fine-tuning of language models for specific test tasks",
      "a": "**Fine-tuning** trains a pre-trained model further on a **specific dataset**, so it learns your domain, terms and format. It works for LLMs and for smaller, cheaper **SLMs**.\n\nChallenges: high-quality data, **overfitting**, opacity (you cannot see why it decides something) and computing cost."
     },
     {
      "id": "GenAI-4.2.2",
      "q": "Explain LLMOps and its role in deploying and managing LLMs for test tasks",
      "a": "**LLMOps** is the set of practices and tools to deploy, monitor and maintain LLMs in production. Decisions depend on the approach:\n• **AI chatbot:** privacy, security and cost.\n• **Test tool with GenAI:** the same, plus the assurances of the vendor.\n• **In-house tool:** most control, but needs expertise, resources and own validation.\n\nApproaches can be combined."
     }
    ],
    "subsections": [
     {
      "id": "4.2 Intro",
      "title": "Introduction",
      "content": "Two key practices for operationalizing LLM-powered test infrastructure for testing include fine-tuning LLMs and managing the operational pipeline through LLMOps."
     },
     {
      "id": "4.2.1",
      "title": "Fine-Tuning LLMs for Test Tasks",
      "content": "Fine-tuning adapts a pre-trained Language Model (LM), such as an LLM or a Small Language Model (SLM, see section 1.1.2), to perform specific tasks or tailor it to particular domains. This involves further training the model on a targeted dataset, allowing it to learn domain-specific knowledge and nuances. By fine-tuning, the model's performance is enhanced for specialized applications, making it more accurate and relevant to the intended use case.\n\nIn practice, fine-tuning is suitable for equipping generic LLMs with specialized reasoning abilities relevant to a specific domain or to adopt a vocabulary unique to that field. Fine-tuning can also be applied to smaller models, known as SLMs which are less resource intensive. By fine-tuning an SLM, one can achieve higher performance levels for specific tasks without the same computational overhead required for LLMs. This comparison highlights the flexibility and efficiency in using both LLMs and SLMs based on the specific requirements of the task.\n\nFor example, in software testing, fine-tuning can enable an LLM or SLM to generate test cases from user stories in an output format specific to the organization's context. By training the model on the organization's user stories and corresponding test cases, the model aligns with the organization's specific test process and terminology.\n\nFine-tuning a GenAI model for software testing presents several challenges:\n• Avoid biased or inaccurate results by ensuring the use of high-quality, task-specific training datasets.\n• Mitigating overfitting (model becomes too specialized to the training data, negatively impacting its performance on new, unseen data) to maintain generalization across different scenarios.\n• Addressing opacity (lack of transparency in how an LLM makes its decisions or produces its outputs) in the model's reasoning, which complicates debugging and validation\n• Managing the significant computational resources required for the fine-tuning process (for LLMs)."
     },
     {
      "id": "4.2.2",
      "title": "LLMOps when Deploying and Managing LLMs for Software Testing",
      "content": "LLMOps, or Large Language Model Operations, refers to the set of practices, tools, and processes designed to streamline the development, deployment, and maintenance of LLMs in production environments.\n\nThe use of generative AI in an organization's test processes can be accomplished in a few different ways, which will influence the LLMOps decisions to be made. Here are three possible approaches:\n• **Using an AI chatbot**: The primary considerations for this approach include managing data privacy and security risks while optimizing cost. Organizations might use LLM-as-a-Service platforms if the necessary assurances are given or deploy in-house infrastructure using open-source licensed LLMs for greater control. A rigorous assessment of vendor assurances or internal capabilities is critical to mitigate data privacy and security risks (see section 3.2) and ensure operational efficiency.\n• **Using a test tool with generative AI capabilities**: This approach has similar considerations to AI chatbots, such as data privacy, security, and operational costs. In addition, organizations must evaluate the data security and performance assurances offered by the test tool provider. These test tools typically complement existing test processes, which require a thorough cost-benefit analysis and risk assessment.\n• **In-house development of a test tool based on generative AI**: This approach emphasizes comprehensive control of data privacy and security risks, as well as careful planning for AI resource utilization such as computational resources, data storage, and staff training.\n\nOrganizations must also establish structured processes for validating and maintaining developments specific to GenAI. Developing in-house solutions requires expertise in implementing and deploying an LLM-powered test infrastructure.\n\nThese approaches are not mutually exclusive since an organization might utilize an AI chatbot for some tasks while developing custom tools for others. Thus, they may be implemented simultaneously depending on the specific test activities involved. Furthermore, they can incorporate additional technologies, such as RAG and fine-tuning of LLMs/SLMs, to enhance the effectiveness and adaptability of the test processes with GenAI."
     }
    ]
   }
  ]
 },
 {
  "ch": 5,
  "chTitle": "Deploying and Integrating Generative AI in Test Organizations",
  "time": "80 min",
  "keywords": "",
  "domainKeywords": "shadow AI",
  "sections": [
   {
    "id": "5.1",
    "title": "Roadmap for the Adoption of Generative AI in Software Testing",
    "los": [
     "GenAI-5.1.1 (K1) Recall the risks of shadow AI",
     "GenAI-5.1.2 (K2) Explain the key aspects to consider when defining a Generative AI strategy for software testing",
     "GenAI-5.1.3 (K2) Summarize key criteria for selecting LLMs/SLMs for software test tasks in a given context",
     "GenAI-5.1.4 (K1) Recall key phases in the adoption of Generative AI in a test organization"
    ],
    "loAnswers": [
     {
      "id": "GenAI-5.1.1",
      "q": "Recall the risks of shadow AI",
      "a": "**Shadow AI** is the use of AI tools without approval from the organization. Risks: **data breaches**, **non-compliance** with rules, and **unclear intellectual property** because of vague licenses.\n\nA clear GenAI strategy helps to avoid it."
     },
     {
      "id": "GenAI-5.1.2",
      "q": "Explain the key aspects to consider when defining a Generative AI strategy for software testing",
      "a": "A strategy covers: **measurable objectives**, the **right LLM** that fits the existing infrastructure, **high-quality input data**, **training**, **metrics** for the results, and **rules** for sensitive data, transparency and review of generated testware."
     },
     {
      "id": "GenAI-5.1.3",
      "q": "Summarize key criteria for selecting LLMs/SLMs for software test tasks in a given context",
      "a": "Four criteria:\n• **Performance** on your own test tasks, against your own benchmarks.\n• **Fine-tuning potential** with domain data.\n• **Recurring cost**, such as licenses and operation.\n• **Community and support**, including documentation.\n\nPublic benchmarks rarely cover test tasks."
     },
     {
      "id": "GenAI-5.1.4",
      "q": "Recall key phases in the adoption of Generative AI in a test organization",
      "a": "1. **Discovery:** training, access to LLMs, first experiments.\n2. **Initiation and usage definition:** choose and prioritize use cases, evaluate infrastructure.\n3. **Utilization and iteration:** full integration, continuous monitoring and measurement.\n\nDifferent use cases can be in different phases at the same time."
     }
    ],
    "subsections": [
     {
      "id": "5.1 Intro",
      "title": "Introduction",
      "content": "A test strategy with GenAI must carefully consider key aspects such as the test objectives to be achieved, appropriate LLM selection, issues with the input data used for prompting, and compliance with AI standards and regulations. Based on this strategy, the organization can establish a roadmap and monitor progress in integrating GenAI into test processes."
     },
     {
      "id": "5.1.1",
      "title": "Risks of Shadow AI",
      "content": "Shadow AI can lead to risks regarding security, compliance, and data privacy:\n• **Information security and data privacy weaknesses**: Personal AI tools may lack robust security, leading to potential data breaches.\n• **Compliance and regulatory issues**: Using unapproved AI tools can lead to non-compliance with industry standards and regulations (See Section 3.4.1), potentially resulting in legal consequences.\n• **Vague intellectual property**: The use of AI tools with unclear licensing agreements can expose LLM users to intellectual property disputes, especially if copyrighted data is processed without proper authorization.\n\nA strategy and steps for integrating and deploying GenAI can help test organizations avoid the risk of shadow AI."
     },
     {
      "id": "5.1.2",
      "title": "Key Aspects of a Generative AI Strategy in Software Testing",
      "content": "To successfully implement a GenAI strategy in testing, organizations must carefully consider several key factors to ensure smooth integration and optimal results. This begins with defining measurable test objectives for GenAI, such as increasing test productivity, shortening test cycles, and improving test quality. Selecting the right LLMs is critical (see section 5.1.3) and should be aligned with these test objectives, while ensuring compatibility with existing test infrastructure and meeting system scalability requirements.\n\nData quality plays a critical role, as the effectiveness of LLM-powered testing depends on accurate, relevant input data, protected by robust security procedures. Maintaining high quality input data is therefore key to achieving results that can be trusted to be correct.\n\nComprehensive training programs should be provided to ensure that test teams have the technical and ethical skills necessary to use GenAI tools effectively. In addition to training, specific metrics should be collected to measure the effectiveness of GenAI results (See section 2.3.1).\n\nTo ensure compliance with regulatory standards and adherence to ethical guidelines, organizations should establish process guidelines for the use of GenAI, including rules for the use of sensitive data, transparency obligations (e.g., what was generated using GenAI), and quality gates with review of generated testware."
     },
     {
      "id": "5.1.3",
      "title": "Selecting LLMs/SLMs for Software Test Tasks",
      "content": "There is a wide range of LLMs/SLMs, each with different functional capabilities (e.g., multimodal input, reasoning capabilities), technical features (e.g., context window size), and licensing types (e.g., commercial vs. open source). While many benchmarks are available to evaluate LLMs/SLMs for tasks such as natural language processing, code generation, or image analysis, only a few are specifically focused on software test tasks. Therefore, selecting LLMs/SLMs for test tasks requires careful consideration of several key criteria:\n• **Model performance**: Evaluate the model’s performance for the targeted test tasks against the organization's benchmarks using metrics such as those presented in section 2.3.1.\n• **Fine-tuning potential**: Evaluate whether it is possible and useful to fine-tune the language model (LLM or SLM) with domain-specific data to improve performance for a given use case, increasing accuracy and relevance in specialized contexts.\n• **Recurring cost**: Consider the recurring costs of using the LLM/SLM, including licensing fees and operational expenses, to ensure that it fits within the organization's budget for the targeted test tasks.\n• **Community and support**: Choose models with active community support and detailed documentation to aid in implementation and troubleshooting.\n\nBy carefully evaluating these criteria, test organizations can select one or more LLMs/SLMs that meets their specific needs and organizational constraints."
     },
     {
      "id": "5.1.4",
      "title": "Phases when Adopting Generative AI in Software Testing",
      "content": "Adopting GenAI within a test organization involves three key phases:\n1. Discovery: The first phase focuses on awareness and capability building. Activities include training test teams on GenAI concepts, providing access to LLMs/SLMs, and experimenting with initial use cases to familiarize testers with GenAI and build confidence.\n2. Initiation and usage definition: Once the basic understanding is established, the second phase focuses on identifying and prioritizing practical use cases for GenAI in software testing. This phase includes evaluating LLM-powered test infrastructure, developing expertise, and ensuring alignment with the organization's needs (see the CTFL syllabus section 6).\n3. Utilization and iteration: At this advanced phase, organizations fully integrate GenAI into their test processes. Continuous monitoring of the progress of GenAI for software testing and related tools is in place, as well as measurement and management of the transformation to ensure sustainable benefits and scalability.\n\nThese phases can run in parallel for different use cases. For example, test report analysis may be further along the roadmap while test automation is in the early phases. It’s also important to recognize and address early concerns such as fear of job displacement, which can impact adoption and team morale."
     }
    ]
   },
   {
    "id": "5.2",
    "title": "Manage Change when Adopting Generative AI for Software Testing",
    "los": [
     "GenAI-5.2.1 (K2) Explain the essential skills and knowledge areas required for testers to work effectively with generative AI in test processes",
     "GenAI-5.2.2 (K1) Recall strategies for cultivating AI skills within test teams to support the adoption of Generative AI in test activities",
     "GenAI-5.2.3 (K1) Recognize how test processes and responsibilities shift within a test organization when adopting Generative AI"
    ],
    "loAnswers": [
     {
      "id": "GenAI-5.2.1",
      "q": "Explain the essential skills and knowledge areas required for testers to work effectively with generative AI in test processes",
      "a": "Testers need: **prompt engineering**, understanding of **context windows**, methods to **review** AI output, knowledge of **risks** and how to reduce them, **data security**, and choosing a model of the **right size**. All this is combined with domain and test expertise."
     },
     {
      "id": "GenAI-5.2.2",
      "q": "Recall strategies for cultivating AI skills within test teams to support the adoption of Generative AI in test activities",
      "a": "Learn by doing: practice with various models, structured learning paths, **guided exercises**, **peer learning** and gradual use in daily work. **Communities of practice** share prompt patterns and lessons learned."
     },
     {
      "id": "GenAI-5.2.3",
      "q": "Recognize how test processes and responsibilities shift within a test organization when adopting Generative AI",
      "a": "• **Testers** move from designing and running tests to **guiding and verifying** AI-generated testware, refining prompts and maintaining prompt libraries.\n• **Test managers** add AI-based strategy, risk management, governance and **oversight of AI-based test processes**, and lead teams of people and AI agents."
     }
    ],
    "subsections": [
     {
      "id": "5.2 Intro",
      "title": "Introduction",
      "content": "Successful implementation of GenAI in a test organization requires a structured approach to change management processes. Key aspects include building essential GenAI skills and evolving traditional testing roles to embrace AI-enabled test processes. The transformation involves both technical skills and organizational aspects."
     },
     {
      "id": "5.2.1",
      "title": "Essential Skills and Knowledge for Testing with Generative AI",
      "content": "Successful integration of GenAI into testing requires mastering prompt engineering techniques, understanding model context windows, and developing test review methods. Testers must combine domain and test expertise with AI skills to evaluate LLM-driven testing in tasks such as test case generation, defect report analysis, and test data generation.\n\nKey competencies include assessing LLM capabilities, understanding prompt refinement techniques, and evaluation of AI-generated testware. Essential knowledge includes understanding the inherent risks of GenAI, along with awareness of common mitigation strategies. Testers should understand the data security implications of sharing testware with LLMs, implement proper data sanitization (removing or masking sensitive, personal, or confidential information), and follow data privacy-preserving prompt engineering practices. Environmental considerations include optimizing model selection and usage patterns to reduce computational overhead, selecting right-sized models for test tasks, and balancing the benefits of GenAI automation with the impact on cost and energy consumption."
     },
     {
      "id": "5.2.2",
      "title": "Building Generative AI Capabilities in Test Teams",
      "content": "A hands-on approach is essential to strategically train test teams in GenAI for testing. This includes practicing with various LLMs/SLMs, following structured learning paths, and gradually developing know-how through sharing within the organization. The focus of training is on developing practical skills through guided exercises, peer learning, and the gradual integration of AI into daily test tasks. Test team members progress from mastering basic prompt creation to using more focused techniques, such as test-specific prompts. A prompt pattern is a reusable template for crafting effective prompts to guide GenAI toward consistent and reliable outputs. Internal communities of practice support ongoing knowledge sharing, with regular meetings to highlight successful GenAI applications, discuss challenges, and refine best practices. These communities promote continuous improvement by sharing prompt pattern libraries and documenting lessons learned from GenAI for test implementations across projects and domains."
     },
     {
      "id": "5.2.3",
      "title": "Evolving Test Processes in AI-Enabled Test Organizations",
      "content": "The integration of GenAI transforms the traditional test processes of testers and test managers within test organizations.\n\nTesters evolve from test design and test execution specialists to AI-assisted test specialists, combining their expertise in test techniques with skills to guide and verify AI-generated testware. Their test tasks expand to include review of the overall AI-based output, prompt refinement, and maintenance of test-specific prompt libraries.\n\nThe responsibilities of test managers are updated to include the development of an AI-based test strategy, AI-based risk management, and monitoring and control of AI-based test processes. Test managers focus on balancing human and AI capabilities, establishing AI governance frameworks for use cases, and ensuring that their test teams maintain both traditional testing competencies and AI literacy. Test managers will not only lead human testers but also coordinate with GenAI-powered test agents, requiring new management skills for overseeing hybrid teams of people and GenAI tools."
     }
    ]
   }
  ]
 }
];
