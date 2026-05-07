 import axios from 'axios'

const App = () => {



const getData = async() => {
 

 const response = await axios.get("https://picsum.photos/v2/list?page=2&limit=100")
 const data = response.data
 console.log(data)
 

}

  return (
    <div className='bg-black text-white h-screen'>
     <button onClick={getData} className="bg-green-600 px-6 py-5 rounded-2xl mt-20 mx-30 active:scale-95">Get data</button>
     
    </div>
  )
}

export default App
