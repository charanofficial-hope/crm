import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ContactList from '../Components/ContactList.jsx'
import ContactCard from '../Components/ContactCard.jsx'
import api, { getAuthConfig, isApiError } from '../api.js'

function getErrorMessage(requestError, fallback) {
  return isApiError(requestError)
    ? requestError.response?.data?.message || fallback
    : fallback
}

function Contacts() {
  const [authConfig] = useState(() => getAuthConfig())
  const [users, setUsers] = useState([])
  const [savedUserIds, setSavedUserIds] = useState(() => new Set())
  const [contactIdsByUserId, setContactIdsByUserId] = useState(() => new Map())
  const [isLoading, setIsLoading] = useState(Boolean(authConfig))
  const [error, setError] = useState(
    authConfig ? '' : 'Log in to browse users and manage your contacts.',
  )
  const [selectedUser, setSelectedUser] = useState(null)
  const [addingUserId, setAddingUserId] = useState('')
  const [removingUserId, setRemovingUserId] = useState('')
  const [search, setSearch] = useState('')
  const isAuthenticated = Boolean(authConfig)

  useEffect(() => {
    let isActive = true
    if (!authConfig) {
      return () => {
        isActive = false
      }
    }

    Promise.all([
      api.get('/users', authConfig),
      api.get('/contacts', authConfig),
    ])
      .then(([{ data: userData }, { data: contactData }]) => {
        if (!isActive) return
        setUsers(userData.users)
        const contactIds = new Map(
          contactData.contacts
            .filter((contact) => contact.contactUser)
            .map((contact) => [String(contact.contactUser), String(contact._id)]),
        )
        setContactIdsByUserId(contactIds)
        setSavedUserIds(new Set(contactIds.keys()))
      })
      .catch((requestError) => {
        if (isActive) setError(getErrorMessage(requestError, 'Unable to load users.'))
      })
      .finally(() => {
        if (isActive) setIsLoading(false)
      })

    return () => {
      isActive = false
    }
  }, [authConfig])

  useEffect(() => {
    if (!selectedUser) return undefined

    function handleEscape(event) {
      if (event.key === 'Escape') setSelectedUser(null)
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [selectedUser])

  const normalizedSearch = search.trim().toLowerCase()
  const visibleUsers = users.filter((user) =>
    [user.name, user.email, user.phone, user.company]
      .filter(Boolean)
      .some((value) => value.toLowerCase().includes(normalizedSearch)),
  )
  async function addToContacts(user) {
    const requestAuth = getAuthConfig()
    if (!requestAuth) {
      setError('Your session has expired. Log in again to add a contact.')
      return
    }

    setError('')
    setAddingUserId(user._id)
    try {
      const { data } = await api.post('/contacts', { userId: user._id }, requestAuth)
      const savedUserId = String(data.contact.contactUser)
      setSavedUserIds((currentIds) => new Set(currentIds).add(savedUserId))
      setContactIdsByUserId((currentIds) =>
        new Map(currentIds).set(savedUserId, String(data.contact._id)),
      )
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to add this user to your contacts.'))
    } finally {
      setAddingUserId('')
    }
  }

  async function removeFromContacts(user) {
    const requestAuth = getAuthConfig()
    if (!requestAuth) {
      setError('Your session has expired. Log in again to remove a contact.')
      return
    }

    const userId = String(user._id)
    const contactId = contactIdsByUserId.get(userId)
    if (!contactId) {
      setError('This saved contact could not be found. Reload the page and try again.')
      return
    }

    setError('')
    setRemovingUserId(userId)
    try {
      await api.delete(`/contacts/${contactId}`, requestAuth)
      setSavedUserIds((currentIds) => {
        const nextIds = new Set(currentIds)
        nextIds.delete(userId)
        return nextIds
      })
      setContactIdsByUserId((currentIds) => {
        const nextIds = new Map(currentIds)
        nextIds.delete(userId)
        return nextIds
      })
    } catch (requestError) {
      setError(getErrorMessage(requestError, 'Unable to remove this user from your contacts.'))
    } finally {
      setRemovingUserId('')
    }
  }

  return (
    <main className="contacts-page">
      <section className="contacts-content" aria-labelledby="contacts-title">
        <div className="contacts-heading-row">
          <div>
            <p className="contacts-eyebrow">RELATIONSHIPS</p>
            <h1 id="contacts-title">Contacts</h1>
            <p className="contacts-intro">Browse users and add people to your contacts.</p>
          </div>
        </div>

        {error && <p className="contact-request-message" role="alert">{error}</p>}
        {!isAuthenticated && (
          <p className="contact-login-prompt">
            <Link to="/login">Log in</Link> to browse registered users.
          </p>
        )}

        <label className="contact-search">
          <span className="search-icon" aria-hidden="true" />
          <span className="visually-hidden">Search users</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search people, email, company..."
          />
        </label>

        <div className="contact-results-heading">
          <h2>All users</h2>
          <span>{users.length} {users.length === 1 ? 'user' : 'users'}</span>
        </div>

        {isLoading ? (
          <p role="status">Loading users...</p>
        ) : (
          <ContactList
            contacts={visibleUsers}
            onSelect={setSelectedUser}
          />
        )}
      </section>

      {selectedUser && (
        <ContactCard
          user={selectedUser}
          isAdded={savedUserIds.has(String(selectedUser._id))}
          isAdding={addingUserId === selectedUser._id}
          isRemoving={removingUserId === String(selectedUser._id)}
          onAdd={() => addToContacts(selectedUser)}
          onRemove={() => removeFromContacts(selectedUser)}
          onClose={() => setSelectedUser(null)}
        />
      )}
    </main>
  )
}

export default Contacts
