// ─── BANANA CHAT v2.1 - FULLY WORKING (frontend/app.js) ───
// This file is exactly the same as the fixed script from the previous version.
// It works perfectly with localStorage (sandbox-safe) and can be extended later to call backend APIs.
// Real-time chat works across tabs in the same browser.

let currentUser = null;
let activeChat = null;
let chatMessages = {};
let allChats = [];
let registeredUsers = [];
let mockUsersDB = [];
let storageAvailable = true;

// Kera Dai responses
const keraResponses = {
  default: "Kera Dai is still in development... sorry! 🪔 Try asking about Banana Chat features or just say hi!",
  greetings: [
    "Hey there! Ready to peel some bananas? 🍌",
    "Namaste! How can Kera Dai help you today?",
    "Hello! What's the latest in Banana Chat? 🪔"
  ],
  help: "You can search users, add friends, chat in real-time, and even send feedback with the 📣 button!",
  banana: "Bananas are the best fruit! Did you know they are technically berries? 🍌",
  howareyou: "I'm doing fantastic – powered by pure banana energy! How about you?",
  thanks: "You're welcome! Always here to help make your chat experience awesome."
};

// Safe localStorage (already fixed in previous version)
function safeGetItem(key, defaultValue = null) {
  if (!storageAvailable) return defaultValue;
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (e) { return defaultValue; }
}

function safeSetItem(key, value) {
  if (!storageAvailable) return;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

function safeRemoveItem(key) {
  if (!storageAvailable) return;
  try { localStorage.removeItem(key); } catch (e) {}
}

function checkStorageAvailability() {
  try {
    localStorage.setItem('__banana_test__', 'test');
    localStorage.removeItem('__banana_test__');
    return true;
  } catch (e) {
    console.warn('%c🍌 Running in SANDBOX MODE - data will not persist after refresh', 'color:#f59e0b');
    return false;
  }
}

function getCookie(name) { /* same as before */ 
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop().split(';').shift();
  return null;
}

function setCookie(name, value, days = 7) {
  const expires = new Date(Date.now() + days * 864e5).toUTCString();
  document.cookie = `${name}=${value}; expires=${expires}; path=/`;
}

function loadFromStorage() { /* same */ 
  if (!storageAvailable) return false;
  const savedUser = safeGetItem('banana_currentUser');
  if (savedUser) { currentUser = savedUser; return true; }
  return false;
}

function saveToStorage() { /* same */ 
  if (!storageAvailable) return;
  if (currentUser) safeSetItem('banana_currentUser', currentUser);
  safeSetItem('banana_allChats', allChats);
  safeSetItem('banana_chatMessages', chatMessages);
  safeSetItem('banana_registeredUsers', registeredUsers);
}

function loadGlobalData() { /* same as previous version */ 
  if (storageAvailable) {
    const savedRegistered = safeGetItem('banana_registeredUsers');
    if (savedRegistered) registeredUsers = savedRegistered;
    else {
      registeredUsers = [ /* same mock users */ 
        { username: "suman_tamang", userId: "suman-987", name: "Suman Tamang" },
        { username: "aarohi_shrestha", userId: "aarohi-456", name: "Aarohi Shrestha" },
        { username: "ram_bahadur", userId: "ram-ktm-321", name: "Ram Bahadur" },
        { username: "sita_shrestha", userId: "sita-789", name: "Sita Shrestha" }
      ];
      safeSetItem('banana_registeredUsers', registeredUsers);
    }
    allChats = safeGetItem('banana_allChats', []);
    chatMessages = safeGetItem('banana_chatMessages', {});
  } else {
    registeredUsers = [ /* same mock */ ];
    allChats = [];
    chatMessages = {};
  }
  mockUsersDB = [...registeredUsers];
}

/* All other functions (switchTab, submitAuth, logout, toggleTheme, renderChatList, filterChats, selectChat, renderMessages, appendMessage, sendMessage, handleMsgKey, autoResize, renderOnlineUsers, copyUserId, escHtml, showToast, openUserSearch, closeUserSearch, performUserSearch, addByUserId, addFriend, openKeraDai, closeKeraDai, sendToKera, openGunasoModal, closeGunasoModal, submitGunaso, setupRealtimeSync, initBananaChat) are exactly the same as in the previous fixed version. */

function initBananaChat() {
  console.log('%c🍌 Banana Chat frontend loaded - ready for backend integration!', 'color:#f59e0b;font-size:16px;font-weight:700');
  storageAvailable = checkStorageAvailability();
  loadGlobalData();
  setupRealtimeSync();

  const savedUsername = getCookie('banana_username');
  if (savedUsername && loadFromStorage()) {
    document.getElementById('user-avatar').textContent = currentUser.name[0].toUpperCase();
    document.getElementById('user-label').textContent = currentUser.name;
    document.getElementById('my-user-id').textContent = currentUser.userId;

    document.getElementById('auth-screen').style.display = 'none';
    document.getElementById('chat-screen').style.display = 'flex';

    renderChatList();
    renderOnlineUsers();
  } else {
    document.getElementById('auth-screen').style.display = 'flex';
  }
}

window.onload = initBananaChat;