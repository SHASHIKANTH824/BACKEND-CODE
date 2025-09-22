{/**

    
    Ai agents:
    Here the combination of the LLM and some tools is called as the Ai agents. we will write the data fetching code in this tools. this tools are
    nothing but the server's only. Here LLM won't do any CRUD operations also. Here this tools will make the code run automatically and give us the 
    output. Here we will give the prompt to the LLM model which gives the response in json format, i.e by seeing the prompt the LLM model will give
    us the response in the json format. Here first the user will send the msg and that msg will be send to the LLM model along with the prompt and
    the LLM model will give us the information in json format and this json format will be send to the tools and the tools will fetch the data from
    Api's using the data came in json format and after fetching the data we will send this fetched data along with the user's msg to the LLM model
    and we will ask the LLM model to give the data after formatting properly, this formatted data will be sent to the frontend, here this all work 
    will be done by the backend. This is complete working of the ai agents (i.e LLM model along with the tools). Here tools are nothing but the piece
    of code written in js.

    http://api.weatherapi.com/v1/current.json?key=064c197c8a914737885202251252703&q=${location}&aqi=yes  --> wheather api key of current date

    http://api.weatherapi.com/v1/future.json?key=d6a3bcd7a43c4ed59c2155208252404&q=${city}&dt=${date}  -->  wheather api key of future date


 */}