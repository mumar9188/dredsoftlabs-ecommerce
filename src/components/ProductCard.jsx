import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addCart } from "../redux/action";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState("default");
  const [quantity, setQuantity] = useState(1);
  const dispatch = useDispatch();

  // Mock variant options - in real app this would come from product data
  const variantOptions = [
    { value: "default", label: "Select Size", disabled: true },
    { value: "small", label: "Small" },
    { value: "medium", label: "Medium" },
    { value: "large", label: "Large" },
    { value: "xl", label: "XL" }
  ];

  // Mock stock status - in real app this would come from product data
  const isOutOfStock = product.stock === 0 || product.stock === false;

  const handleAddToCart = () => {
    if (selectedVariant === "default") {
      toast.error("Please select a size");
      return;
    }
    
    const productWithVariant = {
      ...product,
      selectedVariant,
      quantity
    };
    
    dispatch(addCart(productWithVariant));
    toast.success("Added to cart!");
  };

  const handleVariantChange = (e) => {
    setSelectedVariant(e.target.value);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value > 0 && value <= 10) {
      setQuantity(value);
    }
  };

  return (
    <div className="product-card">
      <div className="product-card__image-container">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x400/f8f9fa/6c757d?text=Product+Image";
          }}
        />
        {isOutOfStock && (
          <div className="product-card__out-of-stock">
            <span>Out of Stock</span>
          </div>
        )}
        <div className="product-card__quick-actions">
          <Link
            to={`/product/${product.id}`}
            className="product-card__quick-view"
            title="Quick View"
          >
            <i className="fa fa-eye"></i>
          </Link>
          <button
            className="product-card__wishlist"
            title="Add to Wishlist"
          >
            <i className="fa fa-heart-o"></i>
          </button>
        </div>
      </div>

      <div className="product-card__content">
        <h3 className="product-card__title">
          {product.title.length > 50 
            ? `${product.title.substring(0, 50)}...` 
            : product.title
          }
        </h3>
        
        <div className="product-card__rating">
          <div className="stars">
            {[...Array(5)].map((_, index) => (
              <i 
                key={index} 
                className={`fa fa-star ${index < Math.floor(product.rating?.rate || 0) ? 'filled' : ''}`}
              ></i>
            ))}
          </div>
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>

        <div className="product-card__price">
          <span className="current-price">${product.price}</span>
          {product.oldPrice && (
            <span className="old-price">${product.oldPrice}</span>
          )}
        </div>

        <div className="product-card__variants">
          <label htmlFor={`variant-${product.id}`} className="variant-label">
            Size:
          </label>
          <select
            id={`variant-${product.id}`}
            value={selectedVariant}
            onChange={handleVariantChange}
            className="variant-select"
            disabled={isOutOfStock}
          >
            {variantOptions.map((option) => (
              <option 
                key={option.value} 
                value={option.value}
                disabled={option.disabled}
              >
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="product-card__quantity">
          <label htmlFor={`quantity-${product.id}`} className="quantity-label">
            Qty:
          </label>
          <input
            type="number"
            id={`quantity-${product.id}`}
            min="1"
            max="10"
            value={quantity}
            onChange={handleQuantityChange}
            className="quantity-input"
            disabled={isOutOfStock}
          />
        </div>

        <div className="product-card__actions">
          {isOutOfStock ? (
            <button className="product-card__btn product-card__btn--disabled" disabled>
              Out of Stock
            </button>
          ) : (
            <>
              <button
                className="product-card__btn product-card__btn--primary"
                onClick={handleAddToCart}
                disabled={selectedVariant === "default"}
              >
                <i className="fa fa-shopping-cart"></i>
                Add to Cart
              </button>
              <Link
                to={`/product/${product.id}`}
                className="product-card__btn product-card__btn--secondary"
              >
                View Details
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
