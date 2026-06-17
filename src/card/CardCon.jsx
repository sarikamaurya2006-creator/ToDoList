import { useEffect, useState } from "react";
function CardCon(){
let [count,setCount]=useState(0);
let [age,setAge]=useState(0);
console.log("count is rendered");
useEffect(()=>{
    console.log("Arrow Function is rendered");
},[age]);
    return (
        <div>
            
            <h2>Count={count}</h2>
            <h2>Age={age}</h2>
            <button class="btn btn-primary  type=button p-2 bg-warning" onClick={()=>setCount(count-1)}>-</button>
            <button class="btn btn-primary type=button p-2 bg-warning"onClick={()=>setCount(count+1)}>+</button><br/>
            <button class="btn btn-danger type=button p-2 bg-success"
            onClick={
                ()=>setAge(age+1)

            }>Age</button>
           

        </div>
    )

}
export default CardCon;