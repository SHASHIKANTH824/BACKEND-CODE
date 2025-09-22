{/**
// DOM Elements
const localVideo = document.getElementById('localVideo');
const remoteVideo = document.getElementById('remoteVideo');
const startBtn = document.getElementById('startBtn');
const callBtn = document.getElementById('callBtn');
const hangupBtn = document.getElementById('hangupBtn');
const acceptBtn = document.getElementById('acceptBtn');
const rejectBtn = document.getElementById('rejectBtn');
const incomingCallDiv = document.getElementById('incomingCall');

// WebRTC Variables
let localStream;
let pc;
let currentOffer = null;
const socket = io();

// Twilio ICE servers configuration
const iceServers = [
  { urls: 'stun:global.stun.twilio.com:3478' }, // this is the url link of STUN server, and this is free.
  { // Here TURN servers are paid. For this we have to login to the "console.twilio.com"
    urls: 'turn:global.turn.twilio.com:443?transport=tcp', // we can get this url, username, credentials by running the twil.js file in terminal.
    username: '3dffc1fb13ad53962578746d9e4c2f43e4372ab1d176d0211ceedc80bb5d0e28',  
    credential: 'IPHveYELWkWxU0YcqYbZlFbCV2/wQqgjI2takUzQmIk=' // this is the password.
  }
];

// Set up signaling listeners IMMEDIATELY
socket.on('offer', handleIncomingOffer); // Here this will handle the incoming offer ('details about data') in clients side.
socket.on('answer', handleAnswer); // Here this will listen the offer in clients side.
socket.on('candidate', handleCandidate); // Here this will listen if any candidate information is not came or not. 

// 1. Start Camera
startBtn.onclick = async () => {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ // Here we already have the API's in the browser to get the camera access & mic access.
        // "navigator.mediaDevices.getUserMedia({})" this will ask us to on the mic and camera before starting the video call.
      video: { width: 1280, height: 720 }, 
      audio: true 
    });
    localVideo.srcObject = localStream; 
    callBtn.disabled = false;
    startBtn.disabled = true;
  } catch (err) {
    console.error("Camera error:", err);
    alert("Could not access camera/microphone. Please check permissions.");
  }
};

// 2. Start Call (Caller)
callBtn.onclick = () => {
  pc = new RTCPeerConnection({ iceServers }); // When we click on the start button, "RTCPeerConnection({ iceServers });" will do all connections (p2p).
  hangupBtn.disabled = false;
  callBtn.disabled = true;
  
  // Add local stream to connection
  localStream.getTracks().forEach(track => {
    pc.addTrack(track, localStream); // This will send our video to the client.
  });
  
  // Setup remote stream
  pc.ontrack = event => {
    remoteVideo.srcObject = event.streams[0]; // This will show the video comming from client.
  };
  
  // Exchange ICE candidates
  pc.onicecandidate = ({ candidate }) => { // This will share our candidate information to the client.
    if (candidate) {
      console.log(candidate);
      socket.emit('candidate', candidate);
    }
  };
  
  // Create and send offer
  pc.createOffer() // This will create the offer
    .then(offer => pc.setLocalDescription(offer)) // Here we will store the created offer in local stream description.
    .then(() => {
      socket.emit('offer', pc.localDescription); // This will send the created offer to the client.
    })
    .catch(err => console.error("Offer error:", err));
};

// 3. Handle incoming offer (Callee)
function handleIncomingOffer(offer) {
  
  currentOffer = offer;
  incomingCallDiv.classList.remove('hidden'); // Here intially the "AcceptBtn & RejectBtn" is disabled, so when call comes this line will show that buttons.
}

// 4. Accept incoming call (Callee)
acceptBtn.onclick = async () => {
  if (!currentOffer) return; // Here if the offer details not come, then it will return back.
  
  // Hide incoming call UI
  incomingCallDiv.classList.add('hidden');
  
  // Start camera if not already started
  if (!localStream) {
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 },
        audio: true 
      });
      localVideo.srcObject = localStream;
      startBtn.disabled = true;
    } catch (err) {
      console.error("Camera error:", err);
      alert("Could not start camera for the call");
      return;
    }
  }
  
  // Create peer connection
  pc = new RTCPeerConnection({ iceServers }); // Here this will do all the peer-to-peer connections we needed. "RTCPeerConnection({});" will handle
  // the everything like- fetching ip address, STUN ip address, TURN ip address, etc...
  hangupBtn.disabled = false;
  
  // Add local media
  localStream.getTracks().forEach(track => {
    pc.addTrack(track, localStream); // Here this will add the video frames to the "RTCPeerConnection({ iceServers });" and the RTCPeerConnection({ iceServers });
    // will send that frames to the client2. 
  });
  
  // Setup handlers
  pc.ontrack = event => {// Here this will handle the video coming from client. Here the "RTCPeerConnection({ iceServers });" will add the video coming
    // from the cliet2 to the client1.
    remoteVideo.srcObject = event.streams[0]; 
  };
  
  pc.onicecandidate = ({ candidate }) => {
    candidate && socket.emit('candidate', candidate); // This will share the candidate information i.e ICE candidate.
  };
  
  // Process the offer
  try { // Here this will process the offer came from the client2 and store it in the "RTCPeerConnection({ iceServers });" 
    await pc.setRemoteDescription(currentOffer); // this will set information came from client in the description of the remote.
    const answer = await pc.createAnswer(); // for the offer came we have to generate the answer (like- i agree with you ).
    await pc.setLocalDescription(answer); // The generated answer will be set in the description of local.
    socket.emit('answer', answer); // we will send the answer to the client2.
  } catch (err) {
    console.error("Answer error:", err);
  }
  
  currentOffer = null;
};

// 5. Reject incoming call
rejectBtn.onclick = () => {
  currentOffer = null;
  incomingCallDiv.classList.add('hidden');
};

// 6. Handle answer (Caller)
function handleAnswer(answer) {
  if (pc) {
    pc.setRemoteDescription(answer); // Here we are storing the answer came from client in the remote description.
  }
}

// 7. Handle ICE candidates
function handleCandidate(candidate) {
  if (pc) {
    pc.addIceCandidate(new RTCIceCandidate(candidate)); // Here the ice candidate information came from the client is stored.
  }
}

// 8. End Call
hangupBtn.onclick = () => {
  // Close peer connection
  if (pc) {
    pc.close(); // This will close the all connections made.
    pc = null;
  }
  
  // Stop remote video
  remoteVideo.srcObject = null;
  
  // Stop local tracks and reset camera
  if (localStream) {
    localStream.getTracks().forEach(track => {
      track.stop(); // This releases the camera/mic, i.e cam & mic are stopped
    });
    localStream = null;
    localVideo.srcObject = null; // Clear local video
  }
  
  // Reset UI state
  hangupBtn.disabled = true;
  callBtn.disabled = true;
  startBtn.disabled = false; // Allow restarting camera
  
  // Reset call UI
  incomingCallDiv.classList.add('hidden');
  currentOffer = null;
};

// Cleanup on page close
window.onbeforeunload = () => {
  socket.disconnect();
  if (pc) pc.close();
};

 */}


 // DOM Elements
const localVideo = document.getElementById('localVideo');
const remoteVideo = document.getElementById('remoteVideo');
const startBtn = document.getElementById('startBtn');
const callBtn = document.getElementById('callBtn');
const hangupBtn = document.getElementById('hangupBtn');
const acceptBtn = document.getElementById('acceptBtn');
const rejectBtn = document.getElementById('rejectBtn');
const incomingCallDiv = document.getElementById('incomingCall');

// WebRTC Variables
let localStream;
let pc;
let currentOffer = null;
const socket = io();

// Twilio ICE servers configuration
const iceServers = [
  { urls: 'stun:global.stun.twilio.com:3478' },
  { 
    urls: 'turn:global.turn.twilio.com:443?transport=tcp',
    username: '42753d4b2d9af79ebb0798b7e13c586ae6ede34ca11fa637ccb9589083a013d3',  
    credential: 'jDpF3H9E7T9thN+44cpX5tfiUwDYycgr3XxWerIvYbQ=' 
  }
];

// Set up signaling listeners IMMEDIATELY
socket.on('offer', handleIncomingOffer);
socket.on('answer', handleAnswer);
socket.on('candidate', handleCandidate);

// 1. Start Camera
startBtn.onclick = async () => {
  try {
    localStream = await navigator.mediaDevices.getUserMedia({ 
      video: { width: 1280, height: 720 },
      audio: true 
    });
    localVideo.srcObject = localStream;
    callBtn.disabled = false;
    startBtn.disabled = true;
  } catch (err) {
    console.error("Camera error:", err);
    alert("Could not access camera/microphone. Please check permissions.");
  }
};

// 2. Start Call (Caller)
callBtn.onclick = () => {
  pc = new RTCPeerConnection({ iceServers });
  hangupBtn.disabled = false;
  callBtn.disabled = true;
  
  // Add local stream to connection
  localStream.getTracks().forEach(track => {
    pc.addTrack(track, localStream);
  });
  
  // Setup remote stream
  pc.ontrack = event => {
    remoteVideo.srcObject = event.streams[0];
  };
  
  // Exchange ICE candidates
  pc.onicecandidate = ({ candidate }) => {
    if (candidate) {
      console.log(candidate);
      socket.emit('candidate', candidate);
    }
  };
  
  // Create and send offer
  pc.createOffer()
    .then(offer => pc.setLocalDescription(offer))
    .then(() => {
      socket.emit('offer', pc.localDescription);
    })
    .catch(err => console.error("Offer error:", err));
};

// 3. Handle incoming offer (Callee)
function handleIncomingOffer(offer) {
  
  currentOffer = offer;
  incomingCallDiv.classList.remove('hidden');
}

// 4. Accept incoming call (Callee)
acceptBtn.onclick = async () => {
  if (!currentOffer) return;
  
  // Hide incoming call UI
  incomingCallDiv.classList.add('hidden');
  
  // Start camera if not already started
  if (!localStream) {
    try {
      localStream = await navigator.mediaDevices.getUserMedia({ 
        video: { width: 1280, height: 720 },
        audio: true 
      });
      localVideo.srcObject = localStream;
      startBtn.disabled = true;
    } catch (err) {
      console.error("Camera error:", err);
      alert("Could not start camera for the call");
      return;
    }
  }
  
  // Create peer connection
  pc = new RTCPeerConnection({ iceServers });
  hangupBtn.disabled = false;
  
  // Add local media
  localStream.getTracks().forEach(track => {
    pc.addTrack(track, localStream);
  });
  
  // Setup handlers
  pc.ontrack = event => {
    remoteVideo.srcObject = event.streams[0];
  };
  
  pc.onicecandidate = ({ candidate }) => {
    candidate && socket.emit('candidate', candidate);
  };
  
  // Process the offer
  try {
    await pc.setRemoteDescription(currentOffer);
    const answer = await pc.createAnswer();
    await pc.setLocalDescription(answer);
    socket.emit('answer', answer);
  } catch (err) {
    console.error("Answer error:", err);
  }
  
  currentOffer = null;
};

// 5. Reject incoming call
rejectBtn.onclick = () => {
  currentOffer = null;
  incomingCallDiv.classList.add('hidden');
};

// 6. Handle answer (Caller)
function handleAnswer(answer) {
  if (pc) {
    pc.setRemoteDescription(answer);
  }
}

// 7. Handle ICE candidates
function handleCandidate(candidate) {
  if (pc) {
    pc.addIceCandidate(new RTCIceCandidate(candidate));
  }
}

// 8. End Call
hangupBtn.onclick = () => {
  // Close peer connection
  if (pc) {
    pc.close();
    pc = null;
  }
  
  // Stop remote video
  remoteVideo.srcObject = null;
  
  // Stop local tracks and reset camera
  if (localStream) {
    localStream.getTracks().forEach(track => {
      track.stop(); // This releases the camera/mic
    });
    localStream = null;
    localVideo.srcObject = null; // Clear local video
  }
  
  // Reset UI state
  hangupBtn.disabled = true;
  callBtn.disabled = true;
  startBtn.disabled = false; // Allow restarting camera
  
  // Reset call UI
  incomingCallDiv.classList.add('hidden');
  currentOffer = null;
};

// Cleanup on page close
window.onbeforeunload = () => {
  socket.disconnect();
  if (pc) pc.close();
};