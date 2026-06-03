// Single review card
function ReviewCard(props){

  return(

    <div className="review-card">

      <h4>
        {props.review.name}
      </h4>

      <p>

        ⭐
        {props.review.rating}
        /5

      </p>

      <p>
        {props.review.comment}
      </p>

    </div>

  );
}

export default ReviewCard;