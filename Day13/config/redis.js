const redis = require('redis');
const redisclient = redis.createClient({
    username: 'default',
    password: 'WgXmG4a2anPfYhs74VH2jzdmVtSkEaZY',
    socket: {
        host: 'redis-11777.c8.us-east-1-2.ec2.redns.redis-cloud.com',
        port: 11777
    }
});

{/** 
const connectreddis = async ()=>{ 
    // here if we connect like this then the server will be started even if the redis is not connected, but the server
    // should be started only when the redis is connected to the server. So we won't connect the redis like this 
    
    await redisclient.connect();
    console.log("connected to reddis");
}
*/}
//connectreddis(); 

module.exports = redisclient;