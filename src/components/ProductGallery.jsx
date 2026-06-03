// Displays main image and thumbnails
function ProductGallery(props){

  return(

    <div className="gallery">

      {/* Main Product Image */}

      <img
        src={props.selectedImage}
        alt="Product"
        className="main-image"
      />

      {/* Thumbnail Images */}

      <div className="thumbnails">

        {
          props.images.map((image,index) => (

            <img
              key={index}
              src={image}
              alt="Thumbnail"

              className={
                props.selectedImage === image
                ? "thumbnail active-thumbnail"
                : "thumbnail"
              }

              onClick={() =>
                props.setSelectedImage(image)
              }
            />

          ))
        }

      </div>

    </div>

  );
}

export default ProductGallery;