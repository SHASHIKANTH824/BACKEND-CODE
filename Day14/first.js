{/** 
    LLM (large language model):
    chat-gpt (gpt means generative pre-trained transform) is trained on the particular data and it will take the input and if it knows about that data
    then it will give the answer as output. this will do the web serches also if it doesn't have the information for example to give live score. Here
    if we give " hi how are you " with wrong spelling also it will understands it and gives us the correct response as "Hi, i am good , how are you"
    this is possible becoz of the tokenisation. The chat-gpt will understands the context of the message we send. Here it executes this tokenisation
    process internally, like first it will divide the sentense into small parts and make each part as a token, then it will do some operations. 
    Every LLM model (like- chat-gpt, gemini-Ai, etc...) have different processes in tokenisation. This chat-gpt will generate the answers also,
    but google will not generate the answers, google will show the answers that exists on the internet, by this only it came the name as "generative",
    And pre-trained means the chat-gpt is trained on the large data, And "transformed" will predict the most appropriate word (Token) according to the context
    and it will form the sentences, like- if we give "hi, how are you" , then the transformer will take it as input and predicts the next most appropriate
    word which comes next, and gives that word as output (ex:hi, how are you, i ) and again the transformer will take this "hi, how are you, i" as
    a input and predicts the next most appropriate word and give the output as- "hi, how are you, i am" and again the chat-gpt will take this 
    "hi, how are you, i am" as the input and repeats the same process until the full sentence is formed, like this the "Transformer" will works.
    It will predict the multiple answers and the answer which it give will depends on the LLM model as which answer suits most likely that answer will 
    be choosen. Here it will take everything we give to it as a token only and the benefit of using this token is it can correct the sentences also.
    Here it will asign the number to every token like - "hi"-45, "how"-96, "are"-42, "you"-12 here 45,96,42,12 are the numbers alloted to the tokens "hi", 
    "how", "are", "you", this numbers will be stored in the array as [45,96,42,12] and this array will go to the transformer and the transformer and transformer 
    will read this token and attaches the most approprite token to this array for example "i"-10 (i has number as 10), then it will attach 10 to the array
    as- [45,96,42,12,10] and gives the output by the transformer, this complete process will be repeated until the complete sentence is formed. Here 
    this tokens will be finite and the token length will also be fixed , and the number will be assigned to the every token. Here the main part is the 
    Transformer only. Here after the complete array is formed then the numbered array will be converted into words and displayed as the output. the
    position of tokens also plays the main role. Here when we chat on chat-gpt, when we ask about something, the msg we send will go to the backend,
    where the ai models are present and from there we will get the answers, here not only one msg we sent will not go to beckend, the complete chat
    will be sent to the backend for every msg we enter becoz the backend has to know the context of the msg's, this is the reason why it gives the
    perfect answers when we ask about the changes made in the code given by us on the same window (i.e where the all msg are present), and by opening
    another window, it won't give that perfect answers as it given on the previous window where the complete chat is present. Here this current window
    chat will be stored in the redis database and when the new msg sent by the user then the new msg along with the chat present in the redis database
    will be sent to the backend. Here for free we will get some tokens and if that tokens are completed then it will ask us to pay the money, And
    the paid user will also contains the fixed no.of tokens. And this chat-gpt will also have the limit in taking the input as the fixed no.of tokens
    can only be taken at a time as the input. Here the tokens includes the msg we sent and the msg the ai will generate, all this tokens are considered
    in calculating the token's of a particular user.   

    Here when we create the chat-bot then we will put the api-keys in the backend and when the user sends the msg from front-end, then that msg recieves
    in backend and from backend we will send that msg to the LLM model. Here we uses backend becoz to store the Api keys and to manage the msg came from
    the backend. These api keys are used to authenticate the user and this keys will be of paid also. Here maximum keys are paid but google will give
    us some free keys.

    AIzaSyB5-0sm_OzBNa3aCSE7_ruwWY-fbhH-EFM  --> this is the gemini Ai api key.

    AIzaSyASbluq9CfRWPR26L0_jAVnxyYx4weHQd0 --> New key

    Here there are two ways, one is sending the user's msg along with the complete chat history from frontend only to the Ai. Another method is sending the
    the msg came from frontend by attaching the chat history stored in the backend to the Ai. Here the better option is storing the chat history in the 
    backend only becoz if we store the chat history in the frontend then if the user closes that tab then everything will be gone, so to store the 
    chat history we will use the backend. Here the chat history will be too big and the Ai charges based upon the length of the msg also, i.e the tokens
    will be completed if we send the big msg. So to solve this problem we will optimise the history in backend only. Here we can optimise the chat in many
    ways, we can use the another LLM model for summarising the chat history or we can send the important keywords only or we can send only the last 10
    msg's to the Ai. Here we can use the vector database also to summarise the data. Here we can fix the no.of tokens the Ai can use to generate the
    every msg, by this we can save our tokens.

    MCP(model context protocol) server:
    MCP will provide the context (chat history) to the LLM model. Here this LLM's will be updated for 1 year or 2 years, they are not updated frequently
    they will train the LLM on the data for one year or two years. Earlier if we ask the LLM model's to give the today's wheather report of delhi they
    are not able to give the answer's becoz at that time they won't have the data of today and they won't do the web search's also, but now the LLM
    are providing the reports of current date also, this is possible becoz of web search's. Here the LLM's won't do the web search's, the LLM models
    don't make any external call's or they don't know about the outside, they only run their code and give the anwser's if it is there in there data.
    Here we won't write the api's code also inside LLM model like wheather api etc... becoz in this api's we want to update the code and while updating
    the code the LLM will have to stop the code execution, this is risky becoz the code inside LLM may have chance to disturb and it also costs the
    too much money becoz the LLM have Gb's of data, this will take more money to store it, And the user will also have to stop using this LLM while
    it is updating the Api's these are the reason's why we won't write api's code inside LLM and we won't change the LLM code for longer period. And
    here LLM code will be in GB's so if it starts fetching the data from api's , then it has wait for some time, and for waiting the LLM will be stored
    in the RAM until the data is fetched from api's, this costs too much amount for using the large amount of RAM, this is the reason why we won't
    write the api's code in the LLM model, the LLM model won't fetch the data from anywhere, it only runs it's own code and give's the solution. So
    we will write this fetching data code in the backend only, this wouldn't costs too much money becoz the backend will be of short size (10Mb or etc..)
    Here in building the chat-bot also we won't write the api fetching code in the backend also becoz the backend won't understand the msg send by user,
    this msg will be understand by LLM model only becoz the LLM model is trained, but the backend won't understand it , for interacting with the Api's
    the data should has to be present in the key:value pair, so this is also not possible. Here we will write the below logic in backend to solve this problem.
    Here we will use the another LLM model which cost less price to us, and we will send the user's msg to this small LLM and we will ask that LLM to give the
    intent of the msg, i.e we will ask the LLM to give us the response in {intent:"weather",data:"Delhi"} or {intent:"google search",data:"india"} or
    {intent:"crypt",data:"bitcoin"} or {intent:"wikipedia",data:"modi"} like this we will ask that small LLM to give us the response in this format
    by reading the user msg's, after the response came from the small LLM we will send this msg to the Api to fetch the data and after fetching the 
    data from the Api, we will send the user's msg along with the data came from the Api to the large LLM model and we will ask that large LLM to give
    us the response, So here the LLM will provide the data and we will show it to the user in frontend, this all work will be done by the Backend. But
    writing all this in the backend will be messy and the code readability will be completely damaged if do like this, we will use backend only for
    authentication and authorisation,, we won't write all this stuff in the backend, so to solve this problem we will use the MCP server. Here we will
    send the user's msg to the MCP server and this MCP server will be connected to the database,backend,small LLM,large LLM. Here we will create the
    multiple MCP server's for each Api we will create the MCP server so that the code looks neat and clean and this MCP server will be connected to 
    the another MCP server (also known as client MCP server) which is connected to the database,backend,small LLM,large LLM and the all Api's MCP server, 
    this Api's MCP server's are used to fetch the data from the particular Api, i.e Each MCP server is used to fetch the data from a particular Api.
    Here first the msg will be send by user and the backend will send this msg to the MCP server after doing authentication and authorisation, now the
    MCP server (client MCP server) will send the msg to the small LLM and ask to response in the intent (i.e {intent:"weather",data:"Delhi"}) and on
    based on the intent the Client MCP server will send the data to the particular MCP server to fetch the data from the Api (for example if the intent
    is {intent:"weather",data:"Delhi"} then we will send this data to the Wheather Api MCP server, and this MCP server will fetch the data from wheather
    api) and after this the client MCP server will send the fetched data along with user's msg to the large LLM model and the large LLM model will 
    give the response in particular format and this data will be send to the backend and backend will display it to the user in frontend. Here this 
    MCP server will also be connected to the database, by this MCP server will bring the previous chat history and it will embed it to the current msg
    and sends it to the LLM to provide the context of window. This is the complete working process of the MCP server. Here many MCP server's are already
    built-in. Here the cloude desktop version will also work in the same manner, in this also MCP client and MCP server's will be present.

**/} 