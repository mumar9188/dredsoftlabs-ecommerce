import React, { useState, useEffect } from "react";
import ProductCard from "./ProductCard";
import Skeleton from "react-loading-skeleton";
import "react-loading-skeleton/dist/skeleton.css";
import "./ProductCard.css";

const Products = () => {
  const [data, setData] = useState([]);
  const [filter, setFilter] = useState(data);
  const [loading, setLoading] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("all");
  let componentMounted = true;

  useEffect(() => {
    const getProducts = async () => {
      setLoading(true);
      try {
        const response = await fetch("https://fakestoreapi.com/products/");
        if (componentMounted) {
          const products = await response.json();
          // Add mock stock status and old prices for demonstration
          const enhancedProducts = products.map(product => ({
            ...product,
            stock: Math.random() > 0.1 ? Math.floor(Math.random() * 50) + 10 : 0, // 90% chance of being in stock
            oldPrice: Math.random() > 0.7 ? (product.price * (1 + Math.random() * 0.3)).toFixed(2) : null // 30% chance of having old price
          }));
          setData(enhancedProducts);
          setFilter(enhancedProducts);
          setLoading(false);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
        setLoading(false);
      }

      return () => {
        componentMounted = false;
      };
    };

    getProducts();
  }, []);

  const Loading = () => {
    return (
      <div className="products-grid">
        {[...Array(6)].map((_, index) => (
          <div key={index} className="product-card product-card--loading">
            <div className="product-card__image-container">
              <div className="product-card__image"></div>
            </div>
            <div className="product-card__content">
              <Skeleton height={20} count={2} />
              <Skeleton height={16} count={1} />
              <Skeleton height={24} count={1} />
              <Skeleton height={32} count={2} />
              <Skeleton height={40} count={1} />
            </div>
          </div>
        ))}
      </div>
    );
  };

  const filterProduct = (category) => {
    setSelectedCategory(category);
    if (category === "all") {
      setFilter(data);
    } else {
      const updatedList = data.filter((item) => item.category === category);
      setFilter(updatedList);
    }
  };

  const categories = [
    { key: "all", label: "All Products" },
    { key: "men's clothing", label: "Men's Clothing" },
    { key: "women's clothing", label: "Women's Clothing" },
    { key: "jewelery", label: "Jewelry" },
    { key: "electronics", label: "Electronics" }
  ];

  const ShowProducts = () => {
    return (
      <>
        <div className="category-filters">
          {categories.map((category) => (
            <button
              key={category.key}
              className={`category-filter-btn ${selectedCategory === category.key ? 'active' : ''}`}
              onClick={() => filterProduct(category.key)}
            >
              {category.label}
            </button>
          ))}
        </div>

        <div className="products-grid">
          {filter.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </>
    );
  };

  return (
    <div className="products-container">
      <div className="container">
        <div className="products-header">
          <h2 className="products-title">Latest Products</h2>
          <p className="products-subtitle">Discover our curated collection of premium products</p>
        </div>
        
        {loading ? <Loading /> : <ShowProducts />}
      </div>
    </div>
  );
};

export default Products;
