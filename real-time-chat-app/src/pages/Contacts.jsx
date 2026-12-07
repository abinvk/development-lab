import React, { useState } from "react";

const initialContacts = [
  { id: 1, name: "Arjun", status: "Online", initials: "AR", color: "#d8c9ff" },
  { id: 2, name: "Rahul", status: "Last seen 10 min ago", initials: "RA", color: "#ffd8b5" },
  { id: 3, name: "Anjali", status: "Online", initials: "AN", color: "#ffc9dc" },
  { id: 4, name: "Vishnu", status: "Last seen yesterday", initials: "VI", color: "#c7e8d5" },
  { id: 5, name: "Meera", status: "Online", initials: "ME", color: "#c9ddff" },
];

function Contacts({ onMessage }) {
  const [search, setSearch] = useState("");

  const filteredContacts = initialContacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <div>
          <h1>Contacts</h1>
          <p>Your friends and connections</p>
        </div>

        <button className="add-contact-button">
          + Add Contact
        </button>
      </div>

      <input
        className="contacts-search"
        type="text"
        placeholder="Search contacts..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="contacts-count">
        {filteredContacts.length} Contacts
      </div>

      <div className="contacts-grid">
        {filteredContacts.map((contact) => (
          <div className="contact-card" key={contact.id}>
            <div
              className="contact-avatar"
              style={{ backgroundColor: contact.color }}
            >
              {contact.initials}
            </div>

            <h3>{contact.name}</h3>
            <p>{contact.status}</p>

            <button
              className="message-contact-button"
              onClick={() => onMessage(contact)}
            >
              Message
            </button>
          </div>
        ))}
      </div>

      {filteredContacts.length === 0 && (
        <p className="no-contacts">No contacts found.</p>
      )}
    </div>
  );
}

export default Contacts;