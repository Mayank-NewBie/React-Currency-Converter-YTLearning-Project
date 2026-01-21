import { use, useState } from "react"
import useCurrencyInfo from "./hooks/useCurrencyInfo"
import InputBox from "./components/InputBox"
const App=()=>{
  const[currency,setCurrency]=useState('usd')
  const data=useCurrencyInfo(currency)
  const dataKeys=Object.keys(data)
  const [fromCurrency,setFromCurrency]=useState('usd')
  const [toCurrency,setToCurrency]=useState('inr')
  const [inputValue,setInputValue]=useState(0)
  const [showResult,setShowResult]=useState(false)
  const rate=Number(data[toCurrency])
  const answer=Math.round(inputValue*rate)

  return(
    <div className="w-full h-screen bg-zinc-950 text-white flex flex-col gap-10 px-8">
      <h1 className="text-7xl mb-8">Currency Converter</h1>
      <InputBox 
        dataKeys={dataKeys} 
        fromCurrency={fromCurrency} 
        setFromCurrency={setFromCurrency} 
        toCurrency={toCurrency} 
        setToCurrency={setToCurrency} 
        inputValue={inputValue} 
        setInputValue={setInputValue}
      />
      <button className="w-fit bg-green-800 px-4 py-2 mx-2 rounded active:bg-green-900" onClick={()=>{
        setCurrency(fromCurrency)
        setShowResult(true)
      }}>
        Convert
      </button>
      {showResult&&(
        <h3 className="text-2xl">Converted Value: 
          <span className="text-green-500">
            {answer}
          </span>
        </h3>
      )}  
    </div>
  )
}

export default App