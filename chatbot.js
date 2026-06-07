function sendMessage(){

    let input=document.getElementById("userInput");
    let message=input.value.trim();

    if(message===""){
        return;
    }

    let chatbox=document.getElementById("chatbox");

    chatbox.innerHTML +=
    `
    <div class="user-message">
        <span>${message}</span>
    </div>
    `;

    chatbox.innerHTML +=
    `
    <div class="typing" id="typing">
        Bot is typing...
    </div>
    `;

    chatbox.scrollTop=chatbox.scrollHeight;

    setTimeout(function(){

        document.getElementById("typing").remove();

        let response=getBotResponse(message.toLowerCase());

        chatbox.innerHTML +=
        `
        <div class="bot-message">
            <span>${response}</span>
        </div>
        `;

        chatbox.scrollTop=chatbox.scrollHeight;

    },1000);

    input.value="";
}

document.getElementById("userInput")
.addEventListener("keypress",function(e){

    if(e.key==="Enter"){
        sendMessage();
    }

});

function getBotResponse(message){

    if(message.includes("hello") || message.includes("hi"))
        return "Hello! How can I assist you today?";

    else if(message.includes("services"))
        return "We provide AI solutions, cloud computing services and web development.";

    else if(message.includes("cloud"))
        return "Cloud computing delivers computing resources over the internet.";

    else if(message.includes("price"))
        return "Prices vary depending on the selected service package.";

    else if(message.includes("contact"))
        return "You can contact us at support@company.com";

    else if(message.includes("hours"))
        return "We are available from 9 AM to 6 PM.";

    else if(message.includes("chatbot"))
        return "A chatbot is an AI system that interacts with users automatically.";

    else if(message.includes("ai"))
        return "Artificial Intelligence enables machines to learn and make decisions.";

    else if(message.includes("thank"))
        return "You're welcome!";

    else if(message.includes("bye"))
        return "Goodbye! Have a wonderful day.";

    else
        return "Sorry, I don't understand that question. Please try another query.";
}