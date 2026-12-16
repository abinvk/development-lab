import { useState, useEffect } from "react";
import "./App.css";
import Contacts from "./pages/Contacts";
import Auth from "./pages/Auth";

const initialChats = [
  {
    id: 1,
    name: "Alex Johnson",
    avatar: "A",
    color: "#e7c5a5",
    message: "Hey! How are you?",
    time: "10:30 AM",
    online: true,
    isStarred: false,
    messages: [
      { text: "Hey! How are you?", sent: false },
      { text: "I'm doing great! What about you?", sent: true },
      { text: "I'm good too. Working on something new?", sent: false },
    ],
  },
  {
    id: 2,
    name: "Sarah Williams",
    avatar: "S",
    color: "#d7c8f2",
    message: "See you tomorrow!",
    time: "09:45 AM",
    online: true,
    isStarred: false,
    messages: [
      { text: "Are we meeting tomorrow?", sent: false },
      { text: "Yes! See you tomorrow.", sent: true },
    ],
  },
  {
    id: 3,
    name: "Michael Brown",
    avatar: "M",
    color: "#c5dfcf",
    message: "Thanks for the update.",
    time: "Yesterday",
    online: false,
    isStarred: false,
    messages: [
      { text: "Thanks for the update.", sent: false },
    ],
  },
  {
    id: 4,
    name: "Emma Davis",
    avatar: "E",
    color: "#f0c7ce",
    message: "That sounds amazing!",
    time: "Yesterday",
    online: false,
    isStarred: false,
    messages: [
      { text: "That sounds amazing!", sent: false },
    ],
  },
];

function App() {
  const [chats, setChats] = useState(initialChats);
  const [selectedId, setSelectedId] = useState(1);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [mobileChatOpen, setMobileChatOpen] = useState(false);
  const [activePage, setActivePage] = useState("chats");
  const [filterMode, setFilterMode] = useState("all");

  // AUTHENTICATION

  const [currentUser, setCurrentUser] = useState(null);
  const [authToken, setAuthToken] = useState(null);

  function handleLogin(user, token) {
    setCurrentUser(user);
    setAuthToken(token);
  }

  // LOGOUT

  function handleLogout() {
    setCurrentUser(null);
    setAuthToken(null);

    setSelectedId(1);
    setSearch("");
    setMessage("");
    setFilterMode("all");
    setActivePage("chats");
    setMobileChatOpen(false);
  }

  // BACKEND API STATUS

  const [apiStatus, setApiStatus] = useState("Checking...");

  useEffect(() => {
    fetch("http://localhost:5000/api/status")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }

        return response.json();
      })
      .then((data) => {
        setApiStatus(data.message);
      })
      .catch(() => {
        setApiStatus("Backend Disconnected");
      });
  }, []);

  const selectedChat = chats.find(
    (chat) => chat.id === selectedId
  );

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const displayedChats = filteredChats.filter((chat) =>
    filterMode === "starred" ? chat.isStarred : true
  );

  // TOGGLE STARRED CHAT

  function toggleStar() {
    setChats((previousChats) =>
      previousChats.map((chat) =>
        chat.id === selectedId
          ? { ...chat, isStarred: !chat.isStarred }
          : chat
      )
    );
  }

  // SEND MESSAGE

  function sendMessage(e) {
    e.preventDefault();

    if (!message.trim()) return;

    setChats((previousChats) =>
      previousChats.map((chat) =>
        chat.id === selectedId
          ? {
              ...chat,
              message: message,
              time: "Now",
              messages: [
                ...chat.messages,
                { text: message, sent: true },
              ],
            }
          : chat
      )
    );

    setMessage("");
  }

  // CONTACT MESSAGE INTEGRATION

  function handleContactMessage(contact) {
    const existingChat = chats.find(
      (chat) => chat.name === contact.name
    );

    if (existingChat) {
      setSelectedId(existingChat.id);
    } else {
      const newChat = {
        id: Date.now(),
        name: contact.name,
        avatar: contact.initials,
        color: contact.color,
        message: "Start a conversation",
        time: "Now",
        online: contact.status === "Online",
        isStarred: false,
        messages: [],
      };

      setChats((previousChats) => [
        newChat,
        ...previousChats,
      ]);

      setSelectedId(newChat.id);
    }

    setFilterMode("all");
    setActivePage("chats");
    setMobileChatOpen(true);
  }

  // SHOW LOGIN PAGE

  if (!authToken) {
    return <Auth onLogin={handleLogin} />;
  }

  return (
    <div
      className={`app ${darkMode ? "dark" : ""} ${
        mobileChatOpen ? "mobile-chat-open" : ""
      } ${
        activePage === "contacts" ? "contacts-view" : ""
      }`}
    >

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">C</div>
          <h2>connectly<span>.</span></h2>
        </div>

        <div className="profile">

          <div className="avatar my-avatar">
            {currentUser?.name?.charAt(0) || "A"}
          </div>

          <div>
            <h4>{currentUser?.name || "User"}</h4>
            <p>{currentUser?.email || "My Account"}</p>
          </div>

          <span className="profile-menu">•••</span>

        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="menu">

          {/* CHATS */}

          <button
            className={`menu-item ${
              activePage === "chats" && filterMode === "all"
                ? "active"
                : ""
            }`}
            onClick={() => {
              setActivePage("chats");
              setFilterMode("all");
              setMobileChatOpen(false);
            }}
          >
            ▣ <span>Chats</span>
          </button>

          {/* CONTACTS */}

          <button
            className={`menu-item ${
              activePage === "contacts" ? "active" : ""
            }`}
            onClick={() => {
              setActivePage("contacts");
              setMobileChatOpen(false);
            }}
          >
            ♙ <span>Contacts</span>
          </button>

          {/* STARRED */}

          <button
            className={`menu-item ${
              activePage === "chats" && filterMode === "starred"
                ? "active"
                : ""
            }`}
            onClick={() => {
              setActivePage("chats");
              setFilterMode("starred");
              setMobileChatOpen(false);
            }}
          >
            ☆ <span>Starred</span>
          </button>

          <button className="menu-item">
            ⚙ <span>Settings</span>
          </button>

        </nav>

        {/* SIDEBAR BOTTOM */}

        <div className="sidebar-bottom">

          <button
            className="theme-button"
            onClick={() => setDarkMode(!darkMode)}
          >
            <span>{darkMode ? "☀" : "☾"}</span>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>

          {/* API STATUS */}

          <p className="api-status">
            ● {apiStatus}
          </p>

          {/* LOGOUT BUTTON */}

          <button
            className="logout-button"
            onClick={handleLogout}
          >
            ↪ <span>Logout</span>
          </button>

          <p>Connectly v1.0</p>

        </div>

      </aside>

      {/* MAIN CONTENT */}

      {activePage === "contacts" ? (

        <main className="main-content">
          <Contacts onMessage={handleContactMessage} />
        </main>

      ) : (

        <>

          {/* CHAT LIST */}

          <main className="chat-list">

            <div className="list-header">

              <div>
                <h1>
                  {filterMode === "starred"
                    ? "Starred"
                    : "Messages"}
                </h1>

                <p>
                  {filterMode === "starred"
                    ? "Your important conversations"
                    : "Your conversations"}
                </p>
              </div>

              <button className="new-chat">+</button>

            </div>

            {/* SEARCH */}

            <div className="search-box">

              <span>⌕</span>

              <input
                type="text"
                placeholder="Search conversations..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>

            <div className="chat-heading">

              <span>
                {filterMode === "starred"
                  ? "STARRED MESSAGES"
                  : "ALL MESSAGES"}
              </span>

              <span>{displayedChats.length}</span>

            </div>

            {/* CHAT ITEMS */}

            <div className="chat-items">

              {displayedChats.map((chat) => (

                <button
                  key={chat.id}
                  className={`chat-item ${
                    selectedId === chat.id ? "selected" : ""
                  }`}
                  onClick={() => {
                    setSelectedId(chat.id);
                    setMobileChatOpen(true);
                  }}
                >

                  <div
                    className="avatar"
                    style={{ background: chat.color }}
                  >

                    {chat.avatar}

                    {chat.online && (
                      <span className="online-dot" />
                    )}

                  </div>

                  <div className="chat-info">

                    <div className="chat-name-row">

                      <h4>{chat.name}</h4>

                      <span>{chat.time}</span>

                    </div>

                    <p>{chat.message}</p>

                  </div>

                  {chat.isStarred && (
                    <span className="star-indicator">★</span>
                  )}

                </button>

              ))}

              {displayedChats.length === 0 && (
                <p className="empty-search">
                  {filterMode === "starred"
                    ? "No starred chats yet."
                    : "No conversations found."}
                </p>
              )}

            </div>

          </main>

          {/* CONVERSATION WINDOW */}

          <section className="conversation">

            {selectedChat && (

              <>

                {/* HEADER */}

                <header className="conversation-header">

                  <button
                    className="mobile-back"
                    onClick={() => setMobileChatOpen(false)}
                  >
                    ←
                  </button>

                  <div className="header-user">

                    <div
                      className="avatar"
                      style={{
                        background: selectedChat.color,
                      }}
                    >

                      {selectedChat.avatar}

                      {selectedChat.online && (
                        <span className="online-dot" />
                      )}

                    </div>

                    <div>

                      <h3>{selectedChat.name}</h3>

                      <p>
                        {selectedChat.online
                          ? "● Online"
                          : "Offline"}
                      </p>

                    </div>

                  </div>

                  <div className="header-actions">

                    <button title="Search">⌕</button>

                    <button
                      title={
                        selectedChat.isStarred
                          ? "Remove from Starred"
                          : "Add to Starred"
                      }
                      onClick={toggleStar}
                    >
                      {selectedChat.isStarred ? "★" : "☆"}
                    </button>

                    <button title="More options">•••</button>

                  </div>

                </header>

                {/* MESSAGES */}

                <div className="messages-area">

                  <div className="date-label">
                    TODAY
                  </div>

                  {selectedChat.messages.map((msg, index) => (

                    <div
                      key={index}
                      className={`message-row ${
                        msg.sent ? "sent" : "received"
                      }`}
                    >

                      <div className="message-bubble">

                        {msg.text}

                        <span className="message-time">
                          10:30 AM {msg.sent ? "✓✓" : ""}
                        </span>

                      </div>

                    </div>

                  ))}

                </div>

                {/* MESSAGE INPUT */}

                <form
                  className="message-form"
                  onSubmit={sendMessage}
                >

                  <button
                    type="button"
                    className="attach-button"
                  >
                    +
                  </button>

                  <input
                    type="text"
                    placeholder="Type your message..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />

                  <button
                    type="submit"
                    className="send-button"
                  >
                    ➤
                  </button>

                </form>

              </>

            )}

          </section>

        </>

      )}

    </div>
  );
}

export default App;