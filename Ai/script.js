document.addEventListener('DOMContentLoaded', function() {
    const chatHistory = document.getElementById('chatHistory');
    const userInput = document.getElementById('userInput');
    const sendButton = document.getElementById('sendButton');
    const micButton = document.getElementById('micButton');
    const typingIndicator = document.getElementById('typingIndicator');
    
    // Initialize conversation history
    let conversationHistory = [
        { role: "user", parts: [{ text: "You are an entrepreneur counselor. Answer only business-related questions. For others, say 'Ask me only business questions'" }] },
        { role: "model", parts: [{ text: "Understood! I'm here to help with business-related questions. Please ask me anything about entrepreneurship, startups, or business strategy." }] }
    ];
    
    // Display initial message
    addMessageToChat("Understood! I'm here to help with business-related questions. Please ask me anything about entrepreneurship, startups, or business strategy.", 'ai');
    
    // Auto-resize textarea
    userInput.addEventListener('input', function() {
        this.style.height = 'auto';
        this.style.height = (this.scrollHeight) + 'px';
    });
    
    // Send message on button click
    sendButton.addEventListener('click', sendMessage);
    
    // Send message on Enter key (but allow Shift+Enter for new lines)
    userInput.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            sendMessage();
        }
    });
    
    // Voice recognition (optional)
    micButton.addEventListener('click', toggleVoiceRecognition);
    
    let recognition;
    function toggleVoiceRecognition() {
        if (!('webkitSpeechRecognition' in window)) {
            alert("Your browser doesn't support speech recognition. Try Chrome or Edge.");
            return;
        }
        
        if (!recognition) {
            recognition = new webkitSpeechRecognition();
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = function() {
                micButton.innerHTML = '<i class="fas fa-microphone-slash"></i>';
                micButton.style.backgroundColor = '#ff4444';
            };
            
            recognition.onresult = function(event) {
                const transcript = event.results[0][0].transcript;
                userInput.value = transcript;
                userInput.dispatchEvent(new Event('input'));
            };
            
            recognition.onerror = function(event) {
                console.error('Speech recognition error', event.error);
                resetMicButton();
            };
            
            recognition.onend = resetMicButton;
        }
        
        if (micButton.innerHTML.includes('fa-microphone-slash')) {
            recognition.stop();
            return;
        }
        
        recognition.start();
    }
    
    function resetMicButton() {
        micButton.innerHTML = '<i class="fas fa-microphone"></i>';
        micButton.style.backgroundColor = '';
    }
    
    async function sendMessage() {
        const message = userInput.value.trim();
        if (!message) return;
        
        // Add user message to chat
        addMessageToChat(message, 'user');
        userInput.value = '';
        userInput.style.height = 'auto';
        
        // Disable input while waiting for response
        userInput.disabled = true;
        sendButton.disabled = true;
        micButton.disabled = true;
        
        // Show typing indicator
        typingIndicator.style.display = 'flex';
        chatHistory.scrollTop = chatHistory.scrollHeight;
        
        try {
            // Add user message to conversation history
            conversationHistory.push({ role: "user", parts: [{ text: message }] });
            
            // Call Gemini API
            const response = await callGeminiAPI(conversationHistory);
            
            // Add AI response to conversation history
            conversationHistory.push({ role: "model", parts: [{ text: response }] });
            
            // Add AI response to chat
            addMessageToChat(response, 'ai');
        } catch (error) {
            console.error('Error:', error);
            addMessageToChat("Sorry, I'm having trouble connecting to the AI service. Please try again later.", 'ai');
        } finally {
            // Hide typing indicator
            typingIndicator.style.display = 'none';
            
            // Re-enable input
            userInput.disabled = false;
            sendButton.disabled = false;
            micButton.disabled = false;
            userInput.focus();
        }
    }
    
    async function callGeminiAPI(history) {
        const apiKey = "AIzaSyCnlxZOdRYgjpXh9nUIFqfthg0qJUYMMQw"; // Your API key
        
        // Format history for Gemini API
        const contents = history.map(msg => ({
            role: msg.role,
            parts: msg.parts
        }));
        
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${apiKey}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                "X-goog-api-key": apiKey,
            },
            body: JSON.stringify({
                contents: contents,
                safetySettings: [
                    {
                        category: "HARM_CATEGORY_DANGEROUS_CONTENT",
                        threshold: "BLOCK_ONLY_HIGH"
                    }
                ],
                generationConfig: {
                    temperature: 0.9,
                    topP: 1,
                    topK: 1,
                    maxOutputTokens: 2048
                }
            })
        });
        
        if (!response.ok) {
            const errorData = await response.json();
            console.error('API Error:', errorData);
            throw new Error(`API request failed with status ${response.status}`);
        }
        
        const data = await response.json();
        if (!data.candidates || !data.candidates[0].content.parts[0].text) {
            throw new Error("Invalid response format from API");
        }
        
        return data.candidates[0].content.parts[0].text;
    }
    
    function addMessageToChat(message, sender) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message', `${sender}-message`);
        
        const messageContent = document.createElement('div');
        messageContent.textContent = message;
        messageDiv.appendChild(messageContent);
        
        const timeDiv = document.createElement('span');
        timeDiv.classList.add('message-time');
        timeDiv.textContent = getCurrentTime();
        messageDiv.appendChild(timeDiv);
        
        chatHistory.appendChild(messageDiv);
        chatHistory.scrollTop = chatHistory.scrollHeight;
    }
    
    function getCurrentTime() {
        const now = new Date();
        return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    }
});