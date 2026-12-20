import { useState } from "react";

function count(ele){
  console.log(ele);
}

const App=()=> {

  const formHandler=()=>{
    console.log("form submitted");
  }

  const handleChange=(e)=>{
    console.log(name);
    setName("");
  }

  const [count, setCount] = useState(0);
  const [name, setName] = useState("");
  return (
    <>
    {/* <div >
      <h1>value of count: {count}</h1>
      <button onClick={()=>setCount(count+1)}>Increment</button>
        <button onClick={()=>{count> 0 && setCount(count-1)}}>Decrement</button>
      <button onClick={()=>setCount(0)}>Reset</button>
    </div> */}
    <br />
    <div className="formhandling">
      <form onSubmit={(e)=>handleChange(e)}>
        <label >Name:</label>
        <input type="text" 
        placeholder="please enter your name" 
        value={name}
        onChange={(e)=>{setName(e.target.value)}}
        />
        
        <button type="submit" on>
          Submit
        </button>
      </form>
    </div>
    </>
  );
}

export default App;
