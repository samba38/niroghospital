import {Link} from 'react-router-dom'
import './index.css'

const Header = () => (
  <nav className="nav-container">
    <Link to="/">
      <img
        src="https://res.cloudinary.com/dglv9osd0/image/upload/v1754214181/xhsssssss_doycnz.jpg"
        className="nav-img"
        alt="header"
      />
    </Link>

    <h1 className="nav-heading">Sun Shine Hospital</h1>
  </nav>
)

export default Header
