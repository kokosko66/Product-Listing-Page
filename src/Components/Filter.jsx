import { useState, useEffect } from 'react'
import './Filter.css'

const Filter = ({ products, onFilterChange }) => {
    const [selectedColors, setSelectedColors] = useState([])
    
    // Get unique colors from products
    const availableColors = [...new Set(products.map(p => p.color))]
    
    // Calculate min and max prices
    const prices = products.map(p => p.price)
    const minPrice = prices.length > 0 ? Math.min(...prices) : 0
    const maxPrice = prices.length > 0 ? Math.max(...prices) : 5000
    
    const [priceRange, setPriceRange] = useState({ min: minPrice, max: maxPrice })
    
    useEffect(() => {
        if (prices.length > 0) {
            setPriceRange({ min: minPrice, max: maxPrice })
        }
    }, [minPrice, maxPrice, prices.length])
    
    const handleColorToggle = (color) => {
        setSelectedColors(prev => 
            prev.includes(color) 
                ? prev.filter(c => c !== color)
                : [...prev, color]
        )
    }
    
    const handlePriceChange = (type, value) => {
        setPriceRange(prev => ({
            ...prev,
            [type]: parseFloat(value)
        }))
    }
    
    useEffect(() => {
        onFilterChange({
            colors: selectedColors,
            priceRange
        })
    }, [selectedColors, priceRange, onFilterChange])
    
    const clearFilters = () => {
        setSelectedColors([])
        setPriceRange({ min: minPrice, max: maxPrice })
    }
    
    return (
        <div className="filter-container">
            <div className="filter-header">
                <h3>Filters</h3>
                <button className="clear-filters-btn" onClick={clearFilters}>
                    Clear All
                </button>
            </div>
            
            <div className="filter-section">
                <h4 className="filter-title">Color</h4>
                <div className="color-filters">
                    {availableColors.map(color => (
                        <label key={color} className="color-filter-item">
                            <input
                                type="checkbox"
                                checked={selectedColors.includes(color)}
                                onChange={() => handleColorToggle(color)}
                            />
                            <span className="color-name">{color.charAt(0).toUpperCase() + color.slice(1).replace('-', ' ')}</span>
                        </label>
                    ))}
                </div>
            </div>
            
            <div className="filter-section">
                <h4 className="filter-title">Price Range</h4>
                <div className="price-filter">
                    <div className="price-input-group">
                        <label>
                            Min: ${priceRange.min.toFixed(2)}
                            <input
                                type="range"
                                min={minPrice}
                                max={maxPrice}
                                value={priceRange.min}
                                onChange={(e) => handlePriceChange('min', e.target.value)}
                                className="price-slider"
                            />
                        </label>
                    </div>
                    <div className="price-input-group">
                        <label>
                            Max: ${priceRange.max.toFixed(2)}
                            <input
                                type="range"
                                min={minPrice}
                                max={maxPrice}
                                value={priceRange.max}
                                onChange={(e) => handlePriceChange('max', e.target.value)}
                                className="price-slider"
                            />
                        </label>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Filter
