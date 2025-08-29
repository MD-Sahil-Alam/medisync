import React from 'react'

const Nav = () => {
  return (
    <>
    <nav
            className="navbar sticky-top navbar-expand-lg navbar-light bg-transparent"
            style={{
              backdropFilter: 'blur(10px)',
              WebkitBackdropFilter: 'blur(10px)',
              backgroundColor: 'rgba(255, 255, 255, 1)',
            }}
          >
            <div className="container-fluid">
              <a className="navbar-brand" href="/">MediSync</a>
              <button
                className="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="navbar-toggler-icon"></span>
              </button>
              
              <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                  <li className="nav-item">
                    <a className="nav-link active" aria-current="page" href="/">Home</a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/suggestions">Connect</a>
                  </li>
                     <li className="nav-item">
                    <a className="nav-link" href="/chat">Hammy</a>
                  </li>
                                    <li className="nav-item">
                    <a className="nav-link" href="/userdashboard">Dashboard</a>
                  </li>
                  
                   <li className="nav-item">
                    <a className="nav-link" href="/auth">
                      login</a>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
    </>
  )
}

export default Nav