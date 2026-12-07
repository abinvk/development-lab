import React, { useState } from "react";

const initialContacts = [
  { id: 1, name: "Arjun", status: "Online", initials: "AR", color: "#d8c9ff" },
  { id: 2, name: "Rahul", status: "Last seen 10 min ago", initials: "RA", color: "#ffd8b5" },
  { id: 3, name: "Anjali", status: "Online", initials: "AN", color: "#ffc9dc" },
  { id: 4, name: "Vishnu", status: "Last seen yesterday", initials: "VI", color: "#c7e8d5" },
  { id: 5, name: "Meera", status: "Online", initials: "ME", color: "#c9ddff" },
];

function Contacts({ onMessage }) {
  const [contacts, setContacts] = useState(initialContacts);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("Online");
  const [error, setError] = useState("");

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  const addContact = (e) => {
    e.preventDefault();

    const trimmedName = name.trim();

    if (!trimmedName) {
      setError("Please enter a contact name.");
      return;
    }

    const alreadyExists = contacts.some(
      (contact) =>
        contact.name.toLowerCase() === trimmedName.toLowerCase()
    );

    if (alreadyExists) {
      setError("This contact already exists.");
      return;
    }

    const newContact = {
      id: Date.now(),
      name: trimmedName,
      status,
      initials: trimmedName
        .split(" ")
        .map((word) => word[0])
        .join("")
        .slice(0, 2)
        .toUpperCase(),
      color: "#d8c9ff",
    };

    setContacts((prev) => [...prev, newContact]);
    setName("");
    setStatus("Online");
    setError("");
    setShowForm(false);
  };

  return (
    <div className="contacts-page">
      <div className="contacts-header">
        <div>
          <h1>Contacts</h1>
          <p>Your friends and connections</p>
        </div>

        <button
          className="add-contact-button"
          onClick={() => {
            setShowForm(!showForm);
            setError("");
          }}
        >
          {showForm ? "Cancel" : "+ Add Contact"}
        </button>
      </div>

      {showForm && (
        <form className="add-contact-form" onSubmit={addContact}>
          <h3>Add New Contact</h3>

          <input
            type="text"
            placeholder="Enter contact name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
          />

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="Online">Online</option>
            <option value="Offline">Offline</option>
          </select>

          {error && <p className="contact-error">{error}</p>}

          <button type="submit" className="save-contact-button">
            Save Contact
          </button>
        </form>
      )}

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