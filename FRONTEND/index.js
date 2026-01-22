const chatToggle = document.getElementById('chat_toggle');
const chatWindow = document.querySelector('main');
const chatBox = document.getElementById('chat_box');
const chatForm = document.getElementById('chat_input');
const userInput = document.getElementById('user_input');

chatToggle.onclick = () => {
    chatWindow.classList.toggle('active');
};
chatForm.onsubmit = async (e) => {
    e.preventDefault();
    const text = userInput.value.trim();
    if (!text) return;
    appendMessage(text, 'user-msg');
    userInput.value = '';

    try {
        const response = await fetch('/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: text })
        });
        const data = await response.json();
        appendMessage(data.reply, 'bot-msg');
    } catch (error) {
        appendMessage("Connection error");
    }
};

function appendMessage(content, className) {
    const msg = document.createElement('p');
    msg.className = className;
    msg.textContent = content;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
}