'use client'
import { useState } from "react";

export default function Home() {
  const [currentValue, setCurrentValue] = useState("")
  const [previousValue, setPreviousValue] = useState("")
  const [operation, setOperation] = useState("")

const handleClick = (num) => {
  setCurrentValue((prev) => (prev ?? "") + num);
};
const handleDel=() => {
  setCurrentValue(currentValue.slice(0,-1))
}
const reset=(params) => {
  setCurrentValue('');
  setOperation('');
  setPreviousValue('');
}
const handleOpreation=(op) => {
  if(!currentValue) 
    return
  setOperation(op)
  setPreviousValue(currentValue)
  setCurrentValue('')
}

const calculate = () => {
  // If user typed full expression manually like 12+5
  if (previousValue === "" && operation === "") {
    try {
      const expression = currentValue.replace(/X/g, "*");
      const result = Function("return " + expression)();
      setCurrentValue(String(result));
    } catch (err) {
      setCurrentValue("Error");
    }
    return;
  }

  // Otherwise use button-based calculator logic
  if (!currentValue || !previousValue || !operation) return;

  const prev = parseFloat(previousValue);
  const curr = parseFloat(currentValue);
  let result = 0;

  switch (operation) {
    case "+":
      result = prev + curr;
      break;
    case "-":
      result = prev - curr;
      break;
    case "X":
      result = prev * curr;
      break;
    case "/":
      result = prev / curr;
      break;
  }

  setCurrentValue(String(result));
  setPreviousValue("");
  setOperation("");
};




 
 

  return (
    <div className=" bg-slate-900 min-h-[88.6vh] flex flex-col items-center">
      <div className="flex flex-col my-24">
      <input onChange={e=>{setCurrentValue(e.target.value)}} value={currentValue} className="my-4 bg-slate-500 px-8 py-4 rounded-lg text-white" type="text" placeholder="0"  />
      <div className="buttons grid grid-cols-4 gap-2">
       <button onClick={e=>{handleClick('1')}}  className=" px-5 cursor-pointer py-2 bg-white rounded-sm">1</button>
       <button onClick={e=>{handleClick('2')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">2</button>
       <button onClick={e=>{handleClick('3')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">3</button>
       <button onClick={e=>{handleDel()}} className=" px-5 cursor-pointer py-2 bg-blue-600 text-white rounded-sm">Del</button>
       <button onClick={e=>{handleClick('4')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">4</button>
       <button onClick={e=>{handleClick('5')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">5</button>
       <button onClick={e=>{handleClick('6')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">6</button>
       <button onClick={e=>{handleOpreation('+')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">+</button>
       <button onClick={e=>{handleClick('7')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">7</button>
       <button onClick={e=>{handleClick('8')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">8</button>
       <button onClick={e=>{handleClick('9')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">9</button>
       <button onClick={e=>{handleOpreation('-')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">-</button>
       <button onClick={e=>{handleClick(".")}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">.</button>
       <button onClick={e=>{handleClick('0')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">0</button>
       <button onClick={e=>{handleOpreation('/')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">/</button>
       <button onClick={e=>{handleOpreation('X')}} className=" px-5 cursor-pointer py-2 bg-white rounded-sm">X</button>
      </div>
      <div className="flex gap-2 my-3">
        <button onClick={()=>{reset()}} className="bg-blue-600 cursor-pointer px-5 py-2 w-1/2 text-white rounded-sm">Reset</button>
        <button onClick={()=>{calculate()}}  className=" px-5 cursor-pointer py-2 w-1/2 bg-red-800 text-white rounded-sm">=</button>
      </div>
      </div>
    </div>
  );
}
