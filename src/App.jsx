// import React from 'react';

import PhotoListItem from './components/PhotoListItem';
import './App.css';

const sampleDataForPhotoListItem = {
  id: "1",
  location: {
    city: "Montreal",
    country: "Canada",
  },
  imageSource: "../../public/Image-1-Regular.jpeg", 
  username: "Joe Example",
  profile: "../..//public/profile-1.jpg",
};

// Note: Rendering a single component to build components in isolation
const App = () => (
  <div className="App">
    <PhotoListItem sampleData={sampleDataForPhotoListItem} />
  </div>
)

export default App