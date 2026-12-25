/* Formulas for the exam, with worked examples written for this app.
   f: {name = top / bottom, then after}, or {name = line}. sec: syllabus section. q: official sample questions that use it. */
export const FORMULAS = [
  {group:"Confusion matrix metrics", note:"All four examples use the same matrix: TP = 60, FP = 20, FN = 15, TN = 105.", items:[
    {id:"accuracy", name:"Accuracy", sec:"3.3", f:[{name:"Accuracy", top:"TP + TN", bottom:"TP + TN + FP + FN", after:"× 100%"}],
      vars:[["TP","true positives: predicted positive, and it was"],["TN","true negatives: predicted negative, and it was"],["FP","false positives: predicted positive, but it was negative"],["FN","false negatives: predicted negative, but it was positive"]],
      given:"TP = 60, TN = 105, FP = 20, FN = 15", steps:["(60 + 105) / (60 + 105 + 20 + 15)","165 / 200 × 100%"], result:"82.5%"},
    {id:"precision", name:"Precision", sec:"3.3", q:["ctai-a-15"], f:[{name:"Precision", top:"TP", bottom:"TP + FP", after:"× 100%"}],
      given:"TP = 60, FP = 20", steps:["60 / (60 + 20) × 100%"], result:"75%", tip:"Of everything predicted positive, how much was right?"},
    {id:"recall", name:"Recall (sensitivity)", sec:"3.3", f:[{name:"Recall", top:"TP", bottom:"TP + FN", after:"× 100%"}],
      given:"TP = 60, FN = 15", steps:["60 / (60 + 15) × 100%"], result:"80%", tip:"Of everything really positive, how much did the model find?"},
    {id:"f1", name:"F1-score", sec:"3.3", f:[{name:"F1", top:"2 × precision × recall", bottom:"precision + recall"}],
      given:"Precision = 75, recall = 80", steps:["2 × 75 × 80 / (75 + 80)","12,000 / 155"], result:"77.4",
      tip:"The exam can swap the rows and columns of the matrix. Read the labels before you pick the numbers."},
  ]},
  {group:"Coverage of neural networks", items:[
    {id:"neuron", name:"Neuron coverage", sec:"3.4", f:[{name:"Neuron coverage", top:"neurons with output above the threshold", bottom:"all neurons", after:"× 100%"}],
      given:"The network has 500 neurons. In testing, 450 go above the threshold.", steps:["450 / 500 × 100%"], result:"90%"},
    {id:"kmnc", name:"k-multisection neuron coverage (kMNC)", sec:"3.4", f:[{name:"kMNC", top:"sections reached", bottom:"neurons × k", after:"× 100%"}],
      given:"100 neurons, each output range divided into k = 10 sections. The tests reach 700 sections.", steps:["700 / (100 × 10) × 100%"], result:"70%"},
  ]},
  {group:"Labels", items:[
    {id:"agreement", name:"Percentage agreement", sec:"5.1", f:[{name:"Agreement", top:"items with the same label from both people", bottom:"all items labelled", after:"× 100%"}],
      given:"Two people label 200 images. They agree on 170.", steps:["170 / 200 × 100%"], result:"85%",
      tip:"A low result can mean unclear guidelines, unclear data or poor labelling."},
  ]},
];
