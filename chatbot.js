
document.addEventListener("DOMContentLoaded", function () {

    console.log("Novalles AI connected!");

    const chatButton = document.getElementById("chat-button");
    const chatWindow = document.getElementById("chat-window");
    const closeChat = document.getElementById("close-chat");
    const expandChat = document.getElementById("expand-chat");

    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatMessages = document.getElementById("chat-messages");

    // CHECK ELEMENTS

    if (![chatButton, chatWindow, closeChat, expandChat,
          chatForm, chatInput, chatMessages].every(Boolean)) {
        console.error("Chatbot HTML elements not found.");
        return;
    }

    // OPEN AND CLOSE CHAT

    function setChatOpen(open) {

        chatWindow.hidden = !open;

        chatButton.setAttribute(
            "aria-expanded",
            String(open)
        );

        if (open) {
            chatInput.focus();
        } else {
            chatButton.focus();
        }

    }

    chatButton.addEventListener("click", function () {
        setChatOpen(chatWindow.hidden);
    });

    closeChat.addEventListener("click", function () {
        setChatOpen(false);
    });

    // EXPAND CHAT

    expandChat.addEventListener("click", function () {

        const expanded = chatWindow.classList.toggle("expanded");

        expandChat.setAttribute(
            "aria-label",
            expanded ? "Reduce chat" : "Expand chat"
        );

    });

    // CLOSE WITH ESCAPE

    chatWindow.addEventListener("keydown", function (event) {

        if (event.key === "Escape") {
            setChatOpen(false);
        }

    });

    // ADD MESSAGE

    function addMessage(text, className) {

        const message = document.createElement("div");

        message.className = className;
        message.textContent = text;

        chatMessages.appendChild(message);

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }

    // SEND MESSAGE

    chatForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const message = chatInput.value.trim();

        if (!message) return;

        addMessage(message, "user-message");

        chatInput.value = "";

        setTimeout(function () {

            addMessage(
                "Thank you for contacting Novalles Technology! How can we help your business?",
                "ai-message"
            );

        }, 800);

    });

});
