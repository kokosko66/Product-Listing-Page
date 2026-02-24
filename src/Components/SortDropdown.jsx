import './SortDropdown.css'

const SortDropdown = ({ onSortChange }) => {
    const handleSortChange = (e) => {
        onSortChange(e.target.value)
    }
    
    return (
        <div className="sort-container">
            <label htmlFor="sort-select" className="sort-label">Sort by:</label>
            <select 
                id="sort-select" 
                className="sort-dropdown"
                onChange={handleSortChange}
                defaultValue=""
            >
                <option value="">Select sorting option</option>
                <option value="name-asc">Alphabetical (A-Z)</option>
                <option value="name-desc">Alphabetical (Z-A)</option>
                <option value="price-asc">Price (Low to High)</option>
                <option value="price-desc">Price (High to Low)</option>
            </select>
        </div>
    )
}

export default SortDropdown
