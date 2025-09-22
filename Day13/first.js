{/** 
    How we will store Password in Database:
    Here we don't store the password in plain text, i.e we won't store the password as it is how the user has entered. Becoz if our 
    database is leaked then the hacker can easily the login credentials of all the users. So we will store the hashed password in the database.
    Here the database won't be hacked, the hacking (doing manipulations on database) on the database is next to impossible, but the hacker can 
    get the information of the complete database, i.e there will be some loop holes present in the code, so that the hacker will send some request
    to the server and the server will send the complete database data to the hacker. So we will use the hashing technique to store the password.
    Here there is another risk also, many of us will put  the same password to the multiple websites, so the hacker will hack the multiple accounts
    of us present in multiple websites. So we will store the encrypted form of the password. we requires a key to encrypt the password. Here the
    concept of asymentric cryptography and symentric cryptography will come, i.e symentric cryptography means we will use the same key to ecrypt
    and decrypt the password and asymentric cryptography means we use two different keys to encrypt and decrypt the password. So this is one 
    solution to solve the password storage problem. But if the hacker stoles this key also, then he can get the password using this key, So this
    is not the solution. So here we have to design a algorithm like it will only encrypt the password and we cannot decrypt that password, there
    will be only one way, so here it will be one way encryption. Here our Hashing algorithm will be introduced. Here we cannot find the pattern
    of the encrypted code, it is next to impossible task, the only way to find the hashcode (encrypted code) is by using the brute force attack.
    Brute force attack means it will check all the possible combinations of the password, like first it will check for letter a and then for 
    letter b and so on and compare it with the hashcode the hacker has got through database. This is next to impossible task, that's why generally
    we say to put the password using combination of capital letter, lowercase letters, numbers, special characters . so that the hacker have to 
    spend more time to crack the hashcode of the password. For example, if a password contains uppercase letters(A~Z), lowercase letters(a~z),
    numbers(0~9), special characters(assume it have 32 special characters ), so here the hacker have to do the 26+26+10+10 = 72*length of character
    combinations to crack the password, i.e for one place there are 72 possibilities and if we have 10 places then combinations will become 72^10.
    hacker have to check the 72^10 hashcodes and he have to compare those hashcodes with the hashcode present in the databases, so this will be
    the next to impossible task. If qauntum computing is used also it is not possible to crack the password becoz qauntum computing doesn't have 
    the algorithm which cracks the hashcode in milliseconds, it also takes time. So here we use the "SHA256" hasing algorithm to generate the 
    hashcode of the password and we will store that hashcode in the database, and whenever the user enters his login credentials, we will generate 
    the hashcode of the password and we will compare that hashcode with the hashcode present in the database, if the hashcode matches then we will
    allow the user to login and if the hashcode doesn't matches then we won't allow him to login. So here if the hacker gets this hashcode also 
    which is stored in the database, then he can't generate the original password from that hashcode. The special thing about this SHA256 algorithm
    is if we give very big password or very small password also which contains the length of 4 bits or 1 lakh bits or 1 crore bits also, it will 
    generate the hashcode of 256 bit only. This is the advantage of "SHA256" algorithm. But we don't use this algorithm also to store the password
    becoz the hacker can use the rainbow table to crack the password. Rainbow table is a table(or excel sheet) which contains the hashcodes of the 
    most commonly used passwords. So the hackers will bring the hashcode present in the database and they will compare it with the hashcodes present
    in the rainbow tables. So this is the problem we are occuring. So to solve this problem we will add a salt to the password which user has enetered,
    i.e we will add a string to the password and we will generate the hashcode of the password and we will store it in the database. Here the server
    will add the salt (a string) to the password and this process is known as Addingsalt. Here we have to store this salt also. So here we have 
    two ways- 1) we can use the same salt for multiple users & 2) we can use the different salts for multiple users. If we use the same salt for 
    the all users, there are high chances that the multiple users can have the same password, so if we use the same salt for multiple users then
    the hashcode for multiple users will be same, and if the hacker cracks the hashcode by doing all combinations then if he matches this hashcode
    then he can get the access of multiple users at a time, If the hacker stoles the salt also then he can crack the password of multiple users at
    a time. So here we will use the different salts for multiple users to generate the hashcode. So here the hashcodes for multiple users will be 
    completely different, but the hacker can crack the password now also using the brute force attack, but he can crack the single password at a 
    time, he can't crack the password of multiple users at a time. but here we have to store the all salts in the database, there is no need of 
    storing the salt in encrypted form, we can put it openly in database becoz if hacker gets this salt also he can't crack the password, for 
    this also he have to do the all P&C's for all salts, if he cracked password also he can get only one user's password at a time. So we will
    use the multiple salts for multiple users and we will store the hashcode of password + salt in the database, And when user enters the login
    credentials, we will add the salt to the entered password and we will generate the hashcode of the password + salt and we will compare it
    with the hashcode present in the database, if the hashcode matches then we will allow the user to login, otherwise we won't allow to login.


**/}

const bcrypt = require('bcrypt');

const password = "rohit@123";

async function Hashing(){
console.time("hash");

const salt = await bcrypt.genSalt(10); // Here by using "await bcrypt.genSalt(10);" we will generate the salt and we will pass it in the 
// "await bcrypt.hash(password,salt);" and it will generate the hashcode by using salt and password and we will store it in the database,
// this is one method. Another method is we will generate the hashcode by using "const hashpass = await bcrypt.hash(password,10);" like below.
// Here if we give "const hashpass = await bcrypt.hash(password,10);" then it will generate the salt automatically and by using that salt and 
// password it will generate the hashcode.
const hashpass = await bcrypt.hash(password,salt);
//const hashpass = await bcrypt.hash(password,10); // here this bcrypt.hash(password,10); will automatically generate the hashcode of the password and 
// it will add the salt also. This will take some time to generate the hashcode, so we have to write await and wrap it async function. And here
// it will generate the different hashcode's for Same passwords also. If we run this function multiple times, then it will generate the different
// hashcode for every function call even if it have the same password also like- 1)$2b$10$BT.6vGpLoOG/xv26TcZ0M.Qc2M3U884LcEtElAgw5Qumn4LlKlYHW
// this is for first call , and 2) $2b$10$RFF6fhxYDBuVbvJyl2j78u536zgv/b8gJAxUQXHHHicDnGItE89h2 this is for second call, here the password are 
// same but the hashcode are different. Here 10 in "bcrypt.hash(password,10);" is known as the round of hashing. Here this rounds indicates the
// number of times the hashing algorithm will be applied and the time take by different rounds to generate the hashcode is like - rounds = 8 : ~40 hashes/sec,
// rounds = 9 : ~20 hashes/sec, rounds = 10 : ~10 hashes/sec, rounds = 11 : ~5 hashes/sec, rounds = 12 : ~2-3 hashes/sec, rounds = 13 : ~1 sec/hash,
// rounds = 14 : ~1.5 sec/hash, rounds = 15 : ~3 sec/hash,, rounds = 25 : ~1 hour/hash, rounds = 31 : ~2-3 days/hash. Here the hashcode will become
// more complex if the rounds are more. Generally we will use 10 to 12 rounds to generate the hashcode. Here if the round is 10, then the hashing
// algorithm will run 2^10 times to generate the hashcode. if the round is 11, then the hashing algorithm will run 2^11 times to generate the hashcode.
// If the rounds value increases then the time to generate the hashcode also increases. To know the exact time to generate the hashcode we will write
// console.time("hash"); before the "const hashpass = await bcrypt.hash(password,10);" and we will write console.timeEnd("hash"); after the 
// "const hashpass = await bcrypt.hash(password,10);". So here if we put the round value as 31, then it will generate the hashcode after 2-3 days
// and to get this hashcode the hashing algorith will run 2^31 times. So here the hacker also get the hashcode after 2-3 days to crack the password
// for only one attempt, like this hacker has to do multiple number of attempts to crack the password using brute force attack, But we won't use
// this 31 rounds, we will use only 10 to 12 rounds becoz if the user enters the login credentials then we have to check the hashcode, so here
// the time taken by hashcode to generate the hashcode is too long (2-3 days), so we won't use rounds 32, we will use only rounds 10 to 12.
console.timeEnd("hash");
console.log(salt);
console.log(hashpass);
//$2b$10$0fSPIFNgIARmPVli2WPvUu is the hashcode of salt and  $2b$10$0fSPIFNgIARmPVli2WPvUuGmScfRQfgeCwv82uJgEigMs25wSGNAu is the hashcode of 
// password + salt for first function call, for every function call this values will be completely different. Here this hashcode contains every 
// information like - $2 tells about the version of bcrypt we are using, $10 tells about how many rounds we implemented, "0fSPIFNgIARmPVli2WPvUu"
// is the hashcode of salt and it contains 22 characters, And "GmScfRQfgeCwv82uJgEigMs25wSGNAu" is the actual hashcode of the password and it 
// contains 32 characters, And this complete information is stored in the database, becoz when the user enters the login credentials, we have to
// generate the hashcode and we will compare that hashcode with the hashcode present in the database, so while generating the hashcode at login time
// we will use this $2, $10 and salt (0fSPIFNgIARmPVli2WPvUu) to generate the hashcode. This is the reason why we store this all stuff in the database.

const ans = await bcrypt.compare(password, hashpass); // here this is used to check the entered password is correct or not. This will be done 
// like first it will generate the hashcode of the entered password using the information ($2b$10$0fSPIFNgIARmPVli2WPvUu) present in the hashpass 
// and it will compare the newly generated hashcode with the hashpass (hashcode present in database), if both are same then it will true, otherwise
// it will return false.
console.log(ans);
}
Hashing();


{/** 
    JWT token and cookies:
    A JSON Web Token (JWT) is a compact, URL-safe means of representing claims to be transferred between two parties. It's a standard (RFC 7519) 
    used to securely transmit information between a client and a server as a JSON object, often for authentication and authorization. Here whenever
    the client connects the server by entering login details, the server will generate the jwt token and gives that token to the client, and when
    the client sends the msg along with this jwt token to the server, and the server will verify the client using this jwt token. And this jwt token
    are not stored in the database, they are automatically generated, i.e they are stateless. This jwt is just a string. The structure of JWT token 
    --> "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0.KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30"
    eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9 --> Header & eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWUsImlhdCI6MTUxNjIzOTAyMn0 --> playload
    & KMUFsIDTnFmyG3nMiGM6H9FNFUROf3wh7SmqJp-QV30 --> Digital signature. Jwt format looks like --> JWT: Header.playload.digitalsignature.
    And jwt.io is it's official website. This jwt token contains three fields, first field is header part & second field is the playload & the last
    field is the digital signature. Once the client enters the password and username, and for the next requests we didn't want to ask the client to enter
    the username and password everytime, so to solve this problem we will use the jwt token and this token contains the innformmation of the user
    and the server will verify using this jwt token only whether the msg sent was original or fake. we didn't store the sensitive information like
    password, credit card number, etc... in the jwt token. Here the app.get("/login"), app.get("/chat"), app.get("/comment") these are called as 
    the Api endpoints. So here we will store the information (like- emailId, username, etc) of the user in the playload, here we don't save the 
    sensitive information of the user in playload. And this playload looks like object only like - playload: {user_name: rohit_negi9}. The digital
    signature is created by- first we will generate the hashcode of the Header+playload and we will encrypt that generated hashcode using the 
    server key. By this the hacker also can't hack the msg becoz he can get the information about header and playload and he can also generate the
    hashcode but he can't encrypt the hashcode becoz the hacker doesn't contains the server key. And when the client recieves this msg and the client
    will separate out the header and playload part and he will generate the hashcode of that header and playload part and he will encrypt that 
    hashcode and compare it with the digital signature sent by server, if both are same then the msg sent was correct. In this way the jwt token
    will work and this is the reason why the jwt token doesn't need any storage, it is stateless. protocols are of two types- statefull and stateless.
    statefull means it requires space and we have to maitain that state for example session_id, whereas the stateless means it doesn't requires any
    storage and we didn't need to manage it for example jwt tokens. Here only the digital signature is encrypted, and header & playload won't be
    converted into hashcode and they won't be encrypted. Here we will encode the header and playload using the "Base64" and at client we will 
    decode it. This jwt token also known as the access token. Here we can also fix the timeline for this token also, like it is valid for 1 day,
    7 days , or one month etc... Some websites will logout us for every 1 hour or 1day or after sometime. This logout will be possible becoz of 
    this token only, we will put the deadline for the token. Once the token time expires, we will logout automatically from their sites, but some
    websites like instagram, hotstar, won't put expiry date for the tokens, so we won't logout from their sites once we logged in until and unless we
    manually do the logout process.

    Note: Here when we are generating the hashcode, there is a possibility of getting the same hashcode for two different passwords, for example
    hashcode of mohan@123 and rohit@321 may get the same hashcode when we run the hash algorithm, this is known as hash collision. But occuring
    of this hash collision have very less chances. 
    
**/}



{/** 
    Refresh token:
    jwt token is also known as the access token. Here if we didn't give the expiry date for access token, then it will be valid until the user 
    logout. Here if the hacker gets the access of this jwt token, then he can get the information from the server. And if the user knows about 
    his account was hacked also he can't do anything becoz the token is stateless and it is generated using header & playload, so if the user
    changed his password also it doesn't effect the access token. This is the problem with the access token if we didn't give the expiry date. 
    So to solve this problem we will use the refresh token. Using the refresh token is optional, according to the requirement we will use the tokens.
    Here we can't able to invalidate the access token even if we know the token was hacked by others, it will be valid until the expiry time of 
    access token comes. Here multiple tokens can also be created for the same user for different devices, here in playload we will store the device
    information also and how many devices are accessing the server with same username, so here for device a new token will be generated. Here these
    all tokens contains the same header part but different playload part. So to solve this problem we will use mention the expiry date for the access
    token compulsorily, so if the hacker gets the access of the token also it will be expired after the expiry time. So here we will use the refresh
    token. Here when we login to the server, the server will generate the access token and refresh token automatically. here the access token is same
    as we discussed above and it contains some expiry time, and the refresh token contains the information about this access token and it's expiry
    time. Here the Refresh token also have the expiry time, here the expiry time of the access token will be very lessthan the expiry time of the 
    refresh token. And whenever the access token will expire, the refresh token will automatically generates the new access token with the same 
    expiry time. And the refresh token will also be generated automatically by the server after it expires. Here the refresh token will generates
    the random string (ex: abc@123), and to this string we will add the information like - expiry date of the refresh token, this token belongs 
    to which user, etc... as - abc@123:7days,rohit@321,etc.... And this string will be stored in the database. Here we will generate the hashcode
    of the string (abc@123) only, we won't generate the hashcode of expiry date, username etc... and we will store this hashcode along with the 
    all information about refresh token in the database. Here we won't generate the hashcode of expiry date, username etc... becoz if we generate
    the hashcode then it can't be converted back to original string and we don't know the expiry date & username etc... So here whenever we change
    the password the server will remove this refresh token from the database and generates the new refresh token and stores it in the database. 
    Once the server creates the access token and refresh token, whenever the client sends request to the server he only sends the access token , 
    & whenever the access token expires, the refresh token will be sent to the server and the server will understand by seeing the refresh token 
    i.e to create the new access token. In this manner, the refresh token and access token will work together. So here the main advantage of the 
    refresh token is that will become invalidate when the user changes its password, so here if the hacker gets the access of the refresh token
    also we can make it invalid by changing the login password. Access token can't be invalidated by changing the password, we can only invalidate
    the refresh token by changing its password, this is the reason why we put the expiry time for the access token as 30min or 1 hour, becoz the
    hacker will have only 30min or 1hour of access of server, after that it will be expired and we will put the refresh token time as 3days or 1 week.

    Header.Playload.Digitalsignature  ---> this is the format of jwt token/access token. It won't be stored in the database.
    abc@123:7days,rohit@321,etc....   ---> this is the format of refresh token, here this abc@123 will be stored in the form of hashcode in database
    and 7days,rohit@321,etc.... will be stored as it is in the database.

    Here to make the access token also invalidate whenever the user changes password, then we have to create the new architecture, i.e we will store
    the information of access token in database and whenever the request comes from the client we will check for the access token is present in database
    or not, if it is present in the database then it is valid otherwise it is not valid. but here we have to call the database for every request
    but if we didn't store the information of access token in the database then there is no need to call the database for every request, we will 
    call the database only when the refresh token was send (i.e the access token was expired). But here if we didn't store the information of access
    token in the database then it will be valid until its expiry time comes even if the hacker gets its access , but if we store the information 
    of access token in the database then it will become invalid when the user changes its password. But if the database was called for every request
    then the user expierience may be affected. So every architecture has its own pro's and con's. We have to choose accordingly. Here if the access
    token was hacked by hacker and hacker can change the password and create new password, to avoid this problem we will ask the old password 
    and new password whenever request to change the password will come or we will send an otp to the user's mobile number for verification. In this
    way we will solve the problems.

    The session based authentication (session_id) will be prefered by the banking systems, here the user will be logged out after the session time
    completes and this session time will be very less like - 10 min to 15 min. In this architechture, the concept of token will not present, here
    the tokens won't be generated. In this we will follow the older architecture only, i.e session authentication becoz the banking systems contains the
    sensitive information. This session_id concept is very slow and highly secured. Here the session_id (or a token) will be generated when we login
    and we will store this session_id in the database along with its expiry time, and for every request we will use this session_id for verification
    of the user and whenever this session_id will expire, the user will be logged out automatically.
**/}


{/** 
    Rate limiter:
    when a person sends the unlimited requests to our site within very short period of time, to damage or to stop our sites and this user and be
    authenticated (i.e user of our site only), so to stop this type of incidents we use the rate limiter. He will do this by using a for loop also
    through get request, i.e he will set for loop for 100000 requests and our system can't handle this much of requests, so to solve this problem
    we will use the Rate limiter.

    1) Token bucket: first approach
    this token bucket contains the tokens and when the request comes from the client, here that request will first take the token from token bucket
    and then it will comes to the server, and when the all tokens are completed and the token bucket is empty then no other request will be come
    to the server until the token is present, and when the clients request is served then the token alloted to that request will be kept back into
    the token bucket. this is the algorithm of token bucket. Here the token bucket contains the fixed no of tokens which can be handled by the server,
    i.e the no.of requests the server can handle that many tokens only be placed in the token bucket. But this is not a good approach becoz the hacker 
    can send all the requests which can be handled by the server (i.e how many tokens are present) and the server will give solve the cliets request
    and the hacker will send the new request immediately and like this the server works continuesly and the real user's can't access the site, this
    is the problem with this token bucket. Here the system won't crash but becomes very busy in solving the requests of the hacker only. This is the
    reason why we won't use token bucket concept.

    2) Fixed window: Second approach
    Here we can put the restricions like- The authenticated user can send only the limited no.of requests per hour by tracking
    their id. And here the id will be ip address only becoz if the users hits only the login page multiple times then we didn't have the credentials
    & cookies of the user, so we can't have the objectid or any other details of the user, so we will use the ip address only to track the user.
    Here when the user sends get request of the login page, that get requests contains the ip address of the user and we can access it by "req.ip"
    And here we will store the ip addresses of the user in the redis database along with the "time to live (i.e after how much time we have to 
    remove this ip address)" & value (i.e no.of times the request hit by the same ip address). And whenever the request come from the user , the
    Rate limiter( a piece of code ) will check the ip address and check it in the redis database, if it's value is more than the limit value then
    the Rate limiter won't consider it and if it's value is less than the limit value then it will allow us. It's table in redis will looks like-
    "IP value TTL". Here once the "time to live" reaches it's time limit, then the complete data will be removed from the redis database.And here
    we have to put the time gap between every two consecutive requests, so that the user can't send the multiple requests at a time. To achieve this
    we will store the time when the user hit our site and we will store that time by converting it to the seconds in the redis database along with
    value as- value= count:timegap (count is the no.of requests hit by the same ip address and timegap is the time when the user hit the request) by
    this when the user hit the site multiple times at a time , first we will register the details (ip count:timegap TTL) in the redis database and
    when the second request comes immediately we will check it in the redis database and we will reject it becoz the timegap factor is not fulfilled.
    This checking process will be done by the Rate limiter. And here we will store the count:timegap as a string and after the timegap is fulfilled
    (i.e the timegap is completed it's time) we will split it using "str.split()" and we will remove the timegap from redis database and we will
    store the count until the TTL is fulfilled. After TTL is fulfilled we will remove complete that row from the redis database. Here this is known
    as the fixed window algorithm, in this if the user send a request then from that first request time to one hour he can send the fixed no.of requests
    only and after completing that one hour, the user can hit the site within fixed no.of times only for another one hour from the time of first request,
    And once this one hour is completed then we will delete this data (ip count:timegap TTL) from the redis database. But there is a problem with this
    fixed window, i.e if the user hit the first request at 12:00 and we set the count as 60 i.e the user can hit the 60 requests only whithin one hour
    after the first request was hit, So here the user hit first request at 12:00 and he hit the next 59 requests at 12:59 and at 1:01 the user hit
    again 60 requests, so here in 2 min the user hit the site 119 times, this is the problem by using the fixed window. To solve this problem we will
    use the sliding window.

    3) sliding window: third approach
    In this the time won't be fixed like - from the first request time to next one hour the user can only send 59 requests. In this the window will
    slide for every one minute, i.e if the user sends first request at the 12:00 and second request at 12:05 then he can send only 59 requests from
    12:05 to 1:05 , the time is extended from 1:00 to 1:05, by this he can't send the 119 requests in 2 min like he did in the fixed window. Here 
    when the user sends the request, then the sliding window will check the user's last one hour, if that user sends 60 requests in last one hour 
    then it won't allow user to send the new request anymore, otherwise it will allow. Here we have to store the time of the every request also becoz 
    to remove it from the redis after it's expiry. So to store this we will use the sorted_set , here we won't use the normal set becoz in normal set 
    the elements are arranged in unordered way. Another use of set is it won't allow the duplicates, i.e two same elements won't be present in set. 
    In sorted set the strings can also be present , we have to give the number to that string and number also becoz to arrange them as- "score:1 value:ram", 
    "score:2 value:3","score:3 value:5". Here based on this score the elements will be sorted in the redis database. Here the score can be duplicate but 
    the value's must has to be not duplicate, i.e the values should be unique. so if we give the same value then the old value will be remved and the 
    new value will added if the both old and new values are same. The use of this score is we can apply the Range query. Here the score can be given by 
    us also or we can allot this work to system also. So here we will give the current_time as the score and the ip_address as the key. So by using
    the range query we can delete this score and key, like- from 0 to 1:05(125565 sec) delete all the requests, here the time will present in the seconds.
    And here we have to give the value also and it should be unique so we can't give the username as value becoz for every request the username will
    be same and if the person hit's only the login page then we did't have the username also, so we can't give the username as value, And we can't
    give the current_time also as the value becoz the current_time will present in the seconds and the user can send the multiple requests within a
    second also so here the value (current_time) will be same if the user hit's the login page multiple times, so we won't take the current_time as 
    the value., And if the value's are same then in the sorted_set the old value will be updated with new value and the count will not increase, this
    is the problem we get if we give the same value's multiple times. So here we can make the combination of count & current_time, i.e we will combine
    both count & current_time and we will assing it to the value, but here to get the count value we have to call the data base, so here the database
    calling is needed, so this is also not an optimised one. Here we can use the combination of the current_time & math.random() as value and we will
    generate the big number by math.random() becoz to reduce the chances of getting same number, but here with this math.random() we have an problem
    i.e it will work based on an algorithm, it will take an intial_seed (as system clock) and performs opertion's on it and generate's the random number.
    the main problem with this is if it takes the current_value in milliseconds as a intial seed, then there is a high probability of getting the same
    number multiple times, i.e the random numbers will collide in this case. So here we will use the crypto library to generate the random value,
    the crypto library will generates the perfect random numbers which won't be same. We will use this crypto library to generate the otp's also.
    Here we can also create our own library, like - we have to take an water tank and put 100's of fishes in the water tank and whenever we want 
    the random number we have to click the pic of the water tank with the high resolution camera and we will generates the random number using an
    alogirthm, i.e the algorithm will see the position of every fish and generates a number for every fish and finally generates the random number.
    Here every time we will get the water tank pic's uniquely and no one can predict the image also. And here in redis database, the key,value,score
    will be stored as - key:ip_address = score:current_time value:current_time+random number.
**/} 