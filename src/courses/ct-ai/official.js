/* Official ISTQB sample exam questions, answers and rationales for CT-AI v2.0.
   Source: istqb.org, Sample Exam set A v2.2 (20 July 2026) and its answer document.
   © International Software Testing Qualifications Board (ISTQB®). Extracts for non-commercial use, source acknowledged.
   Wording is unchanged; layout (line breaks, tables) is adapted for the app. The three drag-and-drop demo items have no answer options and are left out. */
export const SAMPLE_A = [
 {
  "id": "ctai-a-01",
  "lo": "AI-1.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST highlights the difference between conventional and AI-based systems?",
  "opts": [
   "AI-based systems tend to learn from patterns in data and can adapt to new scenarios, while conventional systems follow predefined rules and produce consistent outputs for the same inputs",
   "AI-based systems tend to be faster than conventional systems because they do not rely on explicit programming, while conventional systems are slower due to rigid rule-based processing",
   "AI-based systems tend to be deterministic and explainable, while conventional systems are probabilistic and often difficult to interpret",
   "AI-based systems tend to be more suitable for critical tasks where explainability is crucial, while conventional systems are better at handling complex tasks in unregulated areas"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This correctly differentiates AI-based systems from conventional systems. AI-based/ML systems learn patterns in the data, and many can adapt through self-learning, while conventional systems use predefined logic and produce predictable outputs. Note: this does not apply to rule-based expert systems.\nb) Is not correct. While AI-based systems can sometimes process data faster, this is not always the case, and their advantage lies more in adaptability and handling complexity than in speed.\nc) Is not correct. This reverses the characteristics of the two types of systems. AI-based systems are probabilistic and less explainable, while conventional systems are deterministic and more straightforward to interpret.\nd) Is not correct. Conventional systems are more suitable for critical tasks where being able to explain results is important, AI-based systems typically have poor transparency and explainability and so are more appropriate for use in unregulated areas. Also, AI-based systems are often more appropriate for more complex problems."
 },
 {
  "id": "ctai-a-02",
  "lo": "AI-1.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which TWO of the following statements BEST distinguish between narrow AI, general AI, and super AI?",
  "opts": [
   "Narrow AI is self-learning, general AI focuses on solving specialized problems, and super AI is limited to tasks defined during its development",
   "Narrow AI operates independently of human input, general AI is used only in advanced robotics, and super AI improves human decision-making in specialized fields",
   "Narrow AI performs specific tasks efficiently, general AI can handle a wide range of intellectual tasks like a human, and super AI surpasses human intelligence",
   "Narrow AI is task-specific, general AI is a concept with limited real-world applications, and super AI describes cutting-edge generative AI models",
   "Narrow AI is the current state of AI, achievement of general AI is uncertain, but once general AI is achieved, super AI is likely to happen"
  ],
  "ans": [
   2,
   4
  ],
  "official": "a) Is not correct. Narrow AI is not self-learning in all cases; it is task specific. General AI is not limited to specialized problems, and super AI is not limited to pre-defined tasks.\nb) Is not correct. Narrow AI does not operate independently of human input, general AI is not exclusive to robotics, and super AI does not merely enhance human decision-making but hypothetically surpasses human intelligence entirely.\nc) Is correct. This accurately differentiates the three types of AI, highlighting narrow AI's task-specific nature, general AI's human-like versatility, and super AI's hypothetical nature and superior capabilities.\nd) Is not correct. While narrow AI is correctly identified as task specific, general AI, if achieved, would have many real-world applications. Additionally, it is unclear what relationship super AI would have with generative AI models.\ne) Is correct. All AI today is narrow AI. When general AI will be achieved is not clear. Once we have general AI then given the availability of knowledge on the internet, it is almost certain that super AI will be achieved."
 },
 {
  "id": "ctai-a-03",
  "lo": "AI-1.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes the relationship between AI, ML, and DL?",
  "opts": [
   "ML is a subset of AI, and DL is a further subset of ML, representing a hierarchy of specialized technologies",
   "DL is the foundational technology, and both ML and AI are specialized applications built upon its principles.",
   "DL and ML are essentially interchangeable terms, while AI represents a separate approach to problem-solving",
   "AI encompasses both ML and DL as distinct but important methodologies, working in parallel to solve complex problems"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. AI is the broadest term. It refers to the general concept of creating machines that can perform tasks that typically require human intelligence. This includes a wide range of approaches and techniques, not just machine learning. ML is a subset of AI. It's a specific approach to achieving AI where machines are given the ability to learn from data without being explicitly programmed. Instead of writing specific rules for every situation, ML algorithms learn patterns and make predictions based on the data. DL is a subset of machine learning. It's a specialized type of ML that utilizes artificial neural networks with multiple layers (hence \"deep\").\nb) Is not correct. AI and ML existed as concepts and fields of study long before deep learning became prominent. Deep learning is a relatively recent advancement within the broader fields of machine learning and AI.\nc) Is not correct. DL and ML are not interchangeable. DL is a specific type of ML. Also, AI doesn't represent a \"separate approach\" - ML and DL are approaches to implementing AI.\nd) Is not correct. While it's true AI encompasses ML and DL, \"working in parallel\" is not a valid way to describe their relationship. DL is a type of ML, not a parallel methodology at the same level that can run in parallel."
 },
 {
  "id": "ctai-a-04",
  "lo": "AI-1.1.4",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST explains generative AI?",
  "opts": [
   "It is designed to analyze and understand existing data, such as text or images, allowing machines to categorize information and extract key insights",
   "It creates new content, such as text, images, or audio, by learning patterns from training data and generating outputs similar in nature",
   "It focuses mainly on improving existing content, such as text, images, or audio, by optimizing it for classification or prediction tasks",
   "It creates models that are limited to generating text and images and cannot be used for creative tasks like drug discovery or data simulation"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. It describes analysis and understanding, which are not capabilities of GenAI, and does not focus on the generative aspect of generative AI.\nb) Is correct. This accurately describes generative AI, highlighting its ability to create new content based on learned patterns in training data.\nc) Is not correct. Generative AI focuses on creating new content rather than improving existing content as a precursor to more traditional AI tasks, such as classification and prediction tasks.\nd) Is not correct. Generative AI is not limited to text and images; it has applications in healthcare, drug discovery, data simulation, and other fields."
 },
 {
  "id": "ctai-a-05",
  "lo": "AI-1.1.5",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST compares the hardware options available for implementing machine learning systems?",
  "opts": [
   "GPUs are well-suited for training and running ML models due to their ability to handle massively parallel processing, while CPUs are better for general-purpose computing",
   "CPUs are more efficient than GPUs for ML tasks because they have faster clock speeds and can handle complex operations",
   "AI-specific hardware, such as ASICs, is primarily used for training ML models, while GPUs are better suited for edge computing",
   "Neuromorphic processors are a form of AI hardware specifically optimized for running on the von Neumann architecture"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This comparison accurately highlights the advantages of GPUs over CPUs for machine learning tasks, due to their parallel processing capabilities, while CPUs excel in general-purpose computing.\nb) Is not correct. While CPUs have faster clock speeds, they are less efficient than GPUs for ML tasks because they lack the massive parallel processing capabilities required for data handling tasks such as matrix multiplication.\nc) Is not correct. AI-specific hardware like ASICs is better suited for edge computing rather than training ML models, which is typically done in the cloud.\nd) Is not correct. Neuromorphic processors are designed to mimic brain structure and do not rely on the von Neumann architecture; therefore, this statement is inaccurate."
 },
 {
  "id": "ctai-a-06",
  "lo": "AI-1.1.6",
  "k": "K2",
  "pts": 1,
  "q": "Given the following statements about AI model development and hosting:\n\ni. It achieves lower development costs by using public cloud resources, eliminating the need for local hardware investment\nii. It uses local development of data preparation components for sensitive data for increased security before moving to the cloud for training of the full system\niii. It results in lower costs because laptops are used for local development and there are low upfront hardware costs by hosting AI models on public clouds\niv. It simplifies development and hosting by standardizing processes on local servers, removing the need for complex cloud-based configurations\nv. It guarantees the highest security by hosting AI models on private clouds, thereby avoiding the risks associated with local hardware vulnerabilities\n\nWhich of the following BEST reflects advantages of using a hybrid approach for this development and hosting?",
  "opts": [
   "i, ii and v",
   "ii and iii",
   "iii and iv",
   "i, iv and v"
  ],
  "ans": [
   1
  ],
  "official": "Given the following statements about AI model development and hosting:\ni. It achieves lower development costs by using public cloud resources, eliminating the need for local hardware investment\n→ This is not a hybrid approach as it only talks about development on the cloud.\nii. It uses local development of data preparation components for sensitive data for increased security before moving to the cloud for training of the full system\n→ This is hybrid as we have local development for data preparation and training on the cloud.\niii. It results in lower costs because laptops are used for local development and there are low upfront hardware costs by hosting AI models on public clouds\n→ This is hybrid as there is local development on laptops and hosting on public clouds.\niv. It simplifies development and hosting by standardizing processes on local servers, removing the need for complex cloud-based configurations\n→ This is not hybrid as everything is on local servers.\nv. It guarantees the highest security by hosting AI models on private clouds, thereby avoiding the risks associated with local hardware vulnerabilities\n→ This is not hybrid as everything is on private clouds.\nHence, the correct option is b) ii and iii."
 },
 {
  "id": "ctai-a-07",
  "lo": "AI-2.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Given the following ISO/IEC 25059 quality characteristics:\n\n1. AI Robustness\n2. User controllability\n3. Functional adaptability\n4. Intervenability\n\nAnd the following examples of quality characteristic measures:\n\nA. The success rate of a remote operator in forcing a drone into the safe-landing protocol when its AI navigation system exhibits hazardous behavior\nB. The average time required to successfully override a fraud management system’s automated decision to block a customer's transaction\nC. The F1-score of an object detection model in an autonomous car in heavy rain\nD. The time required for an e-commerce recommendation engine to update its suggestions to reflect a new, rapidly emerging fashion trend\n\nWhich of the following BEST matches the quality characteristics with the example measures?",
  "opts": [
   "1D – 2A – 3C – 4B",
   "1C – 2D – 3B – 4A",
   "1C – 2B – 3D – 4A",
   "1A – 2D – 3C – 4B"
  ],
  "ans": [
   2
  ],
  "official": "Considering each of the examples in turn:\nA. The success rate of a remote operator in forcing a drone into the safe-landing protocol when its AI navigation system exhibits hazardous behavior. This measure assesses the effectiveness of human intervention in the system's operation during hazardous AI behavior, aligning with the definition of intervenability: the ability to permit external intervention in automated processes. This matches with intervenability (4).\nB. The average time required to successfully override a fraud management system’s automated decision to block a customer's transaction. This measure is concerned with how quickly a user can override an automated system's decision and the degree to which a user can control or influence the system's actions. This is a direct indicator of user controllability (2).\nC. The F1-score of an object detection model in an autonomous car in heavy rain. The F1-score in adverse conditions (heavy rain) tests how well the model performs under challenging scenarios, which is a measure of AI robustness (1).\nD. The time required for an e-commerce recommendation engine to update its suggestions to reflect a new, rapidly emerging fashion trend. The speed at which a system adapts its recommendations to new trends reflects its ability to adapt its functionality to changing requirements, which is functional adaptability (3).\nIn which case, the correct combination is:\n1C – 2B – 3D – 4A, which makes c) correct."
 },
 {
  "id": "ctai-a-08",
  "lo": "AI-2.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes a key challenge when AI is used in safety-related systems?",
  "opts": [
   "When the requirements are too detailed, it leaves little room for the ML system to learn from the implicit goals contained within the training data",
   "The potential for non-determinism and self-learning makes some AI-based systems unpredictable as they diverge from their original tested state",
   "Because self-learning safety-related systems stop adapting after deployment, safety is often compromised by the need for manual updates of the operational AI-based system",
   "The mature safety-related standards tend to be out-of-date and require the use of outdated AI technologies, which hinders innovative AI solutions in AI-based systems"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The actual problem is the opposite: requirements are generally too vague and are often only implicitly provided by data, leading to poor traceability.\nb) Is correct. This unpredictability is a core safety challenge when deploying AI in safety-related systems, as it complicates verification, validation, and ongoing assurance of safe operation.\nc) Is not correct. The problem is that self-learning systems do not stop adapting after deployment and so move away from their original tested behavior.\nd) Is not correct. Mature safety-related standards currently lack any provisions for AI, and some explicitly restrict its use."
 },
 {
  "id": "ctai-a-09",
  "lo": "AI-2.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following examples is LEAST likely to be a valid acceptance criterion for AI-specific quality characteristics defined in the ISO 25059 standard for an AI-based system?",
  "opts": [
   "The security guard in the museum control room can trigger an immediate 'all-stop' command that causes the patrol robot to cease all motion within 0.5 seconds to prevent collision with a sculpture",
   "A greenhouse control system reacts within 20 minutes when the measured humidity is greater than 10% from the optimum humidity",
   "The spam alert control system is easy for the user to set up and requires minimal technical expertise to maintain",
   "When the analysis tool flags a retinal scan for severe diabetic retinopathy, it shall display a visual heatmap overlay on the image, highlighting the key features"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This relates to intervenability, as defined in ISO 25059, which describes the user's ability to control the autonomous patrol robot when they notice it might run into a sculpture. It also provides a specific, measurable timeframe for the intervention.\nb) Is not correct. This relates to functional correctness, which is defined in ISO 25059. It describes how the system adapts to changes in humidity to maintain the desired environment. It provides specific, measurable humidity and a timeframe for the control system to react.\nc) Is correct. It is the LEAST likely option because it focuses on some of the sub-characteristics of usability, such as learnability and operability, which are generic quality characteristics applicable to most systems, and are not directly associated with the AI-specific characteristics in ISO 25059 (i.e. user controllability and transparency, which are sub-characteristics of usability for AI-based systems). The acceptance criterion is also more subjective than the other options and so more challenging to test.\nd) Is not correct. This relates to transparency, which is defined in ISO 25059. It describes the system's provision of extra information to explain its decision-making."
 },
 {
  "id": "ctai-a-10",
  "lo": "AI-3.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Given the following forms of ML:\n\n1. Clustering\n2. Reinforcement learning\n3. Classification\n4. Regression\n\nAnd the following examples:\n\nA. The mobile game app updates its feedback, response timing, and the number of user options it provides based on how much the players spend\nB. The language translation app searches the internet to find text provided in multiple languages to improve its translation function\nC. A manufacturing company predicts when equipment is likely to fail based on sensor data and historical maintenance records\nD. A social network platform groups its users into communities based on their interactions with each other and their stated interests\n\nWhich of the following BEST matches the examples with the forms of ML?",
  "opts": [
   "1B – 2D – 3A – 4C",
   "1C – 2A – 3D – 4B",
   "1D – 2A – 3B – 4C",
   "1D – 2C – 3B – 4A"
  ],
  "ans": [
   2
  ],
  "official": "Considering the descriptions of example systems:\nA. The amount spent can be considered the reward function for this system, with the system changing its behavior to increase the amount spent. Hence, this is an example of Reinforcement Learning (2).\nB. The app utilizes text in what can be considered a source language and a corresponding ‘correct’ translation of this source, employing a form of supervised learning with no explicit reward function mentioned.\nClassification uses parallel training data—pairs of matching sentences in two languages (e.g., \"Hello\" in English and \"Bonjour\" in French)— where each pair has a label linking source to target text. The model learns mappings via supervised training, encoding input text features and predicting the correct translation output, minimizing errors across many such pairs to generalize to new sentences. Hence, this is an example of Classification (3).\nC. Regression is used in this scenario to predict a continuous outcome (in this case, the time until equipment failure) based on a set of input variables (sensor data and historical maintenance records). By analyzing the relationship between these variables, the ML model can identify patterns and trends that indicate when equipment is at risk of failure. Hence, this is an example of Regression (4).\nD. By analyzing user interactions (e.g., likes, comments, shared content) and stated interests, the social network platform can identify patterns and similarities among users. These patterns can then be used to group users into communities or \"clusters\" that share common interests and behaviors. Hence, this is an example of Clustering (1).\nHence, 1D – 2A – 3B – 4C, is correct and so option c) is the correct option."
 },
 {
  "id": "ctai-a-11",
  "lo": "AI-3.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Given the following activities from the ML workflow:\n\n1. Deploy the Model\n2. Prepare & Test Data\n3. Test the Model\n4. Evaluate the Model\n\nAnd, given the following descriptions:\n\nA. Model performance is tested using validation data\nB. The origin of the test data used to test the model is identified\nC. Test data are used to verify the agreed performance criteria are met\nD. The model is tested on the target platform\n\nWhich of the following BEST matches the descriptions with the activities in the ML workflow?",
  "opts": [
   "1A – 2C – 3B – 4D",
   "1C – 2D – 3B – 4A",
   "1D – 2B – 3A – 4C",
   "1D – 2B – 3C – 4A"
  ],
  "ans": [
   3
  ],
  "official": "1. Model performance is tested using validation data\nThis is part of the ‘Evaluate the Model’ activity. (D)\n2. The origin of the test data used to test the model is identified\nThis is part of the ‘Prepare & Test Data’ activity. (B)\n3. Test data are used to determine that the agreed performance criteria are met\nThis is part of the ‘Test the Model’ activity. (C)\n4. The model is tested on the target platform\nThis is part of the ‘Deploy the Model’ activity. (A)\nHence, the correct option is: 1D – 2B – 3C – 4A, and so d) is correct."
 },
 {
  "id": "ctai-a-12",
  "lo": "AI-3.1.4",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about the use of pre-trained models is CORRECT?",
  "opts": [
   "When applied to a neural network, the RAG approach works by adding additional layers that hold documentation specifically related to the prompt",
   "Fine-tuning a biased LLM with high-quality, task-specific data prevents unfair outputs based on sensitive attributes",
   "To successfully adapt a pre-trained neural network, fine-tuning requires that additional training with new data is applied to all layers of the network",
   "The RAG approach requires the identification and acquisition of data relevant to the task up front, but requires no changes to the pre-trained model"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. The RAG approach does not add new layers to the neural network to store documentation; instead, it retrieves relevant external data at inference time and augments the model's input with this information.\nb) Is not correct. While fine-tuning with high-quality data can reduce bias, it does not guarantee the prevention of unfair outputs, as bias can persist or even be introduced during the fine-tuning process.\nc) Is not correct. Fine-tuning can be performed on all layers or just a subset. Often, only some layers are updated while others are kept frozen, depending on the task and available data.\nd) Is correct. RAG relies on curating and indexing relevant external data before use, but it does not require modifying the architecture or parameters of the pre-trained model itself; instead, it augments the model's inputs with retrieved information at runtime."
 },
 {
  "id": "ctai-a-13",
  "lo": "AI-3.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes a key activity in data preparation for machine learning?",
  "opts": [
   "Data preparation comprises the identification and gathering of data from various sources, providing the algorithm with raw data to learn from",
   "Feature engineering of the data is performed after an ML model has been trained to optimize its performance for real-world deployment",
   "Data pre-processing includes augmentation and sampling, which either add or reduce the number of examples in the training data respectively",
   "Exploratory data analysis (EDA) is a form of exploratory testing applied to the data preparation activities of acquisition, pre-processing and labelling"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This statement highlights a fundamental step in data preparation: collecting and consolidating data from different sources before any processing or analysis begins. However, data preparation typically also involves cleaning, transforming, and organizing data, in addition to gathering raw data.\nb) Is not correct. This statement is inaccurate because feature engineering is generally performed before (or during) model training, not after. The purpose of feature engineering is to create or modify features to improve ML model performance during the training phase.\nc) Is correct. This correctly identifies two common data pre-processing techniques: augmentation (increasing data by creating modified versions) and sampling (reducing data by selecting subsets).\nd) Is not correct. This statement partially captures the purpose of EDA, which is to understand data characteristics and detect issues through visualization and summary statistics. However, EDA is not \"exploratory testing\" but rather is an analytical process that informs subsequent data preparation steps."
 },
 {
  "id": "ctai-a-14",
  "lo": "AI-3.2.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST contrasts the roles of training, validation, and test datasets in ML model development?",
  "opts": [
   "The training dataset is used to optimize hyperparameters, the validation dataset is used to tune predictions, and the test dataset is used to generate training data",
   "The training dataset is used to create the model, the validation dataset is used to tune the model, and the test dataset evaluates its performance on unseen data",
   "The training dataset is used for final model evaluation, the validation dataset ensures the model does not overfit, and the test dataset is used for tuning hyperparameters",
   "The training dataset ensures the model generalizes well, the validation dataset is used to deploy the model, and the test dataset is used for initial evaluation"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. The training dataset is primarily used to fit the model’s parameters, not to optimize hyperparameters. The validation dataset is typically used to tune hyperparameters, and the test dataset is never used to generate training data.\nb) Is correct. The training dataset is used to fit or create the model, the validation dataset is used to tune the model’s hyperparameters and prevent overfitting, and the test dataset is reserved for evaluating the model’s performance on unseen data. It accurately describes the distinct and sequential roles of each dataset in the ML workflow.\nc) Is not correct. The training dataset is not used for final model evaluation - that is the role of the test dataset. Additionally, the test dataset is not used for tuning hyperparameters, as that would risk overfitting to the test dataset.\nd) Is not correct. The training dataset’s primary role is not to ensure generalization but to fit the model. The validation dataset is not used for deployment, and the test dataset is not used for initial evaluation but for final assessment after model development"
 },
 {
  "id": "ctai-a-15",
  "lo": "AI-3.3.1",
  "k": "K3",
  "pts": 2,
  "q": "Consider the following confusion matrix for an image classifier:\n\n|Confusion Matrix|Predicted Positive|Predicted Negative\n|Actual Positive|78|6\n|Actual Negative|22|14\n\nWhich of the following options represents the CORRECT formula for calculating the precision of the classifier?",
  "opts": [
   "(20/120) *100",
   "(78/120) *100",
   "(78/100) *100",
   "(22/100) *100"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. See option c for the correct formula and calculation.\nb) Is not correct. See option c for the correct formula and calculation.\nc) Is correct. The formula for Precision = TP/ (TP+FP) *100 = 78/(78+22) = 78/100 *100\nd) Is not correct. See option c for the correct formula and calculation."
 },
 {
  "id": "ctai-a-16",
  "lo": "AI-3.4.1",
  "k": "K2",
  "pts": 1,
  "q": "During the training of a deep neural network, the network produces an output, and the loss is calculated.\n\nWhich of the following CORRECTLY describes the next step in the training process?",
  "opts": [
   "The weights and biases across the network are adjusted to reduce the calculated loss",
   "The same training data is passed through the network again to confirm the loss value",
   "The activation functions are altered to different non-linear formulas to find a better fit",
   "The network's hidden layers are reset with new random weight values"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This is the next step in the ML training loop. The loss is fed back through the network to adjust the values of the weights and biases.\nb) Is not correct. The training proceeds to the next batch of data or completes the epoch. It doesn't rerun the same data just to confirm the loss value.\nc) Is not correct. Activation functions are chosen during model design and are not usually changed during a training run.\nd) Is not correct. Resetting the weights happens at the start of training (initialization), not after calculating the loss value for a batch of data."
 },
 {
  "id": "ctai-a-17",
  "lo": "AI-4.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Given the following examples of AI-based systems:\n\ni. A system that learns from real-time data to improve its failure predictions and automatically updates maintenance schedules\nii. A spam filter for an email app, which identifies spam based on predefined rules\niii. A recommendation engine on a streaming service that updates its suggestions based on a user’s changing viewing habits and preferences\niv. A personal assistant that learns continuously from its user\nv. A rule-based system for medical diagnosis\n\nWhich of the following BEST describes the systems which can be considered to be locked AI-based systems?",
  "opts": [
   "ii and v",
   "i, iii, and iv",
   "i, and iii",
   "ii, iv, and v"
  ],
  "ans": [
   0
  ],
  "official": "Considering the provided example AI-based systems:\ni. A system that learns from real-time data to improve its failure predictions and automatically updates maintenance schedules. This is a form of adaptive AI-based system that changes the schedules based on real-time data.\nii. A spam filter in an email app, which identifies spam based on predefined rules. This is a form of locked AI-based system, which generates predictable test results, as it is based on following predefined spam identification rules that will not be changed until the rule-based model is rebuilt.\niii. A recommendation engine on a streaming service that updates its suggestions based on a user’s changing viewing habits and preferences. This is a form of adaptive system that adapts based on the user’s viewing habits and preferences.\niv. A personal assistant that learns from its user. This is an adaptive AI-based system because it adapts its parameters based on users’ interactions with the system.\nv. A rule-based system for medical diagnosis. This is a form of a locked AI-based system, which will not change the domain rules until the rule-based model is rebuilt.\nThus, the spam filter and medical diagnosis systems would be more straightforward to test because they are both forms of locked systems and generate predictable test results.\nAnd, so, option a) is correct"
 },
 {
  "id": "ctai-a-18",
  "lo": "AI-4.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options BEST explains why a statistical approach is necessary when testing an AI-based system?",
  "opts": [
   "The system is typically large and complex, making test automation impractical without the use of statistical sampling",
   "The system exhibits non-deterministic behavior, requiring large and representative test datasets to draw meaningful conclusions",
   "A single test case is sufficient to determine if a model is well-calibrated, but only statistical methods can verify accuracy",
   "The system is trained on real-world data and therefore does not require a separate test dataset; instead, it requires statistical validation"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While AI-based systems can be large and complex, the rationale for using a statistical approach is primarily driven by their non-deterministic nature, not the impracticality of automation or size.\nb) Is correct. AI-based systems are non-deterministic and require extensive, representative test datasets to achieve statistical significance, especially in assessing functional correctness statistically.\nc) Is not correct. This option misrepresents the concept. A single test case is not sufficient to assess the quality of the AI-based system. Statistical evaluation over many predictions is necessary.\nd) Is not correct. This contradicts best practices. A separate test dataset (from training and validation) is essential, not optional, and is part of the statistical rigor required."
 },
 {
  "id": "ctai-a-19",
  "lo": "AI-4.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following BEST describes why self-learning AI systems can suffer from the test oracle problem?",
  "opts": [
   "The exploratory nature of the development of these AI systems means that the system requirements often change during development",
   "The expected behavior of these AI systems changes after the initial release with no corresponding changes to the system specification",
   "Each of these AI systems can learn in different ways, making the correctness of these systems a matter of subjective judgment",
   "The complexity of these AI systems means that manually determining their expected outputs can be especially difficult"
  ],
  "ans": [
   1
  ],
  "official": "a) Is incorrect. Exploratory development of AI systems can often mean that the system requirements change during development, however self-learning AI systems do not have to be developed using an exploratory development approach.\nb) Is correct. Self-learning AI-based systems continuously update their internal models post-deployment. This causes the AI-based system’s ‘correct’ behavior to change as the system evolves – and this behavior is not reflected in updated specifications.\nc) Is incorrect. Each self-learning AI system can learn in different ways as each will encounter different operational experiences, however this normally means that they will have slightly different expected behaviors – it does not mean that determining these expected behaviors requires subjective judgment.\nd) Is incorrect. Some self-learning AI systems can be complex, but that is not their defining attribute – some may be relatively simple in terms of learned behavior. Thus, there is no systemic reason that their expected outputs cannot be determined by human testers."
 },
 {
  "id": "ctai-a-20",
  "lo": "AI-4.2.1",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes a common approach to testing GenAI models?",
  "opts": [
   "GenAI models are tested by verifying that their outputs exactly match predefined expected results",
   "It involves manipulating diverse inputs and parameters and then assessing the output's adherence to rules, because a direct input-to-output match is not feasible",
   "Since GenAI models are probabilistic, formal testing is unnecessary because outputs will always vary and cannot be evaluated effectively",
   "GenAI models are mainly tested through manual review, as automated testing does not apply to creative AI outputs"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Generative AI models do not produce deterministic outputs, so exact matching with predefined expected results is not a suitable approach for this testing.\nb) Is correct. Because of the variability and complexity in GenAI outputs, testing focuses on coherence, rules compliance, and plausibility, rather than matching fixed expected outputs. Diverse inputs, optional prompts, and parameters all influence the test results.\nc) Is not correct. While generative AI models are probabilistic, testing (e.g., exploratory testing, metamorphic testing and adversarial testing) can still be used.\nd) Is not correct. Manual review is possible, but automated methods, including other GenAI tools or image recognition systems, can also effectively evaluate generated content. Therefore, asserting that automated testing ‘does not apply’ is inaccurate."
 },
 {
  "id": "ctai-a-21",
  "lo": "AI-4.2.2",
  "k": "K3",
  "pts": 2,
  "q": "Your organization plans to deploy a GenAI-powered legal document generator. During implementation planning, the security team argues for focusing red teaming efforts on preventing prompt injection attacks, while the compliance team wants to prioritize bias detection in legal advice generation. The development team suggests running red teaming after the system goes live to save time.\n\nWhich of the following is the MOST effective red teaming implementation strategy for this scenario?",
  "opts": [
   "Prioritize security vulnerabilities first, then address bias issues in a separate phase after deployment",
   "Focus on bias detection since legal advice accuracy is more critical than security concerns",
   "Deploy immediately and conduct red teaming reactively based on incidents and user feedback",
   "Use attack scenarios covering both security and bias vulnerabilities before deployment"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Red teaming is typically performed before deployment.\nb) Is not correct. There is no guidance given in the question that security is more or less important than testing for bias.\nc) Is not correct. Red teaming is done proactively before deployment.\nd) Is correct. Red teaming should be conducted before deployment, not after and multiple vulnerability types (security and bias) should be tested together."
 },
 {
  "id": "ctai-a-22",
  "lo": "AI-4.3.1",
  "k": "K2",
  "pts": 1,
  "q": "An ML-based weather prediction system provides excellent results for most locations; however, it has been noticed that the predictions for areas in the UK with an altitude greater than 1250 meters are regularly inaccurate.\n\nWhich of the following test levels should have been performed MORE thoroughly?",
  "opts": [
   "System testing",
   "Input data testing",
   "Component integration testing",
   "ML model testing"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While system testing may have detected this defect, input data testing is the most effective test level for detecting it, as it would have been caught at an earlier phase.\nb) Is correct. Input data testing focuses on data quality and on the representativeness of data. It appears that areas in the UK with an altitude greater than 1,250 meters were not adequately represented in the training data.\nc) Is not correct. Component integration testing checks for defects in the interfaces and the interactions between components and is not focused on specific data values.\nd) Is not correct. ML model testing may have identified this defect, but input data testing would be the most effective test level to detect it, as it would have been caught earlier."
 },
 {
  "id": "ctai-a-23",
  "lo": "AI-4.3.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about applying risk-based testing to ML systems is CORRECT?",
  "opts": [
   "Security and usability risks can apply to any system, while risks associated with data bias and ML model performance are specific to ML systems",
   "Conventional systems handle risks related to data bias, whereas ML systems focus on risks related to algorithmic bias",
   "Risk management in conventional systems is a static approach, while in a self-learning system risk needs to be adjusted dynamically",
   "In conventional systems, functional correctness is the primary risk factor, whereas functional adaptability is the primary risk factor for an ML system"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Security and usability are generic quality characteristics and can apply to any system. Data bias and model performance are potential risks specific to ML systems.\nb) Is not correct. Both data bias and algorithmic bias are risks associated explicitly with an ML system and, therefore, do not apply to conventional systems.\nc) Is not correct. Risk management for both non-AI systems and AI systems (including self-learning ML systems) should be dynamic in nature.\nd) Is not correct. Functional correctness may be the primary risk factor for conventional systems and for ML systems, but this is context dependent."
 },
 {
  "id": "ctai-a-24",
  "lo": "AI-5.1.1",
  "k": "K2",
  "pts": 1,
  "q": "The team developing a new machine learning model has received a dataset from a new, unverified third-party vendor. They are uncertain about the origin of this dataset and concerned that the raw data may have been tampered with.\n\nWhich of the following test approaches is MOST suitable for addressing this specific risk?",
  "opts": [
   "Data provenance testing",
   "Data representativeness testing",
   "Feature testing",
   "Dataset constraint testing"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. The scenario describes a need to verify the data's origin and to determine that it hasn't been tampered with. This maps to data provenance testing.\nb) Is not correct. While the team would likely perform data representativeness testing on a new dataset, this activity addresses whether the data's characteristics match those of the real world, not whether its documented origin is accurate, or whether it is valid raw data.\nc) Is not correct. Feature testing evaluates the predictive power of the features, which is a different concern from verifying the source and integrity of the dataset itself.\nd) Is not correct. Dataset constraint testing checks for internal consistency of the dataset (e.g., ranges, types), but it cannot verify where the data came from or if it was illegitimately altered."
 },
 {
  "id": "ctai-a-25",
  "lo": "AI-5.1.2",
  "k": "K2",
  "pts": 1,
  "q": "A financial services company has developed an ML system for loan approval. A tester responsible for testing this system wants to determine if there is potential bias in the system related to factors such as gender and age attributes.\n\nWhich of the following approaches would be MOST suitable for detecting bias in the training data early?",
  "opts": [
   "Conducting static analysis of the model’s source code to identify how its operations on the age and gender related attributes could lead to bias",
   "Testing using a dataset that is representative and analyzing the predictions for statistically significant differences in outcomes across age and gender",
   "Reviewing the overall ML workflow and data preparation processes to identify potential sources of bias introduction",
   "Performing disparate impact analysis using counterfactuals based on gender, age or both"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. This approach focuses on the model logic, not the characteristics of the training data. It does not directly uncover bias patterns present within the data.\nb) Is not correct. This approach examines model outputs rather than the training data itself. It is valuable for identifying bias in predictions, but not for initial detection of bias in the data.\nc) Is correct. This approach could help highlight where bias might be introduced, but it relies on process checks rather than actual evidence from the data.\nd) Is not correct. This approach evaluates the outcomes or predictions under hypothetical changes, targeting outcome bias rather than directly assessing the training dataset."
 },
 {
  "id": "ctai-a-26",
  "lo": "AI-5.1.3",
  "k": "K2",
  "pts": 1,
  "q": "What is a KEY difference in the test strategy for a data pipeline built for training versus one designed for an operational system?",
  "opts": [
   "Testing an operational pipeline would focus mainly on validating individual transformation scripts, whereas a training pipeline's testing would prioritize end-to-end system testing",
   "A training pipeline would rely almost exclusively on fault injection and back-to-back tests, while an operational pipeline would be limited to unit and component integration testing",
   "Configuration management reviews would be critical for operational pipelines but are considered unnecessary for the less formal nature of exploratory training pipelines",
   "Testing a training pipeline would primarily focus on determining that data is handled correctly, while an operational pipeline's testing would emphasize high performance and reliability under load"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Both pipeline types would benefit from a full layered approach. An operational pipeline would require extensive end-to-end system testing, not just validation of individual scripts.\nb) Is not correct. Both pipeline types would use a range of tests. Limiting one to only system level test approach and the other to only component and integration level test approach is not following a layered approach.\nc) Is not correct. Configuration management verifies correct versions are used ‘across training, testing, and production’, implying it is important for both types of pipelines to provide consistency and reproducibility, not just operational ones.\nd) Is correct. The purpose of the pipeline dictates the test strategy. Training pipelines prioritize generating high quality data, whereas live operational pipelines focus on non-functional aspects such as performance efficiency, scalability, and AI robustness."
 },
 {
  "id": "ctai-a-27",
  "lo": "AI-5.1.4",
  "k": "K2",
  "pts": 1,
  "q": "What is the purpose of creating a ‘reference dataset’ during data representativeness testing?",
  "opts": [
   "It serves as a universally applicable dataset derived from trusted industry benchmarks",
   "It functions as a quantitative baseline for formally comparing the statistical properties of the training data",
   "It is used to apply stratified sampling directly to the training data to verify that all subgroups are covered",
   "It serves as the primary dataset for performing the final model validation and testing with high independence"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. A reference dataset does not need to be universally applicable or solely derived from industry benchmarks. It is typically tailored to match the operational and contextual characteristics of the AI system's target population.\nb) Is correct. The reference dataset’s core purpose is to provide a statistical baseline, allowing practitioners to objectively compare the distributions, feature correlations, and coverage of the training data against what is expected in real-world operational environments.\nc) Is not correct. Stratified sampling is typically applied to the reference dataset to create a comprehensive baseline, rather than directly to the training data itself. The reference dataset aims that all relevant subgroups are represented, serving as a standard for evaluating the representativeness of the other datasets.\nd) Is not correct. The reference dataset is not intended as the main source for final ML model testing or testing with high independence. It exists to evaluate the representativeness of data before model training."
 },
 {
  "id": "ctai-a-28",
  "lo": "AI-5.1.5",
  "k": "K3",
  "pts": 2,
  "q": "You are testing an ML dataset for a banking loan approval system. The dataset contains the following attributes:\n• applicant_id (integer, unique)\n• annual_income (decimal, in USD)\n• loan_amount (decimal, in USD)\n• credit_score (integer, 300-850)\n• employment_years (integer, 0-50)\n• monthly_payment (decimal, in USD)\n\nThe following business rules apply:\n• Loan amount cannot exceed 5 times annual income\n• Monthly payment = loan_amount / 324 (for 30-year loans)\n• Credit scores must be within the standard range\n• All monetary values must be positive\n\nWhen applying dataset constraint testing to validate the ‘monthly_payment’ for 30-year loans, which type of constraint would be MOST appropriate?",
  "opts": [
   "Single-value range constraint",
   "Multi-value count constraint",
   "Comparison correlate constraint",
   "Multi-value duplicate constraint"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. A range constraint only validates that a single attribute's values fall within specified bounds, but doesn't verify the mathematical relationship between monthly_payment and loan_amount.\nb) Is not correct. A count constraint checks the quantity of non-null values, not the mathematical correctness of calculated fields.\nc) Is correct. This scenario requires validating a mathematical relationship between two attributes (monthly_payment and loan_amount). The correlate constraint is specifically designed to check that values for one attribute correlate with values for another attribute according to a defined rule - in this case, that monthly_payment equals loan_amount/324.\nd) Is not correct. A duplicate constraint identifies identical values but having duplicate monthly payments could be legitimate (different applicants might have the same payment amount)."
 },
 {
  "id": "ctai-a-29",
  "lo": "AI-5.1.6",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following BEST explains the role of multiple annotations in data label correctness testing?",
  "opts": [
   "Multiple annotations can be used to automate label verification to ensure consistency",
   "Multiple annotations can point to label defects based on the comparison of annotations",
   "Multiple annotations compare label distributions across datasets to detect potential defects",
   "Multiple annotations point to defects in data points with high model loss"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. Multiple annotations are not normally automated. Multiple annotation typically relies on human annotators and does not ensure consistency; instead, it highlights inconsistency.\nb) Is correct. Multiple annotation involves data points being independently labeled by multiple annotators. Comparison of these labels leads to the discovery of disagreements among annotators, highlighting potential defects.\nc) Is not correct. Comparing label distributions is a part of data distribution analysis, not multiple annotations.\nd) Is not correct. Flagging high-loss data points is the role of model loss analysis, not multiple annotations."
 },
 {
  "id": "ctai-a-30",
  "lo": "AI-6.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Given the following test techniques and test types:\n\n1. ML functional performance testing\n2. Testing for bias\n3. Adversarial testing\n4. Drift testing\n\nAnd the following risks:\n\nA. The ML model might perform differently for different demographic groups\nB. Slightly modified inputs to the ML model might cause quite different and unexpected responses\nC. Predictions made by the ML model might be inaccurate in some cases\nD. ML model accuracy might have significantly decreased since it was deployed\n\nWhich of the following options BEST matches the test techniques and test types with the risks?",
  "opts": [
   "1A – 2D – 3C – 4B",
   "1C – 2A – 3B – 4D",
   "1B – 2A – 3C – 4D",
   "1A – 2C – 3D – 4B"
  ],
  "ans": [
   1
  ],
  "official": "Considering each of the risks in turn:\nA. The ML model might perform differently for different demographic groups. This is best matched with Testing for Bias, which explicitly examines fairness across different populations. (2)\nB. Slightly modified inputs to the ML model might cause quite different and unexpected responses. This pairs correctly with Adversarial Testing, which deliberately tests an ML model's ability to handle small input perturbations. (3)\nC. Predictions made by the ML model might be inaccurate in some cases. This is best addressed by ML Functional Performance Testing, which directly evaluates whether the ML model produces accurate outputs. (1)\nD. ML model accuracy might have significantly decreased since it was deployed. This is appropriately matched with Drift Testing, which monitors performance changes over time in production. (4) Thus, the correct match between risks and test approaches is: 1C – 2A – 3B – 4D, and so b) is the correct option."
 },
 {
  "id": "ctai-a-31",
  "lo": "AI-6.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements about the documentation of ML models is CORRECT?",
  "opts": [
   "Information related to the speed of model prediction is a part of the documentation of an AI component",
   "Interaction of AI and non-AI components is within the scope of the model documentation",
   "Bias-related characteristics of input data are challenging to assess as the model documentation doesn’t contain the source of the training data",
   "Changes made by self-learning ML systems are fully documented at the time of the update to ensure up-to-date documentation"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. This is a part of the non-functional requirement/documentation.\nb) Is not correct. It is not in the scope of model documentation.\nc) Is not correct. Model documentation should contain the source of the training data.\nd) Is not correct. Documentation of changes made by the self-learning system could only be made by the system itself at the time of the update."
 },
 {
  "id": "ctai-a-32",
  "lo": "AI-6.1.3",
  "k": "K2",
  "pts": 1,
  "q": "Upon release, an ML model provided correct predictions fewer times than expected. Additional tests have been conducted, and the level of accuracy for these tests was measured at 83%.\n\nPreviously, the ML model had achieved an accuracy of 83% ± 4% at a confidence level of 94%.\n\nWhich of the following options is MOST likely to represent the current situation?",
  "opts": [
   "accuracy of 83% ± 2% at 94% confidence level",
   "accuracy of 83% ± 4% at 92% confidence level",
   "accuracy of 83% ± 6% at 94% confidence level",
   "accuracy of 85% ± 4% at 94% confidence level"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. When more tests are run for the same measured accuracy (83%), the margin of error typically decreases if the confidence level stays the same. This is because a larger sample size can reduce the margin of error and/or increase our statistical confidence in the measured value. If the ML model previously achieved 83% accuracy with a margin of error of ± 4% at a 94% confidence level, and additional tests were run while maintaining the same 83% accuracy measurement and maintaining the confidence level at 94%, this would result in a lower margin of error (e.g. ± 2%). This indicates we can be more certain that the true accuracy is indeed around 83%.\nb) Is not correct. When more tests are run, the margin of error typically decreases and the confidence level typically increases rather than decreases, assuming the measured accuracy remains the same. Going from 94% to 92% confidence would indicate fewer tests were run or that the test results were more variable, which contradicts the scenario where additional tests were performed.\nc) Is not correct. If additional tests were run and the accuracy remained at 83%, the margin of error would typically decrease and not increase, if the confidence level was maintained at 94%. The increased margin of error of ± 6% makes this option less likely than the option where it decreases (a).\nd) Is not correct. The scenario states that the ML model's accuracy for the additional tests was measured to be 83%, not 85%. An increase in the accuracy percentage would indicate that the ML model performed better in the additional tests, which contradicts the given information that the ML model \"provided correct predictions fewer times than expected\" while maintaining the same measured accuracy of 83%."
 },
 {
  "id": "ctai-a-33",
  "lo": "AI-6.1.4",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST summarizes adversarial testing of machine learning systems?",
  "opts": [
   "It is a form of black-box testing, ignoring knowledge of the internals of the machine learning system to create adversarial examples",
   "It focuses on generating manual adversarial examples, without automation, to test the vulnerability of machine learning systems",
   "It identifies model vulnerabilities through adversarial examples, which are minimally perturbed inputs that induce misclassification",
   "It verifies the machine learning system’s functionality by using previously working tests to avoid ML model failures during evaluation and tuning"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. It incorrectly implies that internal knowledge of the ML model is irrelevant, whereas such knowledge can enhance the testing process by crafting more targeted adversarial examples.\nb) Is not correct. It incorrectly suggests that manual methods are the only approach, ignoring automated techniques, which are also crucial in adversarial testing.\nc) Is correct. In adversarial testing, the adversarial examples are often created to identify vulnerabilities by perturbing working inputs.\nd) Is not correct. This misses the point of adversarial testing, which deliberately uses updated input values (i.e. tests) to create adversarial examples."
 },
 {
  "id": "ctai-a-34",
  "lo": "AI-6.1.5",
  "k": "K3",
  "pts": 2,
  "q": "An AI-based mobile phone search system provides a list of phones that it believes are most suitable for the user based on its knowledge of the user’s previous mobile phone usage and their specified preferences.\n\nMetamorphic testing is being used with the following source test case:\n\nInputs\n• Selected price range: $200-$300\n• 3D camera: Don’t care\n• Screen size: mid to large\n• OS: Android or iOS\n• Battery Life: Don’t care\n\nOutputs\nRecommended Phones: SnapHappy_X1, SnapHappy_M2, SnapHappy_M3, ClickNow_1000x, ClickNow_1000xs\n\nAnd this test data for two corresponding follow-up test cases:\n\nInput T1\n• Selected price range: $200-$300\n• 3D camera: yes\n• Screen size: mid to large\n• OS: Android or iOS\n• Battery Life: Don’t care\n\nInput T2\n• Selected price range: $200-$300\n• 3D camera: no\n• Screen size: mid to large\n• OS: Android or iOS\n• Battery Life: Don’t care\n\nWhich of the following options is MOST likely to be a valid list of recommended phones for the follow-up test cases?",
  "opts": [
   "T1: SnapHappy_X1, SnapHappy_M2; T2: ClickNow_1000x, ClickNow_1000xs",
   "T1: SnapHappy_M2, SnapHappy_M3, ClickNow_1000xs; T2: SnapHappy_X1, ClickNow_1000x",
   "T1: SnapHappy_X1, SnapHappy_M2, SnapHappy_M3, ClickNow_1000x, ClickNow_1000xs; T2: SnapHappy_X1, SnapHappy_M2, SnapHappy_M3",
   "T1: SnapHappy_X1, SnapHappy_M2, SnapHappy_M3, ClickNow_1000x, ClickNow_1000xs; T2: SnapHappy_X1, SnapHappy_M2, SnapHappy_M3, ClickNow_1000x, ClickNow_1000xs"
  ],
  "ans": [
   1
  ],
  "official": "Given the following follow-up test cases: Test case T1 differs from the source test case by the change in requirements for a 3D camera; it is now more specific. A 3D camera must be included. So, that means the follow-up expected results can only include the original test results at most (the previously recommended phones but with a 3D camera).\nTest case T2 also differs from the source test case by the change in requirements for a 3D camera; it is also more specific. No 3D camera should be included. So, that means the follow-up expected results can only include the original test results at most (the previously recommended phones but without a 3D camera).\nAs T1 lists phones with a 3D camera, the remaining phones from the source test case must be those without a 3D camera, and therefore, they should be in T2.\nTherefore, T1 and T2 combined should contain all the cameras from the source test case, but with no overlap between the two.\na) Is not correct. The camera SnapHappy M3 is missing in the combined outputs of T1 and T2\nb) Is correct. There is no overlap between the outputs of T1 and T2, and no camera is missing.\nc) Is not correct. The SnapHappy cameras are listed for both test cases.\nd) Is not correct. The output of the two test cases is identical, despite the differing requirements for the 3D camera."
 },
 {
  "id": "ctai-a-35",
  "lo": "AI-6.1.7",
  "k": "K2",
  "pts": 1,
  "q": "An organization uses an ML model to predict customer churn but has no mechanism to get direct user feedback or track when customers leave. They want to test for drift by analyzing the data being fed into the live ML model.\n\nWhich test type would be MOST appropriate in this situation and why?",
  "opts": [
   "Dynamic drift testing, because it can infer the current ground truth by analyzing the input data's statistical properties",
   "Static drift testing, because it identifies drift by detecting changes in the data distributions without requiring ground truth",
   "Dynamic drift testing, because comparing ML model predictions to actual results is the most direct way to measure performance degradation",
   "Static drift testing, because it compares the ML model's live performance metrics against a predefined acceptance threshold"
  ],
  "ans": [
   1
  ],
  "official": "a) Is not correct. While dynamic testing is appropriate for when ground truth is available, it does not analyze the input data’s statistical properties.\nb) Is correct. Because ground truth is unavailable, static drift testing, which doesn't require it, is the only viable option.\nc) Is not correct. The organization \"has no mechanism to track if a customer actually leaves.\" Therefore, they have no actual results to compare against, making dynamic testing impossible to perform.\nd) Is not correct. Static testing looks at data distributions, whereas comparing performance metrics against ground truth is the mechanism of dynamic testing."
 },
 {
  "id": "ctai-a-36",
  "lo": "AI-6.1.8",
  "k": "K2",
  "pts": 1,
  "q": "When testing a trained ML model, the development team found that the model was highly accurate when evaluated using validation data but performed poorly with independent test data.\n\nWhich of the following options is MOST likely to cause this situation?",
  "opts": [
   "Underfitting",
   "Concept drift",
   "Overfitting",
   "Low acceptance criteria"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The ML model performs well on validation data, so it is unlikely to be a case of underfitting.\nb) Is not correct. Concept drift refers to changes that occur after the training of the ML model and the validation stages.\nc) Is correct. The poor performance on test data and good performance on validation data suggest overfitting.\nd) Is not correct. Acceptance criteria should be consistent with different sets of data, so low acceptance criteria are unlikely to lead to a difference between the test results with validation data and independent test data."
 },
 {
  "id": "ctai-a-37",
  "lo": "AI-6.1.9",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements BEST describes how A/B testing is used in the context of a machine learning system (MLS)?",
  "opts": [
   "A/B testing is primarily used to generate diverse test cases that cover all possible inputs for an MLS",
   "A/B testing is used to verify that all components within an MLS interact correctly with each other",
   "A/B testing determines if an updated version of an MLS performs better than the previous version",
   "A/B testing focuses on analyzing the internal algorithm structure of an MLS to identify potential defects"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. According to the syllabus, “A/B testing does not generate test cases and provides no guidance on how the tests should be designed, although operational inputs are often used in tests.” A/B testing compares responses of two variants rather than generating test cases.\nb) Is not correct. A/B testing is not focused on component interactions within a system. It compares two different versions of a system, not components within a single system.\nc) Is correct. As stated in the syllabus, “Whenever the system is updated, A/B testing is used to test that the updated variant performs as well as, or better than, the previous variant.” This accurately describes how A/B testing is used in the context of ML systems.\nd) Is not correct. A/B testing does not analyze the internal algorithm structure. It is a “statistical testing approach that typically requires comparing test results from several test runs to determine the difference between the programs.” It focuses on comparing the outputs of two variants, not examining their internal structures."
 },
 {
  "id": "ctai-a-38",
  "lo": "AI-6.1.10",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following descriptions of the creation of a pseudo-oracle used to support the back-to-back testing of an ML model is MOST likely to be CORRECT?",
  "opts": [
   "By varying the hyperparameters used for training the ML model that is being tested",
   "By fine-tuning the ML model that is being tested",
   "By supplementing the ML model that is being tested with retrieval-augmented generation",
   "By using a different ML development framework than the ML model that is being tested"
  ],
  "ans": [
   3
  ],
  "official": "a) Is not correct. Varying hyperparameters is a minor adjustment to the same ML model. It doesn't fundamentally change the model. A pseudo-oracle should ideally be significantly different to detect defects effectively. This option is too similar to the SUT.\nb) Is not correct. Fine-tuning is a modification of the same ML model, typically involving further training on a specific dataset. It's not a substantial enough change to create a truly independent pseudo-oracle. It still relies on the same core model and framework, increasing the risk of shared defects.\nc) Is not correct. Retrieval-augmented generation (RAG) enhances a language model by integrating it with a retrieval mechanism. While RAG adds complexity, it still builds upon the core ML model being tested. The fundamental architecture and training process of the base model will be the same. While RAG introduces a difference, it is still an augmentation of the original model rather than an independent alternative.\nd) Is correct. Using a different ML development framework means using different libraries, potentially different underlying algorithms or implementations of algorithms, and a different ML development environment. This option maximizes the independence of the pseudo-oracle from the SUT, reducing the risk of shared defects and increasing the potential effectiveness of back-to-back testing."
 },
 {
  "id": "ctai-a-39",
  "lo": "AI-7.1.1",
  "k": "K2",
  "pts": 1,
  "q": "Which TWO of the following scenarios describe ML development risks that can be EFFECTIVELY mitigated by performing ML functional performance testing?",
  "opts": [
   "A team notices that their ML development framework becomes slow and even unresponsive when processing large batches of data",
   "A new version of a core library used by the ML development framework appears to be causing the ML model to produce unexpected and inaccurate results",
   "After a new installation, the development team needs a quick test to determine if the ML development framework’s essential services are running correctly",
   "A single test result is difficult to reproduce during evaluation, showing slight variations in ML functional performance with each execution",
   "A project leader needs to decide between two potential algorithms based on their suitability for the project's goals"
  ],
  "ans": [
   1,
   3
  ],
  "official": "a) Is not correct. This describes a risk of poor performance efficiency. The correct mitigation is performance (efficiency) testing, which is distinct from ML functional performance testing (which evaluates functional correctness).\nb) Is correct. This describes a potential used library defect. ML functional performance testing can evaluate model behavior and expose anomalies stemming from the use of a new library that is defective and causing a change in test results.\nc) Is not correct. This describes the need to mitigate the risk of a defective ML framework installation. The appropriate mitigation for this is smoke testing, not full ML functional performance testing.\nd) Is correct. This describes the risk of poor interpretation of test results due to the stochastic nature of the learning process. ML functional performance testing, using multiple runs and statistical analysis, is the mitigation for this.\ne) Is not correct. This describes sub-optimal algorithm selection. The appropriate mitigation is an algorithm suitability review or A/B testing, not ML functional performance testing of a single algorithm that has not been selected yet."
 },
 {
  "id": "ctai-a-40",
  "lo": "AI-7.1.2",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following statements CORRECTLY describes how shadow testing differs from canary testing in the deployment of ML models?",
  "opts": [
   "Shadow testing affects the responses from real users, while canary testing does not involve real users",
   "Shadow testing mirrors traffic without impacting users, while canary testing provides responses from the new ML model",
   "Canary testing is used for performance testing, while shadow testing is mainly used for component integration testing",
   "Canary testing compares ML models running offline, while shadow testing is based on the use of live user data"
  ],
  "ans": [
   1
  ],
  "official": "a) This is not correct: It reverses the roles of both test types. Canary testing directly serves a small group of real users with the new ML model, while shadow testing processes live traffic in the background without ever affecting user responses.\nb) This is correct: Shadow testing provides a risk-free way to see how a new ML model behaves with production data, whereas canary testing deliberately exposes a small subset of users to the new model to observe its real-world performance and impact.\nc) This is not correct: Both test types are used to validate a model's performance and functional correctness on live traffic. The primary difference is the risk profile, not whether one is for performance testing and the other is for component integration testing.\nd) This is not correct: It fundamentally misrepresents canary testing as an offline activity. Both canary testing and shadow testing are online methods that use live user data. The key distinction is whether the new ML model's response is actually sent to the user or is only logged for later analysis."
 }
];

/* Additional sample questions from the appendix of the same document */
export const EXTRA_A = [
 {
  "id": "ctai-x-02",
  "lo": "AI-1.1.7",
  "k": "K2",
  "pts": 1,
  "q": "Which of the following options BEST describes an advantage of using ML development frameworks when building and training machine learning models?",
  "opts": [
   "They provide support for specifying the ML model architecture design, such as the structure of a decision tree",
   "They eliminate the need for data preprocessing by automatically optimizing the data before the training",
   "They require the data scientists who use them to be advanced programmers with in-depth coding skills",
   "They make model development highly efficient, but lock in any developed ML models to the ML development framework"
  ],
  "ans": [
   0
  ],
  "official": "a) Is correct. Model building is a key function, and ML development frameworks provide “tools for defining the architecture of the ML model,” including the ability to specify the structure of the ML model, such as a decision tree.\nb) Is not correct. The word \"eliminate\" is an overstatement. ML development frameworks assist with, but do not remove the need for data preprocessing. Data handling is a support function that does not perform complete automation, eliminating the task.\nc) Is not correct. ML development frameworks exist at different abstraction levels, including “a higher-level API, simplifying model creation”. This suggests that programming is not a universal requirement, with the selection of the framework depending on the “expertise of the users.”\nd) Is not correct. It is not correct that ML development frameworks lock in developed ML models to that framework. Generally, any developed ML models can be deployed anywhere (within reason)."
 },
 {
  "id": "ctai-x-03",
  "lo": "AI-1.1.8",
  "k": "K2",
  "pts": 1,
  "q": "An organization is developing an AI-based system for unmanned autonomous driving without considering the risks associated with the system.\n\nWhich of the following standards is MOST likely being violated in this scenario, which could result in severe penalties?",
  "opts": [
   "ISO/IEC/IEEE TR 29119-11",
   "OECD AI Principles",
   "EU AI Act",
   "ISO/IEC 25059"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. ISO/IEC/IEEE TR 29119-11 is not about testing AI, but, as with all standards, it provides guidelines and does not impose penalties for non-compliance.\nb) Is not correct. OECD is a non-mandatory set of guidelines.\nc) Is correct. If the system is covered by the EU AI Act (i.e., it will be used in Europe), failing to follow a risk-based approach can result in severe penalties.\nd) Is not correct. ISO/IEC 25059 describes the unique quality characteristics of AI systems, but, like all standards, it provides guidelines rather than imposing penalties for non-compliance."
 },
 {
  "id": "ctai-x-06",
  "lo": "AI-3.4.3",
  "k": "K2",
  "pts": 1,
  "q": "What is a key reason that structural coverage alone is NOT SUFFICIENT as the basis for testing neural networks?",
  "opts": [
   "It tends to overestimate performance on tasks involving human feedback",
   "It cannot account for differences in model size when comparing test results",
   "It does not reveal whether the network relies on misleading or irrelevant features",
   "It replaces the need to assess the usefulness of individual model outputs"
  ],
  "ans": [
   2
  ],
  "official": "a) Is not correct. The core limitation is the model's internal reasoning, a general problem applicable to many tasks, not specifically those involving human feedback.\nb) Is not correct. Structural coverage is a method for evaluating the test thoroughness of a single model, not for comparing different models. While model size may affect the raw coverage numbers, calculated values are typically presented as percentages, and therefore, this is not a limitation for its intended purpose.\nc) Is correct. It directly addresses the key limitations of coverage measures used in isolation. Neural networks can learn spurious correlations, leading to correct activations for incorrect reasons, meaning the model could achieve high structural coverage while making decisions based on irrelevant features.\nd) Is not correct. Structural coverage is a valuable supplement that should be combined with other methods. It is intended to enhance, not replace, other test activities, such as evaluating the functional correctness and usefulness of the model's outputs."
 }
];
