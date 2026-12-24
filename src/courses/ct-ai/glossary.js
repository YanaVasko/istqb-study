/* Short definitions in our own words, based on the CT-AI v2.0 syllabus. Every syllabus keyword has an entry. */
const G = `A/B testing|A statistical comparison of two variants with the same inputs to find out which one is better.
Activation function|A non-linear formula that turns the weighted sum of a neuron into its output.
Activation value|The output of a neuron in a neural network.
Adaptive AI-based system|A system that can change its behavior after it is deployed.
Adversarial example|A slightly changed input that makes an ML model give a wrong result.
Adversarial testing|Testing with small changes to the input that try to make the model fail.
Agentic AI|AI with autonomous agents that plan, reason and act to reach a goal.
AI as a Service|AI functionality that a provider offers over the cloud.|AIaaS
AI functional correctness|How well an AI-based system gives correct results, with a defined share of wrong results that is acceptable.
AI robustness|The ability to stay correct with bad data, interference or difficult conditions.
AI-based system|A system that contains at least one AI component.
Algorithmic bias|Unfair results that come from the algorithm, the model or the framework.
Artificial intelligence|Technology that lets systems do tasks that normally need human intelligence.|AI
Association|Unsupervised learning that finds relationships in data, such as products that are bought together.
Attack|An attempt to break the security of a system or to make it behave in a harmful way.
Augmentation|Creating additional training examples, for example by changing existing ones.
Back-to-back testing|Comparing the output of the system with the output of an alternative version for the same inputs to find defects.
Bias|Unfair, systematic differences in results, for example by gender or age. In a neuron, a value that is added to the weighted sum.
Blue teaming|Ongoing defense of a system in operation, for example with monitoring and input filters.
Canary testing|Giving a new model to a small group of users first and watching the results.
Classification|Supervised learning that assigns an input to a predefined class, such as spam or not spam.
Clustering|Unsupervised learning that groups similar data points.
Concept drift|A change over time in the relationship between the input and the correct output.
Confidence level|How certain a statistical result is, for example 95%.
Confusion matrix|A table with true and false positives and negatives of a classifier.
Counterfactual|A copy of an example in which only a sensitive attribute is changed, for example the gender.
Cross-validation|Training and validating a model several times with different parts of the same data.|k-fold cross-validation
Data bias|Unfair results that come from defects in the training data.
Data drift|A change over time in the properties of the operational input data.
Data pipeline|The steps that collect and prepare data for training or prediction.
Data pipeline testing|Testing of the components, interfaces and operation of a data pipeline.
Data preparation|Acquiring, preprocessing and selecting features of data for ML.
Data provenance|The origin and history of data.
Data representativeness testing|Checking whether a dataset matches the data that the model will meet in operation.
Dataset constraint testing|Checking the data in a dataset against defined rules, such as ranges and types.
Deep learning|Machine learning with neural networks that have many layers.
Deep neural network|A neural network with several hidden layers.|DNN
Diffusion model|A generative model that adds noise to data and learns to remove it.
Disparate impact analysis|Finding bias by changing sensitive attributes and comparing the results.
Drift testing|Testing whether the input data or its meaning has changed since the model was trained.
Edge computing|Processing data close to the place where it is created or used, for example on a device.
Epoch|One pass through the complete training dataset.
Explainability|How well people can understand why a system made a decision.
Exploratory data analysis|Looking at data with statistics and charts to find patterns and anomalies.|EDA
Exploratory testing|Designing and running tests at the same time while learning about the test object.
F1-score|A metric that combines precision and recall in one value.
Feature engineering|Selecting and creating the attributes of the data that help the model most.
Fine-tuning|Training a pretrained model further with data for a new task.
Foundation model|A large pretrained model that can be adapted to many tasks.
Frontier AI|The most advanced AI of today. It is still narrow AI.
Functional adaptability|The ability of a system to adapt by itself to changes after deployment.
General AI|AI that could do most intellectual tasks like a human. It does not exist yet.|strong AI
Generative adversarial network|Two neural networks that compete to create realistic data.|GAN
Generative AI|AI that creates new content, such as text, images or audio.|GenAI
Ground truth|Information that is known to be correct and is used to check results.
Hyperparameter|A setting for the structure or the training of a model that is chosen before training.
Input data testing|A test level that checks the data used for training, testing and prediction.
Inter-annotator agreement|How often different people give the same label to the same data.|IAA
Intervenability|The ability of an operator to step in in time to prevent harm.
k-multisection neuron coverage|The output range of each neuron is divided into k sections. The coverage is the share of sections reached in testing.|kMNC
Label correctness testing|Checking whether the labels of training data are right.
Large language model|A generative model trained on very large amounts of text.|LLM
Locked AI-based system|A system that does not change its behavior after it is deployed.
Loss|The difference between the output of a model and the correct result during training.
Machine learning|Technology that lets systems learn from data without explicit programming.|ML
Margin of error|How far the true value may be from the measured value.
Metamorphic relation|A rule that says how the output should change when the input is changed.
Metamorphic testing|Creating new test cases from an existing one with a metamorphic relation, and checking the relation between the results.
ML algorithm|A procedure that creates an ML model from training data.
ML development framework|A set of tools and libraries to build, train and deploy ML models.
ML development testing|Testing that addresses risks from the tools, settings and deployment of ML.
ML functional performance|How well an ML model does its task, measured with metrics such as accuracy.
ML functional performance criteria|The values that a model must reach, based on ML functional performance metrics.
ML functional performance metric|A measure for how well a model does its task, such as accuracy, precision or recall.
ML model|The result of training: it makes predictions for new data.
ML model testing|A test level that checks the ML model itself.
ML regression|Supervised learning that predicts a number, such as a price.
ML workflow|The steps from understanding the objectives to monitoring the model in operation.
Multiple annotation|Several people label the same data independently, and differences are investigated.
Narrow AI|AI for specific tasks. All AI in use today is narrow AI.|weak AI
Neuron boundary coverage|The share of neurons with output above the maximum or below the minimum of the training.|NBC
Neuron coverage|The share of neurons with output above a threshold during testing.
Overfitting|The model has learned the training data too closely and works poorly with new data.
Perceptron|A very simple neural network with just one layer.
Precision|The share of positive predictions that are correct.
Pretrained model|A model that is already trained and can be used or adapted for a new task.
Pseudo-oracle|An alternative version of a system whose output is used for comparison.
Recall|The share of actual positives that the model has found.
Red teaming|Attacking a system on purpose to find harmful behavior before others do.
Reinforcement learning|An agent learns from rewards and penalties in its environment.
Retrieval-augmented generation|Finding relevant documents and adding them to the prompt. The model stays unchanged.|RAG
Review|Checking a document, data or code by people to find defects.
Risk-based testing|Choosing and prioritizing tests by the level of risk.
Rollback testing|Checking that the system can return to the previous version.
Safety|The ability of a system to avoid harm to people, property and the environment.
Shadow testing|A new model runs in parallel with the old one, and users do not see its results.
Societal and ethical risk mitigation|Reducing risks for people and society, such as unfairness or loss of privacy.
Super AI|AI that would improve itself without humans and surpass human intelligence. It does not exist.
Supervised learning|Learning from data with labels.
Test oracle|A source used to determine the expected result of a test.
Testing for bias|Testing whether a system treats groups unfairly.
Transformer|A neural network architecture with self-attention. It is the base of LLMs.
Transparency|How well stakeholders get suitable information about the system.
Underfitting|The model is too simple or misses features, so it works poorly even with training data.
Unsupervised learning|Learning from data without labels.
User controllability|The ability of a human or another agent to take control of the system in time.`;
export const GLOSSARY = G.split("\n").map(l => { const [term, def, aka] = l.split("|"); return aka ? {term, def, aka:aka.split(",")} : {term, def}; });
