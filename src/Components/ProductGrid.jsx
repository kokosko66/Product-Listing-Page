import { useState, useEffect } from 'react'
import ProductCard from './ProductCard'
import './ProductGrid.css'

const ProductGrid = ({ products, productsPerPage = 20 }) => {
    const [displayedCount, setDisplayedCount] = useState(productsPerPage)
    
    // Reset displayed count when products change (due to filtering/sorting)
    useEffect(() => {
        setDisplayedCount(productsPerPage)
    }, [products, productsPerPage])
    
    const displayedProducts = products.slice(0, displayedCount)
    const hasMore = displayedCount < products.length
    
    const handleLoadMore = () => {
        setDisplayedCount(prev => Math.min(prev + productsPerPage, products.length))
    }
    
    return (
        <div className="product-grid-container">
            <div className="product-grid">
                {displayedProducts.map(product => (
                    <ProductCard key={product.id} product={product} />
                ))}
            </div>
            {hasMore && (
                <div className="load-more-container">
                    <button className="load-more-btn" onClick={handleLoadMore}>
                        Load More
                    </button>
                </div>
            )}
        </div>
    )
}

export default ProductGrid
