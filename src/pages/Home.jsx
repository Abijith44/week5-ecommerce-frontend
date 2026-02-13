import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
    const [filter, setFilter] = useState('All');
    const searchQuery = useSelector(state => state.cart.searchQuery);
    
    const categories = ['All', ...new Set(products.map(p => p.category))];
    
    // Filter Logic: Matches Category AND Search Text
    const filteredProducts = products.filter(product => {
        const matchesCategory = filter === 'All' || product.category === filter;
        
        // Safe check for search query
        const query = searchQuery ? searchQuery.toLowerCase() : "";
        const matchesSearch = product.name.toLowerCase().includes(query);
        
        return matchesCategory && matchesSearch;
    });

    return (
        <div className="page-container">
            <div className="filter-bar">
                {categories.map(cat => (
                    <button 
                        key={cat} 
                        className={`filter-chip ${filter === cat ? 'active' : ''}`}
                        onClick={() => setFilter(cat)}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {filteredProducts.length > 0 ? (
                <div className="product-grid">
                    {filteredProducts.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))}
                </div>
            ) : (
                <div style={{ textAlign: 'center', marginTop: '50px', color: '#888' }}>
                    <h2>No products found for "{searchQuery}"</h2>
                    <p>Try searching for "Headphones", "Camera", or "Laptop"</p>
                </div>
            )}
        </div>
    );
};

export default Home;