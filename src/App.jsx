import { useEffect, useState } from "react";
import ContactForm from "./components/ContactForm";
import ContactList from "./components/ContactList";

const API_URL = "http://localhost:5000/api/contacts";

function App() {
  const [contacts, setContacts] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch all contacts
  const fetchContacts = async () => {
    try {
      setLoading(true);
      const res = await fetch(API_URL);
      const data = await res.json();
      setContacts(data);
    } catch (error) {
      console.error("Failed to fetch contacts", error);
    } finally {
      setLoading(false);
    }
  };

  // Add new contact
  const addContact = async (contact) => {
    try {
      await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(contact)
      });
      fetchContacts(); // refresh list
    } catch (error) {
      console.error("Failed to add contact", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <div className="app-container">
      <h1 className="app-title">Contact Management Dashboard</h1>

      <div className="grid">
        {/* Left Card - Form */}
        <div className="card">
          <ContactForm onAdd={addContact} />
        </div>

        {/* Right Card - List */}
        <div className="card">
          <h3 className="section-title">Saved Contacts</h3>

          {loading ? (
            <p>Loading contacts...</p>
          ) : (
            <ContactList contacts={contacts} />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
