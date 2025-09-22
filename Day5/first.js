{/**
    Monolith and microserver:

    microserver: The application is divided into small, independent services, each responsible for a specific business function. These services 
    communicate with each other, often through APIs. 

    Monolith: All application components (user interface, business logic, data access, etc.) are tightly integrated into a single codebase 
    and deployed as a single unit. 
    
    The frontend, backend, database, and other components are packed in single application, this architecture
    is known as monolithic architecture. The server contains the Ram, processor, storage, etc... to run frontend and backend we require the
    ram and processor and for the database we require the large storage (like - SSD), ram, processor. The problem by using this architecture
    is that if the frontend uses more ram then the server has to extend its ram size, so for this it should take the new hardware which has 
    more ram size. if the hardware has more ram size then it also have more storage also, but we didn't use this storage, we use only the RAM
    storage. Due to this when we shift the hardware, we have to pay the more cost for using the large storage which we didn't use,, we used only
    the RAM storage. but incase of microserver architecture we will use the multiple servers for the frontend, backend, database, etc... so if 
    the frontend server requires more ram then it will scaled separately and backend server requires more ram then it will scaled separately
    by this the cost will be reduced and the servers will become independent . which server requires more data, that particular server will be 
    scaled up. These servers will communicate with each other using the API's. Here in monolith we should write the code in any one langauge only,
    but in microserver, any server can be written in any language and incase of microserver, each server contains it's own database. In monolith
    if we decide to write the code in any single language then we have to complete code for different pages (like- payment page, login page etc..)
    in that single language only, but incase of microserver we can write the code for different pages(like- login page, home page etc...) in 
    different languages.

    Here for simple applications monolith is good becoz it is simple but for the large applications microserver is good. monolith is simple becoz
    we can deploy it in single server, but in microserver we have to deploy it in multiple servers. monolith have single codebase and microserver
    have multiple codebases. In monolith scalability (increase of size in storage or ram) is difficult, but in  microserver scalability is easy.
    Development karna easy hai microservice me but monolith me development karna difficult hai. Here we have to follow the selected Techstack only
    in monolith but incase of microserver we can follow different techstack for different servers. Techstack is the combination of the programing
    language, framework, libraries, etc.... In monolith the bug issue will be resolved easily but incase of microserver it is difficult. here in
    monolith if the server is failed then the whole application will be failed but in microserver if the server is failed then only that particular
    server will be failed and remaining will work properly. Monolith ko maintain karna easy hai compared to microserver. costing will be less in 
    monolith compared to the microserver. 
    **/}