import { useState } from 'react';
import axios from 'axios';

function App(){


  
  const handleSubmit= async(e) => {
    e.preventDefault();
    const originalURL= e.target[0].value;
    const shortcode= e.target[1].value;
    try {
      const response= await axios.post('/api/shorten',{originalURL,shortcode});
      return response.data;
    } catch (error) {
      return {error: error.message};
    }
  };
  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter URL" />
        <input type="text" placeholder="Enter custom short URL: " />
        <button type="submit">Shorten</button>
      </form>
    </div>
  )
}
export default App;
