import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Search } from 'lucide-react';
import { useSelector, useDispatch } from 'react-redux';
import { setSearch } from '../store/cartSlice';

const Header = () => {
    const totalQuantity = useSelector(state => state.cart.totalQuantity);
    const dispatch = useDispatch();
    const navigate = useNavigate();

    // Handle typing in search bar
    const handleSearch = (e) => {
        dispatch(setSearch(e.target.value));
        // If searching while on Cart page, redirect to Home to see results
        if(window.location.pathname !== '/') {
            navigate('/');
        }
    };

    // Reset search when clicking Logo or Shop button
    const resetView = () => {
        dispatch(setSearch("")); // Clear Redux search state
        const input = document.querySelector('.search-bar input');
        if(input) input.value = ""; // Clear visual input box
        navigate('/'); // Go back to home page
    };

    return (
        <header className="header">
            <div className="container header-content">
                <Link to="/" className="logo" onClick={resetView}>LuxeMarket.</Link>
                
                <div className="search-bar">
                    <input 
                        type="text" 
                        placeholder="Search for products..." 
                        onChange={handleSearch}
                    />
                    <Search className="search-icon" size={20} />
                </div>

                <nav className="nav-links">
                    <Link to="/" className="nav-item" onClick={resetView}>Shop</Link>
                    <Link to="/cart" className="nav-item cart-icon-wrapper">
                        <ShoppingCart size={24} />
                        {totalQuantity > 0 && <span className="badge">{totalQuantity}</span>}
                    </Link>
                </nav>
            </div>
        </header>
    );
};

export default Header;