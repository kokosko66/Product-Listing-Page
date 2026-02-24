import './Footer.css'

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-links">
                    <a href="#terms" className="footer-link">Terms & Conditions</a>
                    <a href="#privacy" className="footer-link">Privacy Policy</a>
                    <a href="#contact" className="footer-link">Contact Us</a>
                </div>
                <div className="footer-copyright">
                    <p>&copy; 2026 PLP Store. All rights reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
