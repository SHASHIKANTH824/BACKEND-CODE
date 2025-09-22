
// Creating the tool for making the Ai agents: Here we are creating the tool to fetch the wheather data only, i.e for wheather Api only.

const { GoogleGenAI } = require('@google/genai');
const readlineSync = require('readline-sync'); // this will read the input given in terminal.
 
// Wait for user's response.

                                                                                                                                                      const ai = new GoogleGenAI({ apiKey: "AIzaSyASbluq9CfRWPR26L0_jAVnxyYx4weHQd0"});
const ConversationHistory = []; // this is used to store the previous chat history

async function main() {
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: ConversationHistory // from here we will send the complete chat history (context) to the LLM model
  });
  
  return response.text; // this will make the data into text (string) format.
}

// Weather leke aayega

async function getWeather(location) { // this will bring the wheather report by fetching data from the wheather Api
    
    const weatherInfo = [];
    for(const {city,date} of location){
        
       if(date.toLowerCase()=='today') // here if user asks todays wheather then this block will run, if user asks future wheather then else will run
       {
                                                                                                                                                    //const response =  await fetch(`http://api.weatherapi.com/v1/future.json?key=d6a3bcd7a43c4ed59c2155208252404&q=${city}`);
                                                                                                                                                        //http://api.weatherapi.com/v1/current.json?key=064c197c8a914737885202251252703&q=${city}
                                                                                                                                                    const response =  await fetch(`http://api.weatherapi.com/v1/current.json?key=064c197c8a914737885202251252703&q=${city}`);
        const data = await response.json();
        weatherInfo.push(data);
       }
       else{
                                                                                                                                                           //const response =  await fetch(`http://api.weatherapi.com/v1/future.json?key=d6a3bcd7a43c4ed59c2155208252404&q=${city}&dt=${date}`);
                                                                                                                                                      const response =  await fetch(`http://api.weatherapi.com/v1/current.json?key=064c197c8a914737885202251252703&q=${city}&dt=${date}`);
        const data = await response.json();
        weatherInfo.push(data);
       }
    }
    
    return weatherInfo;
}


async function chatting(){

const question = readlineSync.question('How I can Help You--> '); //This line will take user's input from terminal

// Here by seeing this prompt only the LLM will give us the response in json format.
const prompt = `
You are an AI agent, who will respond to me in JSON format only.
Analyse the user query and try to fetch city and date details from it.
Date format should be in (yyyy-month-date) if user ask for future weather.
If user ask for today weather, mark date as 'today'.
To fetch weather details, I already have some function which can fetch the weather details for me,

if you need weather information, use the below format
JSON format should look like below:
{
  "weather_details_needed": true,
  "location": [{"city":"mumbai", "date":"today"},{"city":"delhi", "date":"2025-04-30"}]
}

Once you have the weather report details, respond me in JSON format only.
If I have provided you weather details of delhi and you have enough information about them, make the summary of weather report and return it to me like below.
JSON format should look like below:
{
  "weather_details_needed": false,
  "weather_report":"Bhai Delhi ka mausam toh badiya hai, 18 degree temperatur hai, ghar pe pakode bana lo, maja aayega khaane mein",
}


User asked this question: ${question}

Strictly follow JSON format, respond only in JSON format.


`

ConversationHistory.push({ // Here by this we will push the prompt in the ConversationHistory and this ConversationHistory will be sent to the LLM
    role: "user",
    parts: [{ text: prompt }]
})

while(true){ // The while(true) creates a loop that keeps the AI-agent conversation running until the model says “I have enough info, here’s the 
// final weather report”. At that point, break; exits the loop. Here when the if block runs then the loop will be stopped.

let response = await main();
ConversationHistory.push({role:'model',parts:[{text:response}]})  // Here we are pushing the msg came from LLM into the ConversationHistory
// console.log(response);

{/**  Here the LLM is giving the response in this format, but we want exact json format, so to achieve the exact json format we use the line
      " response.replace(/^```json\s*|```$/g, '').trim(); ". In this " .replace(/^```json\s*|```$/g, '') " this will replace the ```json & ``` with
      the '' and " .trim() " will removes the extra space.

    ```json
    {
   "weather_details_needed": true,
   "location": [{"city":"delhi", "date":"today"}, {"city":"mumbai", "date":"today"}]
    }
   ```

*/}

response =  response.trim(); // Here this will trim the extra spaces, this is very important
response =  response.replace(/^```json\s*|```$/g, '').trim(); // this will remove the ```json & ``` and extra spaces
console.log(response);
const data = JSON.parse(response); // this will convert the json format into the js object.
// console.log(data);


if(data.weather_details_needed==false){ // here if the response from LLM came as "Bhai Delhi ka mausam toh badiya hai, 18 degree temperatur hai, 
// ghar pe pakode bana lo, maja aayega khaane mein", instead of  {"city":"mumbai", "date":"today"} then we will print the exact line and we will stop
// the code execution using "break;"
    console.log(data.weather_report);
    break;
}

const weatherInformation = await getWeather(data.location); // this will fetch the wheather data in array format from wheather Api as- [{city:"delhi", date:'today'}]
const weatherInfo = JSON.stringify(weatherInformation); // this will convert the array into the string 
ConversationHistory.push({role:'user',parts:[{text:`This is the weather report I Have fetched for you, use this weather report to generate user response${weatherInfo}`}]})
// The above will give the wheather report which we fetched to the LLM model to generate the proper format for it.

}

}


chatting();





// Delhi and mumbai ka mausam bata

// LLM ko Bolunga: Delhi and mumbai ka mausam bata, return mein muje location wala array de dena

// [{city:"delhi", date:'today'}, {city:"mumbai", date:'today'}];

//  Location getweather --> Actual weather laake de dega

// Actual weather aaya hai, LLM ko dunga, iska weather report card ready kar de

// User output mein show kara dunga

