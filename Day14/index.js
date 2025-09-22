const express = require('express');
const app = express();
const main = require('./aichat');

app.use(express.json());

const chattinghistory = {};


app.post('/chat', async(req,res)=>{
  const {id, msg} = req.body;

  if(!chattinghistory[id]){
    chattinghistory[id] = []; // here this will intializes an array to the id.
  }

  const history = chattinghistory[id];

  const promptmsg = [...history, {
    role:'user',
    parts: [{text:msg}]
  }]

  const answer = await main(promptmsg);

  history.push({role:"user", parts:[{text:msg}]});
  history.push({role:"model", parts:[{text:answer}]});
  res.send(answer);
}) // here in get api the information will not be hidden it will be exposed, but in post api the information will not be exposed, it will come
// by hidden in the json format. This is the reason why we use the post api here.


app.listen(3000, ()=>{
  console.log("Listening at port 3000");
})