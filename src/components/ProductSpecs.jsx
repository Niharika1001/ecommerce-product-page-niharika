// Displays technical specifications
function ProductSpecs(props){

  return(

    <div className="specs">

      <h3>
        Specifications
      </h3>

      {
        props.specs.map((spec,index) => (

          <div
            key={index}
            className="spec-row"
          >

            <strong>
              {spec.label}
            </strong>

            <span>
              {spec.value}
            </span>

          </div>

        ))
      }

    </div>

  );
}

export default ProductSpecs;