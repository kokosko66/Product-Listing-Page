import { useState } from 'react'
import './ProductCard.css'

const ProductCard = ({ product }) => {
    const [showAlert, setShowAlert] = useState(false)
    
    const handleAddToCart = () => {
        setShowAlert(true)
        setTimeout(() => setShowAlert(false), 3000)
    }
    
    const renderStars = (rating) => {
        const stars = []
        const fullStars = Math.floor(rating)
        const hasHalfStar = rating % 1 !== 0
        
        for (let i = 0; i < fullStars; i++) {
            stars.push(<span key={i} className="star filled">★</span>)
        }
        
        if (hasHalfStar) {
            stars.push(<span key="half" className="star half">★</span>)
        }
        
        const emptyStars = 5 - Math.ceil(rating)
        for (let i = 0; i < emptyStars; i++) {
            stars.push(<span key={`empty-${i}`} className="star">★</span>)
        }
        
        return stars
    }
    
    return (
        <div className="product-card">
            <div className="product-image-container">
                <img 
                    src={product.image} 
                    alt={product.name}
                    className="product-image"
                    onError={(e) => {
                        e.target.src = 'https://via.placeholder.com/400x400?text=Product+Image'
                    }}
                />
                {product.originalPrice && (
                    <span className="discount-badge">Sale</span>
                )}
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                <div className="product-rating">
                    {renderStars(product.rating)}
                    <span className="rating-value">({product.rating})</span>
                </div>
                <div className="product-price">
                    {product.originalPrice ? (
                        <>
                            <span className="current-price">${product.price.toFixed(2)}</span>
                            <span className="original-price">${product.originalPrice.toFixed(2)}</span>
                        </>
                    ) : (
                        <span className="current-price">${product.price.toFixed(2)}</span>
                    )}
                </div>
                <button 
                    className="add-to-cart-btn"
                    onClick={handleAddToCart}
                >
                    Add to Cart
                </button>
            </div>
            {showAlert && (
                <div className="cart-alert">
                    Product added to cart!
                </div>
            )}
        </div>
    )
}

export default ProductCard
