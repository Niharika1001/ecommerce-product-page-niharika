import ReviewCard from "./ReviewCard";

// Displays customer reviews
function CustomerReviews(props){

  return(

    <div className="reviews-section">

      <h2>
        Customer Reviews
      </h2>

      <div className="reviews-grid">

        {
          props.reviews.map((review) => (

            <ReviewCard

              key={review.id}

              review={review}

            />

          ))
        }

      </div>

    </div>

  );
}

export default CustomerReviews;