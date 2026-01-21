import { useState,useEffect } from "react";

function useCurrencyInfo(currency){
  const[data,setData]=useState({})
  useEffect(()=>{
    const getData=async()=>{
      const resp=await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
      const ans=await resp.json()
      setData(ans[currency])
    }
    getData()
  },[currency])
  return data
}

export default useCurrencyInfo    