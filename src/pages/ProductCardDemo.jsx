import React from "react";
import { Navbar, Footer } from "../components";
import ProductCard from "../components/ProductCard";
import "./ProductCardDemo.css";

const ProductCardDemo = () => {
  // Sample product data for demonstration
  const sampleProducts = [
    {
      id: 1,
      title: "Premium Cotton T-Shirt",
      price: 29.99,
      oldPrice: 39.99,
      image: "https://fakestoreapi.com/img/71-3HjGNDUL._AC_SY879._SX._UX._SY._UY_.jpg",
      rating: { rate: 4.5, count: 128 },
      stock: 25,
      category: "men's clothing"
    },
    {
      id: 2,
      title: "Elegant Summer Dress",
      price: 59.99,
      oldPrice: null,
      image: "https://fakestoreapi.com/img/51Y5NI-DHaL._AC_UX679_.jpg",
      rating: { rate: 4.2, count: 89 },
      stock: 0, // Out of stock
      category: "women's clothing"
    },
    {
      id: 3,
      title: "Wireless Bluetooth Headphones",
      price: 89.99,
      oldPrice: 129.99,
      image: "https://fakestoreapi.com/img/71YXzeOuslL._AC_UY879_.jpg",
      rating: { rate: 4.8, count: 256 },
      stock: 15,
      category: "electronics"
    },
    {
      id: 4,
      title: "Sterling Silver Necklace",
      price: 149.99,
      oldPrice: null,
      image: "https://fakestoreapi.com/img/71pWzhdJNwL._AC_UL640_QL65_ML3_.jpg",
      rating: { rate: 4.6, count: 67 },
      stock: 8,
      category: "jewelery"
    },
    {
      id: 5,
      title: "Classic Denim Jacket",
      price: 79.99,
      oldPrice: 99.99,
      image: "https://fakestoreapi.com/img/81fPKd-2AYL._AC_UX679_.jpg",
      rating: { rate: 4.3, count: 142 },
      stock: 32,
      category: "men's clothing"
    },
    {
      id: 6,
      title: "Smart Fitness Watch",
      price: 199.99,
      oldPrice: 249.99,
      image: "https://fakestoreapi.com/img/71li-ujtlUL._AC_UX679_.jpg",
      rating: { rate: 4.7, count: 189 },
      stock: 12,
      category: "electronics"
    }
  ];

  return (
    <>
      <Navbar />
      <div className="demo-container">
        <div className="container">
          <div className="demo-header">
            <h1 className="demo-title">Product Card UI Assessment</h1>
            <p className="demo-subtitle">
              A responsive Product Card component showcasing modern UI/UX best practices
            </p>
          </div>

          <div className="demo-section">
            <h2 className="section-title">Features Implemented</h2>
            <div className="features-grid">
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Responsive Design</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Product Image with Hover Effects</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Product Name & Price Display</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Variant Selection Dropdown</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Quantity Input</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Add to Cart Button</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Out of Stock Handling</span>
              </div>
              <div className="feature-item">
                <i className="fa fa-check-circle"></i>
                <span>Rating Display</span>
              </div>
            </div>
          </div>

          <div className="demo-section">
            <h2 className="section-title">Product Cards Showcase</h2>
            <div className="products-grid">
              {sampleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>

          <div className="demo-section">
            <h2 className="section-title">Responsive Behavior</h2>
            <div className="responsive-info">
              <div className="info-card">
                <h3>Desktop (1200px+)</h3>
                <p>4-5 cards per row with full spacing and hover effects</p>
              </div>
              <div className="info-card">
                <h3>Tablet (768px - 1199px)</h3>
                <p>2-3 cards per row with optimized spacing</p>
              </div>
              <div className="info-card">
                <h3>Mobile (480px - 767px)</h3>
                <p>1-2 cards per row with stacked form elements</p>
              </div>
              <div className="info-card">
                <h3>Small Mobile (&lt; 480px)</h3>
                <p>Single column layout with full-width elements</p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default ProductCardDemo;
