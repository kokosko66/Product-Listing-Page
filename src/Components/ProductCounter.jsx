import './ProductCounter.css'

const ProductCounter = ({ displayed, total }) => {
    return (
        <div className="product-counter">
            <p>
                <span className="counter-number">{displayed}</span> out of{' '}
                <span className="counter-number">{total}</span> products displayed
            </p>
        </div>
    )
}

export default ProductCounter
