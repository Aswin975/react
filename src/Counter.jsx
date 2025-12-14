import { useEffect, useState } from "react";

export const Counter = () =>{
    
    const [count , setCount] = useState(0);
    // const [color , setColor] = useState("");

    const decrement=()=>{
        setCount(preState=> preState -1 );
      
    }

    
    const increment=()=>{
        setCount(preState=> preState+1);
    }

    // const theme=()=>{
    //     if (count>5){
    //         setColor("blue")
    //     }
       
    //     else{
    //         setColor("red")
    //     }
    // }


    // useEffect(()=>{
    //     theme();
    // },[count])

    
    const color =  count > 5 ? "red" : "blue"


    return(
        <div style={{fontSize: "30px"}}>
        <h1>Counter Component</h1>
        <button style={{fontSize: "60px"}} onClick={decrement}>-</button>
        <span style={{fontSize: "60px", color}}>{count}</span>
        {/* <span style={{fontSize: "60px"}}>{color}</span> */}
        <button style={{fontSize: "60px"}} onClick={increment}>+</button>
       </div>
    )
}

