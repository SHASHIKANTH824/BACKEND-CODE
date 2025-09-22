{/**
    1) single processor: 1 thread, i.e ek bar me ek hi task ko execute kar sakthe hai. so if the device have single processor then it can excute 
    the single task at a time. so if we run multiple tasks at a time then it will use the concept of context switching, i.e it will run one task for
    few milliseconds and then it will switch to another task and then again it switch to first task for few milliseconds. so the three tasks will
    be executed by context switching. this will be done very fastly, i.e for us it lokks like all the tasks are running at the same time. if the
    device have dual processor then it will run two tasks parallely and incase of octacore then it will execute 8 tasks parallely. if there are
    more than 8 tasks, then octacore will also use the concept of context switching. the huge apps for example pubg game, we will write the
    complete code of pubg game into multiple chunks (parts), so that the RAM can be taken these small parts and execute the code and gives smooth 
    performance, but if we don't write the code into small parts then the RAM will not be able to execute the task and the system will be hangged. 

    2)single threaded and multi threaded: process is part of program to be executed and the thread is the subset of this process. process ke andhar
    thread present hote hai. each thread belongs to exactly one process. thread is a smallest unit of task which we can complete. each process will
    have multiple tasks to perform, so if the process have single thread, then it will use the concept of context switching. if the process is
    multi-threaded then it can perform the multiple tasks parallely. if the device have single processor then it can't execute the multithreades, i.e
    it can't run parallely multiple threads, in this case context switching will be used. here for a single process multiple processors can also be
    allocated. this all proccess allocation and de-allocation is done by the system (OS). 
    
    Here the Node js (& V8 engine) is a single threaded, but it gets power of multithreaded with the hep of browser, here the browser will provide
    this multithreaded property to the Node js.
    **/}