/*import React, { useEffect, useState } from 'react';
import { fetchAllProducts } from '../api/products';
import ProductCard from './ProductCard';
import axios from 'axios';



function ProductList() {
  const [products, setProducts] = useState([]);

  // useEffect(() => {
  //   fetchAllProducts()
  //     .then((data) => setProducts(data))
  //     .catch((err) => console.error('Error fetching products:', err));
  // }, []);

  useEffect(() => {
    fetchAllProducts()
      .then((data) => {
        console.log("Fetched products:", data);  // Add this
        setProducts(data);
      })
      .catch((err) => console.error('Error fetching products:', err));
  }, []);

  return (
    <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">
        Featured Perfumes
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  );
}

export default ProductList;*/



import { useEffect, useState } from 'react';
import { fetchAllProducts } from '../api/products';
import ProductCard from './ProductCard';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const data = await fetchAllProducts();

        setProducts(
          Array.isArray(data) ? data :
          Array.isArray(data?.products) ? data.products : []
        );
      } catch (err) {
        console.error('Product fetching error:', err);
        setError('Unable to load products. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  return (
    <section
      id="featured-products"
      className="mx-auto max-w-7xl px-6 py-16 md:py-20"
    >
      <div className="mb-10 text-center">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-[#a88950]">
          Curated For You
        </p>

        <h2 className="text-3xl font-bold text-[#211b14] md:text-4xl">
          Featured Fragrances
        </h2>

        <p className="mt-3 text-gray-500">
          Find the fragrance that expresses your personality.
        </p>
      </div>

      {loading && (
        <p className="py-10 text-center text-gray-500">
          Loading fragrances...
        </p>
      )}

      {error && (
        <p className="py-10 text-center text-red-600">
          {error}
        </p>
      )}

      {!loading && !error && products.length === 0 && (
        <p className="py-10 text-center text-gray-500">
          No products available right now.
        </p>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
