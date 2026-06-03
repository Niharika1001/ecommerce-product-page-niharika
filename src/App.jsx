import { useState } from "react";

import "./App.css";

import product from "./assets/products";
import { relatedProducts } from "./assets/products";
import { reviews } from "./assets/products";

import ProductGallery from "./components/ProductGallery";
import ProductInfo from "./components/ProductInfo";
import ProductSpecs from "./components/ProductSpecs";
import SizeSelector from "./components/SizeSelector";
import QuantitySelector from "./components/QuantitySelector";
import RelatedProducts from "./components/RelatedProducts";
import CustomerReviews from "./components/CustomerReviews";

// Main Product Page
function App(){

  // Selected image
  const [selectedImage,setSelectedImage] =
  useState(product.images[0]);

  // Selected color
  const [selectedColor,setSelectedColor] =
  useState(product.colors[0]);

  // Selected storage
  const [selectedSize,setSelectedSize] =
  useState(product.sizes[0]);

  // Product quantity
  const [quantity,setQuantity] =
  useState(1);

  return(

    <div className="app">

      <h1>
        E-Commerce Product Page
      </h1>

      <div className="product-container">

        <ProductGallery

          images={product.images}

          selectedImage={selectedImage}

          setSelectedImage={setSelectedImage}

        />

        <div className="product-details">

          <ProductInfo
            product={product}
          />

          <SizeSelector

            colors={product.colors}

            sizes={product.sizes}

            selectedColor={selectedColor}

            selectedSize={selectedSize}

            setSelectedColor={setSelectedColor}

            setSelectedSize={setSelectedSize}

          />

          <QuantitySelector

            quantity={quantity}

            setQuantity={setQuantity}

          />

          <ProductSpecs
            specs={product.specs}
          />

        </div>

      </div>

      {/* Related Products */}

      <RelatedProducts
        products={relatedProducts}
      />

      {/* Customer Reviews */}

      <CustomerReviews
        reviews={reviews}
      />

    </div>

  );
}

export default App;