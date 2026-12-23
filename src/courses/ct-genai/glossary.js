/* Short definitions in our own words, based on the CT-GenAI v1.1 syllabus. Every syllabus keyword has an entry. */
const G = `A/B testing of prompts|Comparing two or more versions of a prompt with the same metrics to see which one gives better results.
Acceptance criteria|The conditions that an implementation of a user story must meet to be accepted by stakeholders.
Accuracy|A metric that shows how correct the generated output is overall, for example compared with test cases written by experts.
AI chatbot|A program with a conversational interface that uses an LLM to answer questions and requests.
Autonomous agent|An LLM-powered agent that performs its tasks with minimal human intervention.
Bias|A tendency in LLM output to favor certain information, approaches or assumptions because of the data the model was trained on.
Classical machine learning|A data-driven kind of AI in which people prepare the data and select the features before a model is trained.
Constraints|The part of a structured prompt that states restrictions or special considerations.
Context|The part of a structured prompt that gives background, such as the test object and the functionality to be tested.
Context manipulation|An attack that sends requests designed to extract confidential training data, for example with very long prompts.
Context window|The amount of text, measured in tokens, that a language model can consider when it generates a response.
Data anonymization|Masking or replacing sensitive information with data that does not identify anyone.
Data minimization|Using only the data that is really necessary, and avoiding sensitive data unless it is legally permitted.
Data poisoning|An attack that manipulates the data used to train a model.
Data privacy|The protection of personal and sensitive information against use or disclosure that is not permitted.
Deep learning|Machine learning with neural networks that have multiple layers and learn features from data automatically.
Diversity|A metric that shows how well the output covers varied inputs and scenarios without repetition.
Embedding|A numerical vector that represents a token. Tokens with similar meaning or use have vectors that are close together.
Execution success rate|The proportion of generated test artefacts that run in the test environment as they are.
Feature|A measurable attribute of the input data that a machine learning model uses for training and prediction.
Few-shot prompting|A technique in which the prompt contains a few examples to guide the model.
Fine-tuning|Further training of a pre-trained model on a specific dataset to adapt it to a task or domain.
Foundation LLM|A general-purpose LLM trained on broad data. It usually needs adaptation for specific tasks.|base LLM
Generative AI|AI that uses trained models to create new content such as text, images or code.|GenAI
Generative pre-trained transformer|A deep learning model based on the transformer that is pre-trained on very large amounts of text to understand and generate text.|GPT
Hallucination|LLM output that is factually wrong or irrelevant for the given task.
Inference|The phase in which a trained model is used to generate output.
Input data|The part of a structured prompt with the material to work on, such as user stories, screenshots or test results.
Instruction|The part of a structured prompt that states the task to be performed.
Instruction-tuned LLM|A foundation LLM that was trained further to follow instructions.
Keyword-driven testing|A test automation approach in which predefined keywords represent common test steps.
Large language model|A model trained on very large text datasets that can understand and generate text similar to human language.|LLM
Large Language Model Operations|Practices and tools to deploy, monitor and maintain LLMs in production.|LLMOps
LLM-powered agent|An application that uses an LLM to reason and decide, and that can act by calling tools.
Machine learning|Techniques that let a system learn from data or experience.|ML
Malicious code generation|An attack that makes an LLM generate harmful code, such as a backdoor.
Meta prompting|A technique in which the LLM itself helps to create or improve the prompt.
Multimodal model|A model that can process more than one type of data, such as text, images and audio.|multimodal LLM
Natural language processing|Processing human language by computer, for example to interpret requirements.|NLP
Non-deterministic behavior|The property that the same input can lead to different output.
One-shot prompting|A technique in which the prompt contains exactly one example.
Orchestration|The coordination of several AI agents that work on a problem together.
Output analysis|Examining generated output for errors to learn how the prompt must be improved.
Output format|The part of a structured prompt that states the expected form of the answer.
Overfitting|A model fits its training data too closely and performs worse on new data.
Precision|A metric that shows how correct the output is for a specific objective.
Prompt|The natural language input that is given to a generative AI model to get a response.
Prompt chaining|A technique that splits a task into several prompts, where each result is checked and used in the next step.
Prompt engineering|Designing and refining prompts to get the desired output from an LLM.
Prompt pattern|A reusable template for effective prompts.
Pseudonymization|Replacing identifying data with substitutes, so that a person is not directly recognizable.
Random seed|A start value for the random number generator. Using the same value improves reproducibility.
Reasoning error|A mistake in logic by an LLM, for example in cause and effect, conditions or multi-step problems.
Reasoning LLM|An instruction-tuned LLM that was trained further for logical and multi-step problems.
Recall|A metric that shows how many of all relevant items the model has found.
Relevance and contextual fit|A metric that shows whether the output is applicable and suitable for the given context.
Request manipulation|An attack that introduces input data that disrupts the output of the AI, such as a misleading image.
Retrieval-augmented generation|A technique that retrieves relevant data from other sources and gives it to the LLM to generate a better answer.|RAG
Role|The part of a structured prompt that states the perspective the LLM should take, such as a test manager.
Security|The degree to which a system protects information and resists attacks.
Self-healing test|An automated test that adapts itself to small changes in the user interface or an API.
Semi-autonomous agent|An LLM-powered agent that works with regular human oversight.
Shadow AI|The use of AI tools in an organization without formal approval or oversight.
Small language model|A compact language model with fewer parameters that needs fewer resources than an LLM.|SLM
Symbolic AI|AI that uses symbols, rules and structured knowledge to mimic human decisions.
Synthetic test data|Artificially created data that resembles production data without exposing sensitive information.
System prompt|Instructions set for the whole conversation, usually hidden from the user, that define role, tone and limits of the LLM.
Temperature|A parameter that controls how random or creative the output of an LLM is.
Test case|A set of preconditions, inputs, actions, expected results and postconditions, developed from test conditions.
Test condition|An aspect of the test basis that is relevant to achieve specific test objectives.
Test data|Data that is needed to execute tests.
Test design|The activity that turns test conditions into test cases and other testware.
Test infrastructure|Everything that is needed to perform testing, such as test environments, test tools and office equipment.
Test oracle|A source used to determine the expected result of a test.
Test report|A document that summarizes test activities and their results.
Test script|A sequence of instructions to execute a test, usually in automated form.
Tokenization|Splitting text into smaller units, called tokens, that a language model can process.
Transformer|A neural network architecture that learns how tokens in a sequence relate to each other.
User prompt|The visible question or task that a user enters. It changes with each interaction.
Vector database|A database that stores embeddings and finds content with a similar meaning.
Vision-language model|A multimodal model that processes images and text together.|VLM
Vulnerability|A weakness in a system that could be used in an attack.
Zero-shot prompting|A technique in which the prompt contains no example. The model relies on what it already knows.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
