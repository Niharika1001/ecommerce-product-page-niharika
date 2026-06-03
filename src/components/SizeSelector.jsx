// Select color and storage variant
function SizeSelector(props){

  return(

    <div className="selector-container">

      {/* Color Selection */}

      <h3>
        Color
      </h3>

      <div className="option-group">

        {
          props.colors.map((color,index) => (

            <button

              key={index}

              className={
                props.selectedColor === color
                ? "option-btn active-option"
                : "option-btn"
              }

              onClick={() =>
                props.setSelectedColor(color)
              }

            >

              {color}

            </button>

          ))
        }

      </div>

      {/* Storage Selection */}

      <h3>
        Storage
      </h3>

      <div className="option-group">

        {
          props.sizes.map((size,index) => (

            <button

              key={index}

              className={
                props.selectedSize === size
                ? "option-btn active-option"
                : "option-btn"
              }

              onClick={() =>
                props.setSelectedSize(size)
              }

            >

              {size}

            </button>

          ))
        }

      </div>

    </div>

  );
}

export default SizeSelector;