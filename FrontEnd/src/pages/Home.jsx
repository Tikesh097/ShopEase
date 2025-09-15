import Hero from "../components/Layout/Hero";
import FeaturedCollection from "../components/Product/FeaturedCollection";
import FeaturesSection from "../components/Product/FeaturesSection";
import GenderCollectionsSection from "../components/Product/GenderCollectionsSection";
import NewArivals from "../components/Product/NewArivals";
import ProductDetails from "../components/Product/ProductDetails";
import ProductGrid from "../components/Product/ProductGrid";

import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { useEffect, useState } from "react";
import { fetchProductsByFilters } from "../redux/slices/productSlice";

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error } = useSelector((state) => state.products);
  const [bestSellerProduct, setBestSellerProduct] = useState(null);

  useEffect(() => {
    dispatch(
      fetchProductsByFilters({
        gender: "Women",
        category: "Bottom Wear",
        limit: 8,
      })
    );

    const fetchBestSeller = async () => {
      try {
        const response = await axios.get(
          `${import.meta.env.VITE_BACKEND_URL}/api/products/best-seller`
        );

        // Handle both array or single object
        if (Array.isArray(response.data) && response.data.length > 0) {
          setBestSellerProduct(response.data[0]);
        } else if (response.data && response.data._id) {
          setBestSellerProduct(response.data);
        } else {
          console.warn("⚠️ Best Seller API returned unexpected data");
          setBestSellerProduct(null);
        }
      } catch (error) {
        console.error("Error fetching best seller product:", error);
        setBestSellerProduct(null);
      }
    };

    fetchBestSeller();
  }, [dispatch]);

  return (
    <div>
      <Hero />
      <GenderCollectionsSection />
      <NewArivals />

      {/* ✅ Best Seller Section */}
      <div className="container mx-auto my-12">
        <h2 className="text-3xl text-center font-bold mb-6">Best Seller</h2>
        <div className="flex justify-center">
          {bestSellerProduct ? (
            <ProductDetails productId={bestSellerProduct._id} />
          ) : (
            <p className="text-center">Loading Best Seller Product...</p>
          )}
        </div>
      </div>

      {/* ✅ Top Wear For Women */}
      <div className="container mx-auto">
        <h2 className="text-3xl text-center font-bold mb-6">
          Top Wear For Women
        </h2>
        <ProductGrid products={products} loading={loading} error={error} />
      </div>

      <FeaturedCollection />
      <FeaturesSection />
    </div>
  );
};

export default Home;
