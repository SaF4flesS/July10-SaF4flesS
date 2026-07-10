// js1.js
const messages = document.getElementById('messages');
const nameInput = document.getElementById('name');
const messageInput = document.getElementById('message');
const sendButton = document.getElementById('send');

sendButton.addEventListener('click', () => {
    const name = nameInput.value.trim();
    const message = messageInput.value.trim();

    // ОШИБКА БЫЛА ЗДЕСЬ: переменной text не существовало. Заменено на message.
    if (message === '') {
        return;
    }

    const messageElement = document.createElement('div');
    messageElement.classList.add('message');
    
    // ОШИБКА БЫЛА ЗДЕСЬ: переменной text не существовало. Заменено на message.
    messageElement.textContent = `${name}: ${message}`;

    messages.appendChild(messageElement);
    messageInput.value = "";
});