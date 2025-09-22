// Below is the code through which we will talk with the gemini-Ai 
{/**
const { GoogleGenAI } = require('@google/genai');

const ai = new GoogleGenAI({apikey:"AIzaSyB5-0sm_OzBNa3aCSE7_ruwWY-fbhH-EFM"}); // give your gemini-Ai api key here.
 
async function main() {
  const response = await ai.models.generateContent({ 
    model: "gemini-2.0-flash",
    contents: "Explain how AI works in a few words", // here from this "contents" only we will ask the questions and it will give reply.
  });
  console.log(response.text); // this will print the response given by gemini-Ai (LLM model).
}


main();

 */}

 

{/** 
// Below code is the format of sending the complete chat (history chat) to the Ai.
import { GoogleGenerativeAI } from "@google/generative-ai";

const ai = new GoogleGenerativeAI("AIzaSyASbluq9CfRWPR26L0_jAVnxyYx4weHQd0"); // give your gemini-Ai api key here.
 
async function main() {
    const model = ai.getGenerativeModel({ model: "gemini-1.5-flash" });

    const result = await model.generateContent({
    contents: [ // like below shown the complete chat will be maintained in the backend.
    // Turn 1: user's first message
    {
      role: "user", // this role shows who send the msg, i.e user or Ai
      parts: [{text: "Hi Gemini, how are you?"}] // the msg send will be stored in the parts.
    },
    // Turn 2: Model's (chat-gpt) response
    {
      role: "model", // Use "model" for the Ai's previous responses
      parts: [{text: "I'm doing well, thank you for asking! how can i help you today?"}]
    },
    ]
  });
  console.log(result.response.text()); // this will print the response given by gemini-Ai (LLM model).
}
main();

*/}  


{/** 
 // ✅ Correct import, this is given by chat-gpt
const { GoogleGenerativeAI } = require('@google/generative-ai');

const ai = new GoogleGenerativeAI("AIzaSyASbluq9CfRWPR26L0_jAVnxyYx4weHQd0");

async function main(msg) { // here the code written in the async function will automatically converted into the promise 
  const model = ai.getGenerativeModel({ model: "gemini-2.0-flash" });

  const result = await model.generateContent(msg);
  return result.response.text(); // ✅ Correct way to print
}

module.exports = main;
*/}


const { GoogleGenAI } = require('@google/genai');
const ai = new GoogleGenAI({ apiKey: "AIzaSyASbluq9CfRWPR26L0_jAVnxyYx4weHQd0"});

async function main(msg) {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: msg
  });
  
  return response.text;
}

module.exports = main;