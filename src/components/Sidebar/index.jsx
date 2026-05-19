import {Link} from 'react-router-dom'
import './index.css'

const Sidebar = () => {
  return (
    <div className="sidebar-container">
      <div>
        <h2 className="logo">LOGISTIC</h2>

        <div className="nav-links">
          <Link className="nav-item" to="/">
            Bid
          </Link>

          <Link className="nav-item" to="/pod">
            POD
          </Link>

          <Link className="nav-item" to="/vendor">
            Vendor
          </Link>

          <Link className="nav-item" to="/user">
            User
          </Link>
        </div>
      </div>

      <div className="bottom-links">
        <Link className="nav-item" to="/settings">
          Settings
        </Link>

        <Link className="nav-item" to="/profile">
          Profile
        </Link>

        <Link className="nav-item" to="/contact">
          Contact
        </Link>

        <Link className="nav-item" to="/logout">
          Logout
        </Link>
      </div>
    </div>
  )
}

export default Sidebar