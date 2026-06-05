/**
 * AI Customer Support Agent - Enhanced Frontend
 * Professional SaaS-style chat UI with all features
 */

// ============================================
// CONFIG & DOM
// ============================================
const API_URL = 'http://127.0.0.1:8000';
const CHAT_ENDPOINT = `${API_URL}/chat`;

// Elements
const chatForm = document.getElementById('chatForm');
const messageInput = document.getElementById('messageInput');
const messagesContainer = document.getElementById('messagesContainer');
const typingIndicator = document.getElementById('typingIndicator');
const sessionIdInput = document.getElementById('sessionId');
const sendButton = document.getElementById('sendButton');
const escalationBanner = document.getElementById('escalationBanner');
const bannerDismiss = document.getElementById('bannerDismiss');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const toastIcon = document.getElementById('toastIcon');
const toastClose = document.getElementById('toastClose');
const statusDot = document.getElementById('statusDot');
const statusLabel = document.getElementById('statusLabel');
const statusPill = document.getElementById('statusPill');
const statMessages = document.getElementById('statMessages');
const statSentiment = document.getElementById('statSentiment');
const statEscalations = document.getElementById('statEscalations');
const historyList = document.getElementById('historyList');
const suggestionsGrid = document.getElementById('suggestionsGrid');
const ticketBtn = document.getElementById('ticketBtn');
const ticketModal = document.getElementById('ticketModal');
const modalClose = document.getElementById('modalClose');
const modalClose2 = document.getElementById('modalClose2');
const ticketBody = document.getElementById('ticketBody');
const copyTicketBtn = document.getElementById('copyTicketBtn');
const clearBtn = document.getElementById('clearBtn');

// State
let conversationCount = 0;
let currentSentiment = null;
let escalationCount = 0;
let messages = [];
let isConnected = false;
let emptyState = document.getElementById('emptyState');

// ============================================
// TEXTAREA AUTO-EXPAND
// ============================================
messageInput.addEventListener('input', function () {
    this.style.height = 'auto';
    this.style.height = Math.min(this.scrollHeight, 140) + 'px';
});


function getCurrentTime() {
    return new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
    });
}
// ============================================
// FORM SUBMISSION
// ============================================
chatForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    console.log("SUBMIT WORKING");
    const message = messageInput.value.trim();

    if (!message) return;

    const sessionId = sessionIdInput.value.trim() || 'user123';
    if (!sessionIdInput.value.trim()) {
        sessionIdInput.value = 'user123';
    }

    sendButton.disabled = true;
    addMessage(message, 'user');
    messages.push({ role: 'user', content: message });

    messageInput.value = '';
    messageInput.style.height = 'auto';
    messageInput.focus();

    showTypingIndicator();

    try {
        const response = await sendMessageToBackend(sessionId, message);

        hideTypingIndicator();
        addMessage(response.response, 'assistant', response.sentiment, response.escalation);
        messages.push({ 
            role: 'assistant', 
            content: response.response,
            sentiment: response.sentiment,
            escalation: response.escalation
        });

        updateSentimentDisplay(response.sentiment);

        if (response.escalation.escalate) {
            escalationCount++;
            statEscalations.textContent = escalationCount;
            showEscalationBanner(response.escalation.reason);
        }

        scrollToBottom();
        addToHistory(sessionId);

    } catch (error) {
        hideTypingIndicator();
        showToast(`Error: ${error.message}`, 'error');
        console.error('Chat error:', error);
    } finally {
        sendButton.disabled = false;
    }
});

// Enter to send, Shift+Enter for newline
messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        chatForm.requestSubmit();
    }
});

// ============================================
// SUGGESTED QUESTIONS
// ============================================
document.querySelectorAll('.suggestion-card').forEach(card => {
    card.addEventListener('click', () => {
        const msg = card.getAttribute('data-msg');
        messageInput.value = msg;
        messageInput.style.height = 'auto';
        messageInput.style.height = messageInput.scrollHeight + 'px';
        messageInput.focus();
        document.querySelectorAll('.suggestion-card')
    });
});

// ============================================
// API INTEGRATION
// ============================================
async function sendMessageToBackend(sessionId, message) {
    try {
        const response = await fetch(CHAT_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                session_id: sessionId,
                message: message
            })
        });

        if (!response.ok) {
            const errorData = await response.json();
            throw new Error(errorData.detail || `HTTP ${response.status}`);
        }

        const data = await response.json();
        return {
            response: data.response,
            sentiment: data.sentiment.toLowerCase(),
            escalation: data.escalation
        };

    } catch (error) {
        if (!navigator.onLine) {
            throw new Error('No internet connection');
        }
        if (error instanceof TypeError) {
            throw new Error('Backend not responding. Ensure FastAPI is running on http://127.0.0.1:8000');
        }
        throw error;
    }
}

// ============================================
// MESSAGE DISPLAY
// ============================================
function addMessage(text, role, sentiment = null, escalation = null) {
    // Remove empty state on first message
    if (emptyState && role === 'user') {
        emptyState.remove();
    }

    const row = document.createElement('div');
    row.className = `msg-row ${role}`;

    // Sender info
    const senderDiv = document.createElement('div');
    senderDiv.className = 'msg-sender';

    const avatar = document.createElement('div');
    avatar.className = `msg-avatar ${role === 'assistant' ? 'ai-avatar' : 'user-avatar'}`;
    avatar.textContent = role === 'assistant' ? '🤖' : '👤';

    const name = document.createElement('span');
    name.className = 'msg-name';
    name.textContent = role === 'assistant' ? 'AI Support' : 'You';

    senderDiv.appendChild(avatar);
    senderDiv.appendChild(name);
    row.appendChild(senderDiv);

    // Bubble
    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.textContent = text;
    row.appendChild(bubble);

    // Meta
    const meta = document.createElement('div');
    meta.className = 'msg-meta';

    const time = document.createElement('span');
    time.className = 'msg-time';
    time.textContent = getCurrentTime();
    meta.appendChild(time);

    if (role === 'assistant') {
        if (sentiment) {
            const badge = document.createElement('span');
            badge.className = `m-badge ${sentiment}`;
            badge.textContent = `😊 ${sentiment}`.replace('😊', 
                sentiment === 'positive' ? '😊' : sentiment === 'negative' ? '😞' : '😐');
            meta.appendChild(badge);
        }
        if (escalation?.escalate) {
            const badge = document.createElement('span');
            badge.className = 'm-badge escalate';
            badge.textContent = '⚠ Escalated';
            meta.appendChild(badge);
        }
    }

    row.appendChild(meta);
    messagesContainer.appendChild(row);

    conversationCount++;
    statMessages.textContent = conversationCount;

    scrollToBottom();
}

function showTypingIndicator() {
    typingIndicator.classList.remove('hidden');
    scrollToBottom();
}

function hideTypingIndicator() {
    typingIndicator.classList.add('hidden');
}

function scrollToBottom() {
    requestAnimationFrame(() => {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    });
}
// ============================================
// ESCALATION BANNER
// ============================================
function showEscalationBanner(reason) {

    if (!escalationBanner) return;

    const bannerReason =
        document.getElementById('bannerReason');

    if (bannerReason) {
        bannerReason.textContent = reason;
    }

    escalationBanner.classList.remove('hidden');
}

if (bannerDismiss) {
    bannerDismiss.addEventListener('click', () => {
        escalationBanner.classList.add('hidden');
    });
}
// ============================================
// SENTIMENT & ESCALATION
// ============================================
function updateSentimentDisplay(sentiment) {

    currentSentiment = sentiment;

    const sentimentEmoji = {
        positive: "😊",
        neutral: "😐",
        negative: "😞"
    };

    const sentimentClass = {
        positive: "sentiment-positive",
        neutral: "sentiment-neutral",
        negative: "sentiment-negative"
    };

    statSentiment.textContent =
        sentimentEmoji[sentiment] || "😐";

    statSentiment.className =
        `stat-number sentiment-indicator ${sentimentClass[sentiment] || ""}`;

    statSentiment.title =
        sentiment.charAt(0).toUpperCase() +
        sentiment.slice(1);
}

// ============================================
// CONVERSATION HISTORY
// ============================================
const conversationSessions = new Map();

function addToHistory(sessionId) {
    if (!conversationSessions.has(sessionId)) {
        const title = messages.length > 0 
            ? messages[0].content.substring(0, 30) + '...' 
            : 'New conversation';
        conversationSessions.set(sessionId, {
            id: sessionId,
            title: title,
            messages: [...messages],
            timestamp: new Date()
        });
    }
    updateHistoryUI();
}

function updateHistoryUI() {
    if (conversationSessions.size === 0) {
        historyList.innerHTML = '<div class="history-empty">No conversations yet</div>';
        return;
    }

    historyList.innerHTML = '';
    const sorted = Array.from(conversationSessions.values())
        .sort((a, b) => b.timestamp - a.timestamp);

    sorted.forEach(conv => {
        const item = document.createElement('button');
        item.className = 'history-item';
        if (conv.id === sessionIdInput.value) {
            item.classList.add('active');
        }

        item.innerHTML = `
            <div class="history-dot"></div>
            <div class="history-meta">
                <div class="history-title">${conv.title}</div>
                <div class="history-time">${formatHistoryTime(conv.timestamp)}</div>
            </div>
        `;

        item.addEventListener('click', () => {
            sessionIdInput.value = conv.id;
            loadConversation(conv);
        });

        historyList.appendChild(item);
    });
}

function loadConversation(conv) {
    messagesContainer.innerHTML = '';
    messages = [];
    conversationCount = 0;
    escalationCount = 0;
    currentSentiment = null;

    statMessages.textContent = '0';
    statSentiment.textContent = '—';
    statEscalations.textContent = '0';

    conv.messages.forEach(msg => {
        addMessage(msg.content, msg.role, msg.sentiment, msg.escalation);
        messages.push(msg);
    });

    updateHistoryUI();
}

function formatHistoryTime(date) {
    const now = new Date();
    const diff = now - date;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (mins < 1) return 'just now';
    if (mins < 60) return `${mins}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days === 1) return 'yesterday';
    return date.toLocaleDateString();
}

// ============================================
// TICKET MODAL
// ============================================
ticketBtn.addEventListener('click', () => {
    if (messages.length === 0) {
        showToast('Start a conversation first', 'info');
        return;
    }
    generateTicketSummary();
    ticketModal.classList.remove('hidden');
});

function generateTicketSummary() {
    const sessionId = sessionIdInput.value;
    const userMsgs = messages.filter(m => m.role === 'user');
    const aiMsgs = messages.filter(m => m.role === 'assistant');
    const issues = userMsgs.slice(0, 2).map(m => m.content).join(' | ');
    const lastSentiment = currentSentiment || 'unknown';
    const escalated = escalationCount > 0;

    const html = `
        <div class="ticket-row">
            <span class="ticket-key">Ticket ID</span>
            <span class="ticket-val">${sessionId}-${Date.now().toString(36).toUpperCase()}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Session</span>
            <span class="ticket-val">${sessionId}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Issue Summary</span>
            <span class="ticket-val">${issues || 'No messages'}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Sentiment</span>
            <span class="ticket-val">${lastSentiment.charAt(0).toUpperCase() + lastSentiment.slice(1)}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Messages</span>
            <span class="ticket-val">${conversationCount} total</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Escalation</span>
            <span class="ticket-val">${escalated ? '✓ Yes' : '✗ No'}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">AI Responses</span>
            <span class="ticket-val">${aiMsgs.length}</span>
        </div>
        <div class="ticket-row">
            <span class="ticket-key">Created</span>
            <span class="ticket-val">${new Date().toLocaleString()}</span>
        </div>
    `;

    ticketBody.innerHTML = html;
}

function getTicketText() {
    const sessionId = sessionIdInput.value;
    const userMsgs = messages.filter(m => m.role === 'user');
    const aiMsgs = messages.filter(m => m.role === 'assistant');
    const issues = userMsgs.slice(0, 2).map(m => m.content).join(' | ');
    
    return `
CUSTOMER SUPPORT TICKET
=======================
Ticket ID: ${sessionId}-${Date.now().toString(36).toUpperCase()}
Session: ${sessionId}
Created: ${new Date().toLocaleString()}

ISSUE SUMMARY
${issues || 'No messages'}

CONVERSATION STATS
- Total Messages: ${conversationCount}
- Sentiment: ${currentSentiment?.charAt(0).toUpperCase() + currentSentiment?.slice(1) || 'Unknown'}
- AI Responses: ${aiMsgs.length}
- User Messages: ${userMsgs.length}
- Escalations: ${escalationCount}

STATUS: ${escalationCount > 0 ? 'ESCALATED - Requires manager review' : 'Normal'}

Generated by SupportAI
    `.trim();
}

copyTicketBtn.addEventListener('click', () => {
    const text = getTicketText();
    navigator.clipboard.writeText(text).then(() => {
        showToast('Ticket copied to clipboard', 'success');
        setTimeout(() => ticketModal.classList.add('hidden'), 300);
    }).catch(() => {
        showToast('Copy failed', 'error');
    });
});

modalClose.addEventListener('click', () => ticketModal.classList.add('hidden'));
modalClose2.addEventListener('click', () => ticketModal.classList.add('hidden'));
ticketModal.addEventListener('click', (e) => {
    if (e.target === ticketModal) ticketModal.classList.add('hidden');
});

// ============================================
// CLEAR CHAT
// ============================================
clearBtn.addEventListener('click', () => {
    if (conversationCount === 0) return;
    if (confirm('Clear this conversation?')) {
        messagesContainer.innerHTML = emptyState.innerHTML;
        emptyState = messagesContainer.querySelector('.empty-state');
        messages = [];
        conversationCount = 0;
        escalationCount = 0;
        currentSentiment = null;
        statMessages.textContent = '0';
        statSentiment.textContent = '—';
        statEscalations.textContent = '0';
        showToast('Conversation cleared', 'info');
    }
});

// ============================================
// TOAST
// ============================================
function showToast(message, type = 'error') {
    toastMessage.textContent = message;
    
    const icons = {
        error: '⚠️',
        success: '✓',
        info: 'ℹ️'
    };
    toastIcon.textContent = icons[type] || '⚠️';
    
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 4000);
}

toastClose.addEventListener('click', () => {
    toast.classList.add('hidden');
});

// ============================================
// CONNECTION STATUS
// ============================================
async function checkConnection() {
    try {
        const response = await fetch(`${API_URL}/`, { method: 'GET' });
        if (response.ok) {
            setOnline();
        } else {
            setOffline();
        }
    } catch (error) {
        setOffline();
    }
}

function setOnline() {
    isConnected = true;
    statusDot.classList.add('online');
    statusDot.classList.remove('offline');
    statusLabel.textContent = 'AI Agent Online';
    statusPill.title = 'Connected to Mistral API';
}

function setOffline() {
    isConnected = false;
    statusDot.classList.remove('online');
    statusDot.classList.add('offline');
    statusLabel.textContent = 'Offline';
    statusPill.title = 'Backend not responding';
    showToast('Backend offline. Ensure FastAPI is running.', 'error');
}

// ============================================
// INITIALIZATION
// ============================================
function init() {
    checkConnection();
    messageInput.focus();
    console.log('🤖 SupportAI initialized');
    console.log(`📡 API: ${CHAT_ENDPOINT}`);
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Check connection on visibility change
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        checkConnection();
    }
});

// Online/offline events
window.addEventListener('online', () => {
    setOnline();
    showToast('Back online', 'success');
});

window.addEventListener('offline', () => {
    setOffline();
});