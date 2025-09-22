{/**
    Web socket:

    http1.0:
    Here when we watch the cricbuzz , it will update the score automatically and there is no need to send the request every time for the updates.
    Here this automatic update will be done by the Web socket. Earlier, in Http1.0 if the client wanted to send the data to the server, then the 
    TCP connection will be established in between the client and server. This TCP connection will be of "three way handshake protocol". This three
    way handshake protocol have three connection i.e SYN, SYN-ACK, ACK. Here first SYN (sync karna) will run after that SYN-ACK and after that 
    ACK (acknowledgement) will run. Here when SYN will run, i.e when client says to sync with server, then the server will allote a seq (sequence number)
    to the client, i.e the packet number of the data send by the client should has to be started by the sequence number given by the server. And after
    reading the data, the server will send the SYN-ACK, i.e here SYN will tell the packet number of the data send by the server and the ACK will tell 
    from where next packet number of the data send by the client should start i.e the packet number will be +1 of the previous SYN of client, i.e the
    previous packet number of client will be increased by one and assigned to the client in second time TCP connection establishment. And then the 
    ACK will be run, i.e the client will say that i read all your instructions of SYN-ACK. Like this the TCP connection will be done. Here after establishing
    the TCP connection, the client will contains the port number, ip address, & packet number of the server and the server also contains the  port number, 
    ip address, & packet number of the client. Here after the data transfer is completed this TCP connection will be removed using the "4 way handshake".
    The 4-way handshake works like first the data will be send to the client and the client will acknowledge it and says data is recieved , after this
    the server will acknowledge the clients msg and after both ackonowledgement compeletion the TCP connection will be closed. This will be done for 
    every msg and like this the http1.0 works.

    http1.1:
    Here in http1.1 the connection will not break after every message, it will be maintained. Here also same like http1.0 the 3-way handshake will be
    present (like- SYN, SYN-ACK, ACK) and here after establishment of connection, the connection won't break, it will stay for sometime. Here also the
    client will do msg first and server will reply to it, the server won't msg first to the client. Here if the no msg is comming from the client and 
    the no data is transferring in between the client and server , then after some time this TCP connection will be automatically terminated, here every
    server has it's own timing's , the node modules will terminate this connection if no msg's are comming after some time. Here also the server won't
    give the updates on it's own, the client has to request the server everytime, so here the concept of "long polling" will come. The long polling means
    when the client requests , the server will hold it and when the update will come from the backend then the server will solve that request and send 
    the msg to the client, like this the long polling will work. But there is disadvantage with this, becoz the server will get more load by holding the
    all requests, so this is not the appropriate method. The solution for this the people made is "http streaming". http streaming means sending the 
    data in parts to the client, i.e when the server gets the data from the backend, the server will send the data to the client in the form of parts,
    it won't send the complete data at a time, it will send by streaming(dividing it into parts and sending). but there is problem with it, if any
    packet is missed in the part, then the client will request for the data and the server has to send the data again, in this case the user sees a 
    pause in his chat becoz of that lost packet. So this is also not the solution for it. Here all this problems are solved by the web socket.

    web socket:
    Here also the same TCP connection will be established (3-way handshake --> SYN, SYN-ACK, ACK) and then after TCP connection the connection will
    be upgraded into the web socket connection. For this upgradation, there are some protocols. Here after this upgradation, both can message to eachother
    the server will send the updates to the client without any request. Here the web socket is made above the TCP connection.

    socket.io:
    socket.io is build above the web socket, just like the library. Here socket.io gives many advantages than the web socket. Here some companies or 
    web browsers won't allow the websocket. Here the socket.io will solve this problem like when the browser doesn't support the websocket then socket.io
    will convert the websocket code into http long-polling, the socket.io will give this flexibility. And in the websocket we have to write the code
    for checking the connection between client and server is alive or not, but socket.io will handle it automatically. Here if the client goes offline
    due to network issues and comes back after some time, then the socket.io will handle this cases also, it will server will store it and sends the
    data to the client when client comes to online. And there are many advantages with the socket.io .
    */}