const response = await fetch('https://api.example.com/data'); // here Get method is the default method and the format of Get method is this.
// there is no need of writing the method, headers and body for the Get method. here we can directly type the get request in the search bar but
// we cannot do the same thing with the post method. So to do this thing we can make the frontend and we can make some buttons and clicking on
// the particular button this particular method will be called. But this will take much time and we need to write much code. This problem is 
// solved by the "Postman". Here this postman will work as the frontend and our "first.js" files will work as the backend. Here we will send
// the request from the postman and our files will respond to this request. Here postman have all methods and services for testing.

const response1 = await fetch('https://api.example.com/data',{// here for the post, patch, put method we need to specify method, headers and body same as below
    method: 'POST',
    headers: { // here the data we are sending can be of any type like - json, xml, html etc... So we should specify the type of data we are sending in headers like
        // " 'applications/json' ".
        'Content-Type': 'applications/json'
    },
    body: JSON.stringify({ name: 'rohit', age: 25}) // JSON.stringify() this will convert the data into string format (i.s json format)
})

{/** 
const response2 = await fetch('https://api.example.com/data',{
    method: 'DELETE',
    headers: {
        'Content-Type': 'applications/json'
    },
    body: JSON.stringify({ name: 'John'})
})
*/}

const response3 = await fetch('https://api.example.com/data',{
    method: 'PATCH',
    headers: {
        'Content-Type': 'applications/json'
    },
    body: JSON.stringify({ name: 'John'})
})

{/**
    earlier times when the json format is converted to js object then the type will not be maintained (i.e the number is considered as string)
    but present the Express (i.e express.json()) solved this problem, the type is maintained now. But if we send the dynamic data through link
    then the type will not  be maintained (there the number is considered as string only). like - "localhost:3000/book/3" here "3" is considered as string only.
**/}