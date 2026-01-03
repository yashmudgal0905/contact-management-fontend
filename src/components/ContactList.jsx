const ContactList = ({ contacts }) => {
  if (!contacts.length) return <p>No contacts yet</p>;

  return (
    <ul>
      {contacts.map((c) => (
        <li key={c._id}>
          <strong>{c.name}</strong> — {c.phone}
        </li>
      ))}
    </ul>
  );
};

export default ContactList;
