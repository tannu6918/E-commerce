import '../assets/all css/Cart.css';
import React, { useEffect, useState } from 'react';

function ProductCart() {
    const [cartItems, setCartItems] = useState([]);

    useEffect(() => {
        const items = JSON.parse(localStorage.getItem("cartItems")) || [];
        setCartItems(items);
    }, []);

    const getNumericPrice = (priceString) =>
        parseInt(priceString.replace(/[^\d]/g, '')) || 0;

    const subtotal = cartItems.reduce(
        (sum, item) => sum + getNumericPrice(item.price) * (item.quantity || 1),
        0
    );
    const shippingFee = 10;
    const total = subtotal + shippingFee;

    const handleQuantityChange = (id, newQty) => {
        const updatedCart = cartItems.map((item) =>
            item.id === id ? { ...item, quantity: parseInt(newQty) } : item
        );
        setCartItems(updatedCart);
        localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    };

    const handleDelete = (id) => {
        const filtered = cartItems.filter(item => item.id !== id);
        setCartItems(filtered);
        localStorage.setItem("cartItems", JSON.stringify(filtered));
    };

    if (cartItems.length === 0) return <h2 className="text-center">Cart is Empty</h2>;

    return (
        <div className="product-cart-section py-5">
            <div className="container">
                <h1 className='carts'>
                    YOUR <strong>CART</strong> ({cartItems.length} items)
                </h1>

                {cartItems.map((cartItem, index) => (
                    <div key={index} className="border-top border-bottom py-4 d-flex flex-column flex-sm-row justify-content-between gap-3 mb-3">
                        <div className="d-flex align-items-start gap-3">
                            <img src={cartItem.imgSrc} alt={cartItem.alt} width="90" height="110" />
                            <div>
                                <h5 className="mb-1 fw-semibold fs-6">{cartItem.title}</h5>
                                <div className="d-flex align-items-center gap-3 text-muted small">
                                    <span>{cartItem.price}</span>


                                    {cartItems.map((item, index) => (
                                        item && (
                                            <div key={index}>
                                                <span className="border border-secondary px-2 py-1 text-uppercase small fw-semibold">
                                                    {item.size || "N/A"}
                                                </span>
                                            </div>
                                        )
                                    ))}

                                </div>
                            </div>
                        </div>

                        <div className="d-flex justify-content-between align-items-center gap-4 w-100 w-sm-auto">
                            <input
                                type="number"
                                min="1"
                                value={cartItem.quantity}
                                onChange={(e) => handleQuantityChange(cartItem.id, e.target.value)}
                                className="form-control form-control-sm text-center"
                                style={{ width: '80px' }}
                            />
                            <button className="btn btn-link text-dark fs-5" onClick={() => handleDelete(cartItem.id)}>
                                <i className="fas fa-trash-alt"></i>
                            </button>
                        </div>
                    </div>
                ))}

                {/* Total */}
                <div className="mt-5 ms-auto" style={{ maxWidth: '400px' }}>
                    <h5 className="text-uppercase text-muted mb-4 fs-6">
                        CART <span className="fw-bold text-dark">TOTALS</span>
                    </h5>
                    <div className="d-flex justify-content-between border-bottom pb-2 text-muted small">
                        <span>Subtotal</span>
                        <span>Rs. {subtotal}</span>
                    </div>
                    <div className="d-flex justify-content-between border-bottom py-2 text-muted small">
                        <span>Shipping Fee</span>
                        <span>Rs. {shippingFee}.00</span>
                    </div>
                    <div className="d-flex justify-content-between pt-2 fw-bold small text-dark">
                        <span>Total</span>
                        <span>Rs. {total}.00</span>
                    </div>
                    <button type="button" className="btn btn-dark w-100 text-uppercase mt-4 py-2 small">
                        Proceed to Checkout
                    </button>
                </div>
            </div>
        </div>
    );
}

export default ProductCart;
