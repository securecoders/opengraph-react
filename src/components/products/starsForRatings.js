import React from 'react';

// Ratings are scraped, so clamp the scale before looping over it.
const MAX_STARS = 5;

const clamp = (n, min, max) => Math.min(Math.max(n, min), max);

const RenderStarsForRating = ({ rating }) => {
    const bestRating = clamp(parseInt(rating?.bestRating, 10) || 0, 0, MAX_STARS);
    const ratingValue = parseFloat(rating?.ratingValue) || 0;
    const reviewCount = parseInt(rating?.reviewCount, 10);

    let starArr = [];
    for (let i = 0; i < bestRating; i++){
      if(i < ratingValue){
        starArr.push(<i  key={`star-${i}`} className={"coloredStar"}>★</i>)
      } else {
        starArr.push(<i key={`star-${i}`} >★</i>)
      }
    }

    return (
      <p>
        {starArr}
        {Number.isFinite(reviewCount) && reviewCount >= 0
          ? <span className={'greyText'}>{` ${reviewCount} reviews`}</span>
          : null}
      </p>
    )

};

export default RenderStarsForRating;
