// Displays product information
function ProductInfo(props){

  const { product } = props;

  return(

    <div className="product-info">

      <h2>
        {product.name}
      </h2>

      <h3 className="price">

        ₹
        {
          product.price.toLocaleString()
        }

      </h3>

      <p className="rating">

        ⭐
        {product.rating}
        /5

      </p>

      <p className="description">

        {product.description}

      </p>

    </div>

  );
}

export default ProductInfo;