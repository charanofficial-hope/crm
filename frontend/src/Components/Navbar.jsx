import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../Context/authContext.js'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { auth, userName, logout } = useAuth()
  const navigate = useNavigate()

  function closeMenu() {
    setMenuOpen(false)
  }

  function handleLogout() {
    logout()
    closeMenu()
    navigate('/login', { replace: true })
  }

  return (
    <header className="site-header">
      <div
        className="navbar"
        onKeyDown={(event) => {
          if (event.key === 'Escape') closeMenu()
        }}
      >
        <NavLink className="brand" to="/" aria-label="CRM home">
          <span className="brand-mark" aria-hidden="true">C</span>
          <span>CRM</span>
        </NavLink>

        <nav className="primary-nav" aria-label="Main navigation">
          <NavLink to="/" end>
            Home
          </NavLink>
          <NavLink to="/contacts">
            Contacts
          </NavLink>
        </nav>

        <button
          className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
          type="button"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav className="account-nav" aria-label="Account navigation">
          {auth ? (
            <button className="logout-button" type="button" onClick={handleLogout}>
              Log out
            </button>
          ) : (
            <>
              <NavLink className="login-link" to="/login">
                Log in
              </NavLink>
              <NavLink className="register-link" to="/register">
                Register
              </NavLink>
            </>
          )}
        </nav>

        {menuOpen && (
          <div className="mobile-menu" id="mobile-navigation">
            <nav className="mobile-page-links" aria-label="Main navigation">
              <NavLink to="/" end onClick={closeMenu}>
                Home
              </NavLink>
              <NavLink to="/contacts" onClick={closeMenu}>
                Contacts
              </NavLink>
            </nav>
            <nav className="mobile-account-links" aria-label="Account navigation">
              {auth ? (
                <button className="mobile-logout-button" type="button" onClick={handleLogout}>
                  Log out
                </button>
              ) : (
                <>
                  <NavLink to="/login" onClick={closeMenu}>
                    Log in
                  </NavLink>
                  <NavLink to="/register" onClick={closeMenu}>
                    Register
                  </NavLink>
                </>
              )}
            </nav>
          </div>
        )}
      </div>
      {auth && (
        <div className="user-name-strip">
          <div className="user-name-content">
            <span>Signed in as</span>
            <strong>{userName || 'User'}</strong>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar