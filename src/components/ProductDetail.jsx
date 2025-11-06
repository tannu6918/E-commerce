import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import collec from '../api/collec.json';
import '../assets/all css/product.css';

function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = collec.find((item) => String(item.id) === String(id));

  const [selectedSize, setSelectedSize] = useState(null);

  if (!product) {
    return <h2 className="text-center">Product Not Found</h2>;
  }

  const handleAddToCart = () => {
    if (!selectedSize) {
      alert("Please select a size before adding to cart.");
      return;
    }

    const existingCart = JSON.parse(localStorage.getItem("cartItems")) || [];

    const existingItem = existingCart.find(
      (item) => item.id === product.id && item.size === selectedSize
    );

    if (existingItem) {
      const updatedCart = existingCart.map((item) =>
        item.id === product.id && item.size === selectedSize
          ? { ...item, quantity: (item.quantity || 1) + 1 }
          : item
      );
      localStorage.setItem("cartItems", JSON.stringify(updatedCart));
    } else {
      const newItem = { ...product, size: selectedSize, quantity: 1 };
      localStorage.setItem("cartItems", JSON.stringify([...existingCart, newItem]));
    }

    navigate("/cart");
  };

  return (
    <div className="container py-5">
      <div className="row align-items-center">
        <div className="col-md-6">
          <img src={product.imgSrc} alt={product.alt} className="img-fluid rounded" />
        </div>
        <div className="col-md-6">
          <h2 className="fw-bold mb-2">{product.title}</h2>
          <div className="text-warning mb-2">
            <i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star" /><i className="fas fa-star-half-alt" />
            <span className="text-muted ms-2">(122)</span>
          </div>
          <h4 className="text-dark fw-bold">{product.price}</h4>
          <p className="text-muted">{product.alt}</p>

          <label className="fw-semibold mt-3">Select Size:</label>
          <div className="mb-3">
            {["S", "M", "L", "XL", "XXL"].map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`btn btn-sm me-2 mb-2 ${selectedSize === size ? "btn-dark text-white" : "btn-outline-secondary"}`}
              >
                {size}
              </button>
            ))}
          </div>

          <button onClick={handleAddToCart} className="btn btn-dark px-4 py-2 fw-semibold">
            Add to Cart
          </button>

          <hr className="my-4" />
          <ul className="list-unstyled text-muted small">
            <li>✔ 100% Original product.</li>
            <li>✔ Cash on delivery available.</li>
            <li>✔ Easy return & exchange within 7 days.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
