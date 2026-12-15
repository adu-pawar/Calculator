import { useState } from 'react'
import './App.css'

function App() {
  const [display,setDisplay] = useState("");

let handelCal = ()=>{

}

let number = (num)=>{
  setDisplay((pre)=>(pre+num))
}

let calculate = ()=>{
   try {
            if (!display || !/^[0-9+\-*/%.() ]+$/.test(display)) return;

            let result = Function('"use strict"; return (' + display + ')')();

            setDisplay(String(result));
        } catch {
            setDisplay("Error");
        }
}

  return (
     <div className="calculator">

        <input value={display} onChange={handelCal} type="text" id="display" placeholder="0" readonly/>

        <div className="buttons">
            <button className="operator" onClick={()=>setDisplay("")}>AC</button>
            <button className="operator" onClick={()=> setDisplay((pre)=> pre.slice(0,-1)  )}>DEL</button>
            <button className="operator" onClick={()=>number("%")}>%</button>
            <button className="operator" onClick={()=>number("/")}>÷</button>

            <button onClick={()=>number("7")}>7</button>
            <button onClick={()=>number("8")}>8</button>
            <button onClick={()=>number("9")}>9</button>
            <button className="operator" onClick={()=>number("x")}>×</button>

            <button onClick={()=>number("4")}>4</button>
            <button onClick={()=>number("5")}>5</button>
            <button onClick={()=>number("6")}>6</button>
            <button className="operator" onClick={()=>number("-")}>−</button>

            <button onClick={()=>number("1")}>1</button>
            <button onClick={()=>number("2")}>2</button>
            <button onClick={()=>number("3")}>3</button>
            <button className="operator" onClick={()=>number("+")}>+</button>

            <button onClick={()=>number('00')}>00</button>
            <button onClick={()=>number("0")}>0</button>
            <button onClick={()=>number(".")}>.</button>
            <button className="equal" onClick={()=>calculate()}>=</button>
        </div>

    </div>
  )
}

export default App
