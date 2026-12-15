function ContactCard({
  user,
  isAdded,
  isAdding,
  isRemoving,
  onAdd,
  onRemove,
  onClose,
}) {
  return (
    <div
      className="contact-modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <section
        className="contact-dialog contact-detail-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="contact-detail-title"
      >
        <button className="dialog-close" type="button" aria-label="Close contact details" onClick={onClose}>
          <span aria-hidden="true">×</span>
        </button>
        <div className="contact-detail-header">
          <div className="contact-avatar contact-avatar-large" aria-hidden="true">
            {user.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
          </div>
          <div>
            <p className="contacts-eyebrow">CONTACT DETAILS</p>
            <h2 id="contact-detail-title">{user.name}</h2>
            <p className="contact-detail-role">
              {user.company || 'Registered user'}
            </p>
          </div>
        </div>

        <dl className="contact-detail-list">
          <div>
            <dt>Email address</dt>
            <dd><a href={`mailto:${user.email}`}>{user.email}</a></dd>
          </div>
          <div>
            <dt>Phone number</dt>
            <dd>{user.phone ? <a href={`tel:${user.phone}`}>{user.phone}</a> : 'Not provided'}</dd>
          </div>
          {user.company && (
            <div>
              <dt>Company</dt>
              <dd>{user.company}</dd>
            </div>
          )}
        </dl>

        <div className="contact-detail-actions">
          <button
            className="add-to-contacts-button"
            type="button"
            disabled={isAdded || isAdding}
            aria-pressed={isAdded}
            onClick={onAdd}
          >
            {isAdding ? 'Adding...' : isAdded ? 'Added to contacts' : 'Add to contact'}
          </button>
          <button
            className="remove-from-contacts-button"
            type="button"
            disabled={!isAdded || isAdding || isRemoving}
            onClick={onRemove}
          >
            {isRemoving ? 'Removing...' : 'Remove from contacts'}
          </button>
        </div>
      </section>
    </div>
  )
}

export default ContactCard