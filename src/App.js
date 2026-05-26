import logo from './logo.svg';
import './App.css';
import { useState } from 'react';

function App() {
  const [count,setcount]=useState(0);
  function incre()
  {
    setcount(count+1);
  }
  function decre()
  {
    if(count>0)
    {
      setcount(count-1);
    }
  }
  return (
    <>
    <h1>{count}</h1>
    <button onClick={incre}>Increment</button>
    <button onClick={decre}>Decrement</button>
    </>
  );
}
export default App;
