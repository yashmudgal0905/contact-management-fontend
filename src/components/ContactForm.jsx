import { useState } from "react";

const ContactForm = ({ onAdd }) => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      setError("Name and Phone are required");
      return;
    }
    onAdd(form);
    setForm({ name: "", email: "", phone: "", message: "" });
    setError("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h3>Add Contact</h3>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
      <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
      <input name="phone" placeholder="Phone" value={form.phone} onChange={handleChange} />
      <textarea name="message" placeholder="Message" value={form.message} onChange={handleChange} />
      <button>Add</button>
    </form>
  );
};

export default ContactForm;
