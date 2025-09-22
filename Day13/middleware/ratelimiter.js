
const redisclient = require("../config/redis");

const windowsize = 3600; // this is total time i.e 60 min (3600 sec)
const maxrequests = 60;

const ratelimiter = async (req,res,next)=>{
    try{
        {/** code for fixed window:
       const ip = req.ip;
       console.log(ip); // here this will print the " ::1 " becoz this is running in our own system and uses the loopback address, so it will give
       // the ip as ::1
       
       const count = await redisclient.incr(ip); // here this is the increment function. here if there is existed ip address in redis then this function will increase
       // the count value of that ip address by one and if the ip address doesn't exists in the redis, then this function will creates that ip address
       // in the redis and sets it's count as one.

       console.log(count);

       if(count==1){
        redisclient.expire(3600); // here this function will sets the timeline for expiry for ip adresses in redis.  
       }

       if(count>60){
        throw new Error("user limite exceded");
       }

    */}

    // code for the sliding window:
    const key = `IP:${req.ip}`;
    const current_time = Date.now()/1000; // this will give the current time in ms so we converted it into sec dividing by 1000
    const window_time = current_time - windowsize; // here this will remove the 60min from current_time and gives us the time before 60 min.

    await redisclient.zRemRangeByScore(key, 0, window_time); // here this will remove that key's which are completed there expiry time.

    const noofrequests = await redisclient.zCard(key); // this will give how many number of keys present in redis database.

    if(noofrequests>=maxrequests){
        throw new Error("user limite exceded");
       }

    await redisclient.zAdd(key, [{score:current_time, value:`${current_time}:${Math.random()}`}]); // here we are using the math.rando(), but we
    // actually use the crypto library to generate the random number. This is used to add the new key when the user sends requests.

    await redisclient.expire(key, windowsize); // here this will set's the expiry time (TTL) for every key.

    }
    catch(err){
        res.send("Error: "+err);
    }
};

module.exports = ratelimiter;

