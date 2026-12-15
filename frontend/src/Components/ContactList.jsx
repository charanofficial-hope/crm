function ContactList({ contacts = [], onSelect }) {
  if (contacts.length === 0) {
    return (
      <div className="contact-list-empty">
        <span className="empty-mark" aria-hidden="true">↗</span>
        <h3>No users found</h3>
        <p>Try another search to find registered users.</p>
      </div>
    )
  }

  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <li key={contact._id}>
          <button
            className="contact-list-card"
            type="button"
            aria-label={`View ${contact.name}'s details`}
            onClick={() => onSelect?.(contact)}
          >
            <span className="contact-avatar" aria-hidden="true">
              {contact.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
            </span>
            <span className="contact-summary">
              <span className="contact-name">{contact.name}</span>
              <span className="contact-company">
                {contact.company || 'Registered user'}
              </span>
              <span className="contact-email">{contact.email}</span>
            </span>
            <span className="contact-card-arrow" aria-hidden="true">↗</span>
          </button>
        </li>
      ))}
    </ul>
  )
}

export default ContactList