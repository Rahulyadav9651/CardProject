import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Navbar from './component/Navbar'
import Filter from './component/Filter'
import Cards from './component/Cards';
import { apiUrl, filterData } from './data';
import Spinner from './component/Spinner'


function App() {
const [course ,setCourse]= useState(null);
const[loading, setLoading]= useState(true);
const [category, setCategory]= useState(filterData[0].title);


  useEffect(()=>{

const fetchData= async ()=>{
  setLoading(true);
const res= await fetch(apiUrl);
const output= await res.json();
console.log(output);
setCourse(output.data)
setLoading(false);
}

fetchData();


  },[]);






  return (
    <div className='min-h-screen flex flex-col border-s-gray-500'>
<div><Navbar/>
</div>

<div><Filter filterData={filterData} category={category} setCategory={setCategory}/> </div>
<div className='w-11/12 max-w-1200px mx-auto flex justify-center items-center min-h-50vh flex-wrap'>
{/* <Cards course={course} /> */}

{
  loading ? <Spinner/> : <Cards courses={course} category={category}/>
}
</div>

    </div>
    
  )
}

export default App
