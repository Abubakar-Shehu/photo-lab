// import React from 'react';



const PhotoListItem = (props) => {
  /* Component Code */
  const sampleData = props.sampleData

  return (
    <div>
      <img src={sampleData.imageSource} alt="Bigger picture" />
      <img src={sampleData.profile} alt="Profile picture" />
      <h1>{sampleData.username}</h1>
      <p>{sampleData.location.city}, {sampleData.location.country}</p>
    </div>
  );
}

export default PhotoListItem