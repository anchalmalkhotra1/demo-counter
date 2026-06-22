import React from 'react'
import {useSelector, useDispatch} from "react-redux"
import {increment, decrement, incrementByAmount, decrementByAmount} from "./Slice"
import { Plus } from 'lucide-react';
import { Minus } from 'lucide-react';

function Counter() {
    const Count = useSelector((state) => state.Count.value);
    const dispatch = useDispatch();

    return(
        <div className = "w-90 h-90 bg-gray-300 text-center border border-red-300 rounded-lg items-center mx-auto mt-20">
            <h2 className="text-3xl font-bold p-10 bg-red-500 text-white">COUNTER APP</h2>
            <h1 className="text-2xl font-bold text-center mt-10"> <span className="text-red-700">Count:</span> {Count}</h1>
            <div className="flex gap-10 mt-6 justify-center">
            <button onClick={() => dispatch(increment())} className=" w-6 flex justify-between border rounded-lg font-black text-green-700 border-black"><Plus /></button>
            <button onClick={() => dispatch(decrement())} className=" w-6 border rounded-lg justify-between font-black text-red-500 border-black"><Minus /></button>
            </div>
             <div className="flex justify-between p-5">
            <button onClick={() =>{console.log("clicked"); dispatch(incrementByAmount(5))}} className="mt-8 border rounded-lg p-2 px-3 bg-green-400 font-bold">+5</button>
            <button onClick={() =>{console.log("clicked"); dispatch(decrementByAmount(5))}} className="mt-8 border rounded-lg p-2 px-3 bg-red-400 font-bold">-5</button>
            </div>

        </div>
    );
}

export default Counter;