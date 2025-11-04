
import { useState } from 'react';
import './App.css'

function App() {

  const api_url = "https://dog.ceo/api/breeds/image/random"



  const [dogImage,setDogImage] = useState("");

  async function getImage() {
    const response = await fetch(api_url);
    const dogData = await response.json();
    if(dogData && dogData.status =="success"){
        setDogImage(dogData.message)

    }else{
      setDogImage("")
    }
  }

  return (
    <div className='container'>

      <button onClick={getImage}>get a random image of a dog</button>
      
      <img className='dogImage' src={dogImage} alt='iaof a dog'/>
    </div>
    
  )
}

export default App
