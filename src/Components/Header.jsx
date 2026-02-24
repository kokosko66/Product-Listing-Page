import { Link } from 'react-router-dom'
import './Header.css'

const Header = () => {
    return (
        <header className='header'>
            <div className="header-container">
                <div className="logo">
                    <Link to="/">PLP Store</Link>
                </div>
                <nav className="nav-menu">
                    <Link to="/" className="nav-link">Watches</Link>
                    <Link to="/rings" className="nav-link">Rings</Link>
                </nav>
            </div>
        </header>
    )
}

export default Header;