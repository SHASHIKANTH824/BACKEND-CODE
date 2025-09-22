{/**
    WebRTC:
    WebRTC (Web Real-Time Communication) is a technology that enables Web applications and sites to capture and optionally stream audio and/or video 
    media, as well as to exchange arbitrary data between browsers without requiring an intermediary. The set of standards that comprise WebRTC makes 
    it possible to share data and perform teleconferencing peer-to-peer, without requiring that the user install plug-ins or any other third-party 
    software. 

    Here the webRTC(web real time communication) is used to share the live video and audio. Earlier times to make the video calls the server will be
    present in between two clients. So the client1 send streaming to the server and server will send the streaming of client 1 to the clinet2 and vice versa.
    Like this the video calls are made in earlier times. By this there will be two problems, i.e first the delay will come becoz server will do some 
    process and the second one is the cost of the server will be increased. This problem is solved by the webRTC. Here this webRTC will follow the p2p
    (peer-to-peer) connection, i.e the client1 will send the data to the client2 and vice versa directly without any server. Here for this we need the
    ip_addresses of both the cleints, so to share this ip_address they both are connected to a server. Here in webRTC there is no sharing of ip addresse
    so we havee to handle the sharing of ip_addresses, so we will connect them through a server for sharing ip_addresses only, but the videostreaming
    will be perr-to-peer (i.e person to person, no server will be included in sharing the video stream), this sharing of ip_address through the server
    is also known as the "signaling", after sharing the ip_addresses and port number, the webRTC will automatically do it's job of video streaming.
    Here the clients have to know there own ip_addresses for sharing, here if we try to get the ip_address through wifi then we will get wrong ip_Address\
    only becoz the wifi will have there own private address, so we will get the wrong ip_address we won't get the ip_address of the mobile if we find 
    through wifi. So this is solved by the "STUN (session traversal utility for NAT) server". Here first the client will hit the STUN server and the
    STUN server will send the ip_Address and port number to client and then after getting the ip_address of both the clients, they will share that
    ip_addresses through the signaling server. Here when we share the video on internet, the audio part will be sent separately and the video part 
    will be send separately, and we will send the video part in frames. And here we will compress the video part with the help of "codecs (compression
    algorithm)" and we will send the compressed video frames. this audio and video data will also be travelled in the form 1 & 0 only. Here first we
    will share the information about data (like: type of file->audio or video, compression algorithm ex: codecs becoz the client has to decode the 
    compressed part to get the high quality video, which part of data is audio part and which is video part in the data which contains 1&0) to the 
    client before sending the video/audio part, this all will be sent using the "session description protocol(media,format)". Here this will work
    smoothly for two people, but if four members wants to make the group video call then all those four members have to share the ip_address & port
    number with each other, due to this the mesh will be created between all the clients, this is known as the mesh topology. Here this is not a good
    method for building a scalable system, i.e when we are building the scalable system then this webRTC will not be a good method becoz the mesh is 
    creating between all the server, and the each client have to send the data to the all remaining clients, so here the client can't send this much 
    of stream to every other person, here the upload bandwidth also be increased and cpu will get the more load. So to solve this problem we will put
    a server in between them and all will send the data to this server and the server will do compression and sends data to the all remaining clients.
    Here this server will work as two types - one is MCU(multipoint conferrencing unit), here MCU server will take all the video streams and do compression
    and make the four videos into a part and forward it to the all four clients, by this the band width also won't increase, here there are benefits 
    of doing this, they are- the client will send one upstream and he will get the only one downstream and client side cpu will get less load & the 
    band width also be very less but the server will get the more load becoz the server have to recieve the all videos and do operation's on them and
    the clients will see some delay also becoz the server is doing the operation's on upstream, this is the problem with MCU server. So to solve this
    problem we will use SFU (selective forwarding unit). Here SFU server will take the stream from the three clients and sends that three streams to
    the fourth client without doing any compression, by this the server won't get any load but the clients will get the more download stream, i.e the
    client have the to download the all three video streams. Here everyone (ex: google meet, etc...) all will follow this SFU server technique only. 
    In SFU we will get the lower latency (i.e we will not get the delay). Here in a meet if 100 people are participating, then this SFU will select
    the clients whose videos/audios are comming and it will send those clients videos/audios to the all remaining clients, here whose clients videos
    and audios are not started those clients videos/audios won't be selected by SFU, like this the SFU server will works. Here if the clients will 
    have the firewalls (if our server will have the firewall then from our server we can hit any request present outside but the request comes from 
    the outside will be blocked, i.e outside request will not be accepted by our server), this type of problems will not be solved by the SFU, for 
    this we will need the "TURN server". The TURN server will bypass this firewall and make us to make video calls. And if the two clients are present
    under the same router (wifi) then there is no need of the public addresses they can make the video calls using the private  addresses also, these
    are some problems, these all problems will be solved by the TURN server. So here the client will send the request to the TURN server and the TURN
    server will accept the request came from the both clients and the TURN server will send the data to the both the clients. Here the client is sending
    request and TURN server is accepting that request only, it is not sending any request to the clients, by this the firewall problem is also solved.
    Here first the clients will find there ip_addresses using the STUN server and the clients will share their details through the signalling server,
    after the ip_address & port number is shared then the client will send the video stream to the TURN server along with the ip_address of TURN server
    where stream should go. Here there can be multiple TURN servers also.

    pros of SFU:
    Server Scalability: The SFU is much less CPU-intensive than an MCU because it's just routing packets.
    This makes SFUs more scalable.
    Lower Latency: Less processing on the server means potentially lower latency.
    Layout Flexibility: Clients can decide how to arrange and display the multiple incoming streams.
    Advanced Features: SFUs can support features like simulcast (sender sends multiple quality versions of
    their stream, SFU forwards appropriate quality to each receiver) and SVC (Scalable Video Coding).
    Cons:
    Higher Client Downstream Bandwidth: Clients need to be able to download multiple streams.
    Higher Client CPU (than MCU, but less than mesh): Clients need to decode multiple streams, though this
    is often manageable on modern devices for a reasonable number of participants.

    Here finally the webRTC works like- first it will find the ICE candidate (private ip_address, public ip_address, turn server ip_address the combination
    of this three terms is known as the ICE candidate) of the client, then it will share those ICE candidate to each other through the signaling server,
    then after this it will find the best path to communicate with each other, i.e if they are present under the same network( ex: wifi) then they
    will use the private_ip_addresses for communicating otherwise they will use the public ip_address for communication, and if the firewalls are 
    present then they will use the TURN server ip_address for communication. Here the combination may also occur, i.e one client is using the TURN server
    and other is using the public address. Here we will get the STUN server for free from google, but we have to create the TURN server. Here sometimes
    when the client hits STUN server then the client port number will become connected to the STUN server and client will be busy with that STUN server
    and client1 is unable to connect with client2 becoz his port number is busy with STUN server, in this case also the TURN server will be very useful.
    This all will be automatically handled by the webRTC. Here each candidate (i.e private ip_address, public ip_address, turn server ip_address) is send
    individaully for connection, it won't send complete ICE candidate at a time. Here along this the client will send the extra information like- (
    video format, etc...) through the signaling server, we call this extra information as "offer".

     
    */}
