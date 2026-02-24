import { useState, useMemo } from 'react'
import { products, categories } from '../data/products'
import ProductGrid from '../Components/ProductGrid'
import ProductCounter from '../Components/ProductCounter'
import Filter from '../Components/Filter'
import SortDropdown from '../Components/SortDropdown'
import './PLP.css'

const Watches = () => {
    const [sortOption, setSortOption] = useState('')
    const [filters, setFilters] = useState({ colors: [], priceRange: null })
    
    const allProducts = products.watches
    
    // Apply filters
    const filteredProducts = useMemo(() => {
        let filtered = [...allProducts]
        
        // Color filter
        if (filters.colors && filters.colors.length > 0) {
            filtered = filtered.filter(p => filters.colors.includes(p.color))
        }
        
        // Price filter
        if (filters.priceRange) {
            filtered = filtered.filter(p => 
                p.price >= filters.priceRange.min && 
                p.price <= filters.priceRange.max
            )
        }
        
        return filtered
    }, [allProducts, filters])
    
    // Apply sorting
    const sortedProducts = useMemo(() => {
        const sorted = [...filteredProducts]
        
        switch (sortOption) {
            case 'name-asc':
                return sorted.sort((a, b) => a.name.localeCompare(b.name))
            case 'name-desc':
                return sorted.sort((a, b) => b.name.localeCompare(a.name))
            case 'price-asc':
                return sorted.sort((a, b) => a.price - b.price)
            case 'price-desc':
                return sorted.sort((a, b) => b.price - a.price)
            default:
                return sorted
        }
    }, [filteredProducts, sortOption])
    
    // Calculate displayed products (max 5 rows = 20 products initially)
    const productsPerRow = 4
    const maxInitialRows = 5
    const initialProductCount = productsPerRow * maxInitialRows
    
    return (
        <div className="plp-page">
            <div className="category-header">
                <h1 className="category-title">{categories.watches.name}</h1>
                <p className="category-description">{categories.watches.description}</p>
            </div>
            
            <div className="plp-content">
                <aside className="filter-sidebar">
                    <Filter 
                        products={allProducts}
                        onFilterChange={setFilters}
                    />
                </aside>
                
                <main className="products-section">
                    <div className="products-header">
                        <ProductCounter 
                            displayed={sortedProducts.length} 
                            total={allProducts.length}
                        />
                        <SortDropdown onSortChange={setSortOption} />
                    </div>
                    
                    <ProductGrid 
                        products={sortedProducts}
                        productsPerPage={initialProductCount}
                    />
                </main>
            </div>
        </div>
    )
}

export default Watches
