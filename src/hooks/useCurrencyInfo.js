import React from "react";
import { useEffect,useState } from "react";

function useCurrencyInfo(currency){
    const [data,setData] = useState({})
    const date = new Date()
    useEffect(()=>{
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@2024-03-06/v1/currencies/${currency}.json`)
        .then((res)=>{
            const response =  res.json()
            return response
        })
        .then((res) => setData(res[currency]));
    },[currency])
    
    return data
}

export default useCurrencyInfo