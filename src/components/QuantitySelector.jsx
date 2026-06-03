// Increase or decrease quantity
function QuantitySelector(props){

  // Increase quantity
  function increaseQuantity(){

    props.setQuantity(
      props.quantity + 1
    );
  }

  // Decrease quantity
  function decreaseQuantity(){

    if(props.quantity > 1){

      props.setQuantity(
        props.quantity - 1
      );

    }

  }

  return(

    <div className="quantity-section">

      <h3>
        Quantity
      </h3>

      <div className="quantity-box">

        <button
          onClick={decreaseQuantity}
        >
          -
        </button>

        <span>
          {props.quantity}
        </span>

        <button
          onClick={increaseQuantity}
        >
          +
        </button>

      </div>

    </div>

  );
}

export default QuantitySelector;