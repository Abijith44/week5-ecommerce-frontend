import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addToCart } from '../store/cartSlice';
import { Plus, Check } from 'lucide-react';

const ProductCard = ({ product }) => {
    const dispatch = useDispatch();
    const [isAdded, setIsAdded] = useState(false);

    const handleAddToCart = () => {
        dispatch(addToCart(product));
        setIsAdded(true);
        setTimeout(() => setIsAdded(false), 1000);
    };

    return (
        <div className="product-card">
            <div className="img-wrapper">
                <img src={product.image} alt={product.name} />
            </div>
            <div className="product-info">
                <span className="category">{product.category}</span>
                <h3>{product.name}</h3>
                <div className="price-row">
                    {/* Updated to Rupee */}
                    <span className="price">₹{product.price.toLocaleString()}</span>
                    <button 
                        onClick={handleAddToCart} 
                        className={`add-btn ${isAdded ? 'added' : ''}`}
                        disabled={isAdded}
                    >
                        {isAdded ? <Check size={18} /> : <Plus size={18} />}
                        {isAdded ? 'Added' : 'Add'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;