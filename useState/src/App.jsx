import { useState } from "react";

function count(ele){
  console.log(ele);
}

const App=()=> {

  const [count, setCount] = useState(0);
  return (
    <div >
      <h1>value of count: {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>{count> 0 && setCount(count-1)}}>Decrement</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div>
  );
}

export default App;
