// Displays related products
function RelatedProducts(props){

  return(

    <div className="related-products">

      <h2>
        Related Products
      </h2>

      <div className="related-grid">

        {
          props.products.map((product) => (

            <div
              key={product.id}
              className="related-card"
            >

              <img
                src={product.image}
                alt={product.name}
              />

              <h4>
                {product.name}
              </h4>

              <p>

                ₹
                {
                  product.price.toLocaleString()
                }

              </p>

            </div>

          ))
        }

      </div>

    </div>

  );
}

export default RelatedProducts;