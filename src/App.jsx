

import { Suspense } from 'react';
import './App.css'
import Result from './Component/Result'
import axios from 'axios';
import Sutdent from './Component/Sutdent';


const resultpromice = fetch("Result.json").then((res) => res.json()); 
const subjactPromice = axios.get('SubjactNumber.json');

function App() {
 

  return (
    <>
      <div className='bg-amber-900'>
        <h1 className="text-7xl">Vite + React</h1>
        <Suspense>
          <Result resultpromice={resultpromice}></Result>
        </Suspense>
        <Sutdent subjactPromice={subjactPromice}></Sutdent>
      </div>
    </>
  );
}

export default App;
