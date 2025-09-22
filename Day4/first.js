{/** 
    Server: A server is a computer or program that provides services to other computer(clients) over a network. Here we didn't create a server in
    our own computer becoz if few people are requesting then it is ok, but millions of people are requesting the same server then the computer 
    crash, so we will use the AWS (amazon web services), Heroku, vercel etc... to create the server. there are two types of server, they are 
    Hardware server and Software server. This hardware server is a physical computer dedicated to running server software and providing resources
    to clients. And the software server is a program that provides services to client applications or other servers, typically running on top
    of a physical or virtual machine. Here the AWS, Heroku, vercel etc... solved the problem of hardware server, i.e they will store it. Deploy 
    the code at server means pushing our code to the physical server, by this the clients can access our site.

    Here whenever client request the server, then the Tcp/Ip connection will be established between client and server, i.e the client will be
    allocated with some ip address and the server is also allocated with some ip address. And here the Socket is also created between them. 
    Socket = ip_address + port_number . here whenever we open the instagram, youtube, whatsup then the port_number will be allocated to the every 
    site. when the message came from any other device and your device recieved the message but it doesn't know to which site it should came. In 
    this case the port number will be used. Based on the port number allocated to each site, the message will be distributed. Here whenever the
    request is fulfilled, then the socket created between client and server will be closed and whenever the new request is coming then this 
    socket will be created again, this will be happened in the older version, but in updated version the socket won't be removed immediately, it
    will wait for some time.

    Here whenever we use the http service, its default will be allocated to the server. The default port value of http is 80 and the 
    default port value of https is 443. and when we visit any site using https (like - https://coderarmy.in), here the sites ip_address will 
    be brought with the help of DNS(domain name server) and the https port number '443' is attached to the ip_address of site. The server
    will listen at the port number, and whenever the request comes, the server will fulfill it. For our devices, our system will allocate the
    port number. 

    Incase of chat application, we don't use the sockets, here we use the Web sockets becoz in chat application when two friends chat with each
    other then the server will acts as the intermediate and forwards the messages. Here web socket is used becoz incase of socket when we request
    server then only the data is returned otherwise the socket is closed, but incase of chat application the 2nd person won't ask the server to
    get a msg from 1st person, whenever the 1st person sends the msg it should be come to 2nd person even though he didn't ask for that msg. So
    this will be resolved by the websockets. This is known as the two way combination.

    **/}