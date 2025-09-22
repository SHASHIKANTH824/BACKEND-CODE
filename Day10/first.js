{/** 
    Database:
    A database is an organized collection of data, typically stored electronically in a computer system, that is managed by a database 
    management system (DBMS). Databases are used to store, manage, and retrieve information efficiently and securely. They are essential 
    for organizing and accessing data in various applications and systems. here database is the physical storage and this data will be 
    arranged in this database using DBMS (database management system) application. And MongoDB is also for this purpose only like DBMS.
    we can run queries (requesting data from database, we will filter the data using query) on this database. here in file storage system
    we can't apply this queries and we can't filter out the data. In database, we can bring the data in bulk and we can update the data but 
    in case of the file storage system we can't bring the data in bulk , we have to select the filles individually. So this is the reason
    why we use the database instead of filestorage system. In database we can access the data by using commads but in file storage system 
    we have to access the data manually. This database is stored in the form of bits in memory and the arrangement will be done by DBMS.
    we will run the queries on this database using the DBMS. here server will request to DBMS to bring the data and DBMS will bring the data
    from the database and give it to server. Here the mongoDB will play the role of the DBMS. In generally we will use the term database 
    which includes both database and DBMS. dono ko milake hum database kahte hain. Here we can't use excel sheet also to store the data
    even though we can run the queries on it becoz it also have limitations like- we can't edit the excel sheet simultaneously, i.e the access 
    of excell sheet will be present with many users, so multiple users will edit the excel sheet simultaneously, but it won't allow this, the 
    excel sheet will not allow the overwriting, but database will allow this, and in excel sheet we can't write the number after string like
    rohit@123. This excel sheet is capable for small storage only, for big files we can't use the exxcel sheet, it will be crashed (becomes 
    slow) if many users will access it. In database we can store the video in binary format, but we won't store it becoz we can't separate 
    out the video by using the queries, i.e the videos can't be filtered out, thats why we will store the video link in place of the video in
    database. Another reason for why we won't store the video in database is the size of the video, if the size of the video is larger then 
    the size of database becomes larger and when we apply the queries on the database it will bring the data in small qauntities due to big
    sizes,i.e here the RAM will execute the all this operations and if the size of the video is 300MB then it will bring the only 10 to 20 
    rows at a time due to large size, and if we put the video link inplace of the video then the size of each row becomes very less and the 
    data will be brought in bulk to the RAM at a time. Due to this reason we keep the links of videos and photos inplace of the original 
    videos and photos. Here by using only queries we can't filter out the videos and images, for filtering the videos and images we requires
    the need of Machine learning(ML) algorithm, but it will take more time, by this our application will become very slow. Due to this all 
    reasons we will store the vidos and photos in the file storage system and we will put the links of those videos and photos in the database.
    These videos and photos comes under the category of unstructered data and the remaining all the theory part (like - name, amount, etc...)
    will comes under the structered data. This is the reason why we store the unstructered data in the file storage system and the structured 
    data in the database. Here for every video there exists a meta data and actual data, the meta data consists of name of the video, length
    of the video, video format(240p, 1080p, etc..), video creation date etc... and the actual data consists of the video itself. Here the meta 
    data will present in the structured format and the actual data will present in the unstructured format. we will store the meta data in the 
    database and actual data in the file storage system. videos will come under semi-structred data also, means the meta data and actual data.
    We will put the video in the unstructured data if we don't want to store the meta data and if we want to store the meta data, then we will 
    store the video in the semi-structured data.

    File storage system:
    A file storage system is a method of organizing and storing data on a computer or network, using a hierarchical structure of files and
    folders. It's the most common way people interact with storage, allowing users to easily locate and manage files through a path-based 
    system. In this we will mostly store the unstructured data like- videos, photos.

    ACID property:
    "A" means atomcity, "C" means consistency, "I" means isolation, "D" means duraility. Atomicity means A transaction is treated as a single, 
    indivisible unit of work. Either all operations within the transaction are completed successfully, or none of them are. If any part of the 
    transaction fails, the entire transaction is rolled back to its initial state, preventing partial updates. consistency means the data should
    be in the consistent state, i.e the data should present in the consistent state before and after the transaction, i.e after calculating
    the amount, it has to be correct(same) before and after the transaction. Isolation means if two users are checking the amount of anyone 
    person then both can't check the data simultaneously, after the complete execution of one transaction, the another one will read the data
    and executes the transaction. There are many techniques to achieve this one is locking mechanism, i.e if one user is checking the amount
    of anyone person then the amount will be locked and the other user can't check the amount of that person, After completing the writing 
    operation of one user , the amount will be unlocked and the other user can check the amount of that person. Durability means the data 
    should be in the consistent form even after the failure of the system, for this we will create the replica's (copies) of the data in the
    different locations.

    SQL:Structured query language (SQL) is the programming language that makes up all SQL databases, also known as relational databases, which 
    store and process highly structured data in tabular rows and columns, much like that of a spreadsheet. Here the mongoDB is the noSQL database.
    we will use the SQL database and mongoDB database according to the situations. For bank transactions we will use the SQL database, i.e in the
    online banking system we will use the SQL database to store the transaction history.the SQL database will follow this ACID property to store
    the data of online banking system. Here we won't use this SQL databases for apps like - instagram, facebook etc... becoz in this apps the
    new features will be added frequently and the app updation will occur frequently, so when we want to add the new feature like dislike button,
    then we have to add a new coloum in the SQL database to add the dislike button for every video present in that app, this will be very pain point.
    In SSD (secondary memory), this rows will not be stored in the form of array (C++ array not javascript array) becoz the size of element in 
    array is fixed and the size of each row can be increased when the new feature is added , So they are mapped with the addresses. So if even 
    one colum is increased then the whole table should be updated and the each row will be added with a new box in the SSD i.e the size  of each 
    row in memory also should be increased or a new memory should be allocated to each row. This is a headeche for the developers. 
    So here the introduction of mongoDB will be happened. In mongoDB there will be no columns and rows, instead the data will be stored in the 
    form of key-value pairs. The mangoDB is known as the noSQL (not only sequel) database. Here the concept of normalization will come. Normalization, 
    in the context of databases, is the process of organizing data to reduce redundancy and improve data integrity. It involves structuring a 
    database into tables and defining relationships between them according to specific rules. The goal is to minimize data duplication and 
    ensure that data is stored in a logical and efficient manner. normalization means arranging the data in such a way that the repeating data
    is eliminated and stored in one row(table) and the non-repeating data is stored in different table, and we will create the relationship
    between them by using the common ID or primary key(which is allocated uniquely to every name) or email_id or phone number. Like this multiple
    tables will be created and the relationship between this tables will be made by uniques keys in the SQL database. But the mongoDB will store
    the data just like json format(not exactly json format) but almost similar to json format. mongoDB doesn't contain the tables. In SQL we will
    say tables, but in mongoDB we will say it as the collections. In SQL we will say it as the rows and in mongoDB we will say it as the document 
    and the particular line in the document is called as the field. mongoDB won't follow the ACID property, but SQL will foloow it. SQL (mySQL) 
    is vertically scalable but horizontal scaling is most difficult in SQL, but in mongoDB it is easy to scale horizontally and vertically.
    Vertical scaling, also known as "scaling up," is a method of increasing the capacity of a single server or instance by adding more resources
    like CPU, memory, or storage and Horizontal scaling (scaling out) involves adding more servers to a system, distributing the workload across 
    multiple machines. here in SQL horizontal scaling is not possible becoz in SQL multiple tables will be present and the connection will be there
    between them, so if one table is present in the one server and the other table is present in the other server and this servers will present in
    different locations, so when the data is requested from the server, it will take time to fetch becoz the data is present in different servers.
    So it will take time to make the connections between the tables present in different servers, but with mongoDB this problem won't occur becoz
    we will store the information of the single user in the single document only. Here the concept of sharding will come. Sharding, in the context 
    of databases and distributed systems, refers to the practice of splitting a large database into smaller, more manageable pieces called "shards". 
    These shards are then distributed across multiple machines or servers, allowing for increased storage capacity, improved performance, and better
    scalability. Here in SQL the table can be this much large that it can't be fit into one server, so we will split the table into parts and we
    will keep it in the different servers. This splitting can be possible is SQL with the help of sharding. Here we must have to keep the replica's
    (copies) of the server in the different locations. In real world , two replicas will be created and stored. This creation of replica's is 
    known as the distributed database. Here there is also the advantage of this distributed database, i.e we can bring the data from the anyone
    server, by this we can reduce the load on the particular server. This will be done by the load balacer.A load balancer distributes network traffic 
    across multiple servers to prevent any single server from becoming overloaded. there will be challenges in the distributed database, like we 
    have to keep the replica's in sync with the main server, i.e if we update the data in the main server then we have to update the data in the
    replica's also. In case of the SQL databases, mainly in the online banking system, this replica's synchronisation is must. It should be updated
    at a time immediately without any delay incase of transaction (SQL), but in case of mongoDB (like - reels , likes, comments), it is not nesseccery
    to update the data immediately, if it takes some time also it is ok. So to maintain this sync, an architecture will be followed, i.e read and write 
    operations will be firstly done on the main server only and whenever this update occurs in main server, the main server will send the msg to
    the replica's to lock the read operation on them, and after the updation is completed on the all server's , the lock operation will be removed.
    But the mongoDB will be used mainly for the social media apps like - instagram, youtube, etc... so here it is not much important to update the 
    data immediately. Here the concept of CAP theorem will come. CAP theorem The CAP theorem, also known as Brewer’s theorem, is a principle that 
    applies to distributed databases and systems. It states that a distributed system can simultaneously guarantee at most two out of the following
    three properties: 1) Consistency: Definition: Every read receives the most recent write or an error. In other words, all nodes in the system reflect 
    the same data at the same time. Implication: After an update, every client sees the update immediately. This is similar to the behavior of a 
    single-node database. 2) Availability: Definition: Every request (read or write) receives a response—regardless of whether the response contains 
    the most recent data. Implication: The system is always operational and responsive. However, during certain failures, the data returned might not 
    be up-to-date. 3)Partition Tolerance: Definition: The system continues to operate even if network partitions (communication breakdowns between nodes) 
    occur. Implication: Since network failures are inevitable in distributed systems, partition tolerance is generally non-negotiable. here the 
    partition tolerance will say that, if the systems are failed to interact then which type of actions would you u like to take, i.e either 
    consistency or availability or both. Incase of banking websites, the consistency is must, i.e if the connection is failed between server
    then the websites will show the error as the server problem. But incase of mongoDB we will use the availability. mongoDB will not behave like
    this everytime, it is too flexible so that we can convert it from availability to consistency also. the correct form of mongoDB is it is 
    "not only sequel", but all will misunderstand like "no sequel", i.e it is more than the sequel. mongoDB can behave like sequel database also.
    mongoDB will have this power also. here this network partition will occur only in rare cases, but when this happens then the CP (consistency 
    and partition tolerance ) will work or AP (Availability and partition tolerance) will work. this will be depended on our configuration.


    when we do the query on database, we will use the operations like - insert, update, delete, search, range query, etc.... the range query 
    means we will work on the particular range, i.e when we apply the range query then the certain amount of data will be fetched from the 
    database. 

    1) time complexity for searching the data in SSD:
    So here when we store the data in SSD (secondary memory), we will store it in two ways - sorted form and unsorted form. So when 
    the data(N elements) is stored in unsorted form then the time taken to search the data, i.e time complexity will be o(N) (i.e we need to 
    check the every element to find the particular element). And if we sort the data based on the "id", then the time complexity will be O(N),
    This is not based on the binary search algorithm. The binary search algorithm works as - if we have 6 elements in array, then we will take
    the average of 0,6 and it is 3, here we confirmed that we have to go to the 3rd index, here to go to 3rd index we need to find the memory
    location of the 3rd index, this will be calculated as - (starting address + (3rd index * byte space taken by each element)). for example if
    the 6 elements addresses are 1000, 1004, 1008, 1012, 1016, 1020. here the 3rd index value is calculated as 1000 + (3 * 4) = 1012. Like this 
    we will find the address of the desired index and we will contnue the binary search. But this binary search will not work on the data we 
    stored in SSD becoz the size of the data we stored is not fix , one element will take 2byte, other element will take 4 byte. The document
    coming from the frontend can be of any size, So here we can't apply the Binary search. Even though the data is in sorted form, the time
    complexity will be o(N) only becoz the binary search is not applicable. Here we can't fix the size of the document comming from frontend,
    becoz the document can be of anysize. Binary search is applicable only if the size of the elements are fixed.

    2) time complexity for inserting the data in SSD:
       In unsorted form , the time complexity will be o(1) becoz the new element will inserted directly below all the ensorted elements. But if 
       we need to insert the data in sorted form then it will take o(N) time complexity becoz in sorted form we need to search the place where the
       new element will be fitted and aur baki elements ko niche kiskayenge.

    3) time complexity for deleting the data in SSD:
       In unsorted form , the time complexity will be o(N) becoz the element should has to be found first and then we will delete it and aur 
       baki elements ko uppar kiskayenge. But if we need to insert the data in sorted form then also it will take o(N) time complexity becoz in 
       sorted form we need to search the place where the element is present.

    3) time complexity to update the data in SSD:
       In both sorted form and unsorted form , the time complexity will be o(N) becoz the element should has to be found first and then we will 
       update it and aur baki elements ko niche kiskayenge if the updated element requires more space.
    
    So here there is no use of sorting becoz after sorting also the time complexity is o(N) only in maximum cases. So here we can solve this problem
    by taking the table of id and its address. This table contains the two columns - id & Address of that id. Here we can fix the size of the 
    each row becoz every element in the table is number, so there is no need of n=increasing the size of each element. So on this table we can 
    apply the Binary search algorithm. In this table also, each element contains the memory address. So in this case the time complexity will
    be log(N) only. By this we applied the Binary search on the SSD (Sorted and unsorted data). So here there is no need of sorting the data in
    SSD becoz the we are searching the address of the element in the table we formed and that table is in sorted form, i.e there is no need of 
    writing the data in array form in SSD. Aur baki sara elements ko niche ya uppar kiskaneki zarurat hi nahi hai in SSD while doing the insert
    and update operations. This kiskaneki kam hum table me karte hai while doing the insert and update operations, i.e we will sort the table 
    and new element will fixed at the correct place incase of table but in SSD it will added at last. Here in table we are using the array concept
    not in SSD, So the time complexity in inserting the id and addrees of new element in the table is o(N). So to solve this problem also we will
    use the BST (binary search tree) concept, but with this BST also we can't reduce the time complexity completely, in worst-case scenario the
    time complexity will be o(N) only in BST also if the tree grows on single side. So the best solution can be the AVL tree. AVL tree is a 
    self-balancing binary search tree where the heights of the two child subtrees of any node differ by at most one. This table concept and the 
    tree concept will be aplicable until the id is number, once the id becomes string then the table will become like messed up becoz the size
    of the row, i.e size of each element in the table is having the fixed size which can be stored the number without any problem as input. So by
    using the tree this problem will be solved, becoz the tree can be able to expand its size. here if the numbers are present as id then we will
    compare them based on the number for sorting, but if the strings are present as id then we will compare them based on the character (a,b,c,d,...)
    if starting two letters are same then it will go for next two letters.

    Here the table (id & address ) we created will known as the indexing becoz it is pointing to the database. The AVL tree we created is formed
    becoz to find which elemenet is present & where in the SSD. Here in AVL tree the node contains the id, address, left pointer and right pointer
    as (left pointer|id|address|right pointer) this will be there for every node(the row in the indexing table we created which points to the SSD).
    In this case the time complexity for every operation will be log(N), with this features also we didn't take the AVL tree for indexing (table)
    becoz here the size of each node will be of 40 to 60 bytes and it will be present in the block of size 4kb, so if we use the AVL tree each 
    node can be fitted in the block and when we read the block in RAM we need only 40 byte of data but here 4kb of data will be read at a time.
    So to save the time we will insert the multiple values(or ID's) in a single node. In AVL tree only one value(or ID) will be present in a node 
    but incase of B+ tree multiple values(or ID's) will be present in a single node. this is the reason why we use the B+ tree for indexing (table) 
    instead of AVL tree. the SSD structure will be like - there will be many concentric disc's (each disc is known as the track) and these discs 
    are divided into sectors, and we will give the names for sectors and tracks like - sector1, sector2, sector3 & track1, track2, track3 etc... 
    by this the curved boxes will be formed. The names for this curved box is given by its track name and sector name like -> track1-sector1 or 
    track2-sector1. the data will be stored in this curved boxes. All the curved boxes will have the same size. here the cpu will read the one box
    of data at a time. Here the cpu will read the data on the basis of this block not on the basis of byte (or bit). The size of this block 
    (curved box) is approximately 4KB. So the cpu can't read the 1 byte of data, it will read the data in bulk at a time (i.e one block of code 
    at a time). first we will bring this block into the RAM, and there we will perform the read and write operation on the block. this bringing the
    block(from SSD) into RAM is known as the I/O(INPUT/OUTPUT) operation and this i/o operation is very costly (slow process). In B+ tree, the leaf
    node will points to the actual data( the data present in the SSD), but internal nodes will point to the other nodes only. In B+ tree, if it
    contains n values then it will have n+1 pointers. here the extra pointer present in the leaf node will points to the next leaf node, i.e 
    this pointer will be used in the Range query (i.e bringing certain amount of data like - from id 1 to id 15). The main advantage of B+ tree
    is it will handle the Range query efficiently. But in B tree all the nodes will point to the actual data( SSD ) and in B tree the Range query 
    will not work efficiently. This is the difference between the B tree and B+ tree. becoz of range query, we avoid B tree also and we will choose 
    only B+ tree only for indexing.

    Here the Document present in mongoDB will look like json format only, but it is not the json format, it is the Binary json format ( BSON ).
    In this document we can add binary data also and we can add Date also.BSON stands for “Binary JSON,” and that's exactly what it was invented 
    to be. A BSON file is a binary representation of the corresponding JSON file. BSON's binary-encoded serialization format encodes type and 
    length information as well, which allows it to be traversed much more quickly compared to JSON.

    **/}