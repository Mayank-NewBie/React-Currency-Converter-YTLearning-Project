import { ArrowLeftRight } from "lucide-react"

const InputBox=({dataKeys,fromCurrency,setFromCurrency,toCurrency,setToCurrency,inputValue,setInputValue})=>{
  const swapHandler=()=>{
    const temp=fromCurrency
    setFromCurrency(toCurrency)
    setToCurrency(temp)
  }
  return(
    <div className="flex items-center gap-10">
      <div className="Amount w-fit">
        <h1 className="text-green-400 text-center mb-2 text-2xl">
          Amount
        </h1>
        <input 
          type="number" 
          className="px-8 py-3 bg-zinc-200 text-black rounded-2xl"  placeholder="Write Amount" 
          value={inputValue} 
          onChange={(e)=>setInputValue(e.target.value)}
        />
      </div>
      <div className="from w-fit">
        <h1 className="text-green-400 text-center mb-2 text-2xl">
          From
        </h1>
        <select 
          name="currency" 
          id="currency" 
          value={fromCurrency} 
          className="px-8 py-3 bg-zinc-200 text-black rounded-2xl" 
          onChange={(e)=>setFromCurrency(e.target.value)
        }>
          {dataKeys.map((elem,idx)=>{
            return(
              <option value={elem} key={idx}>{elem}</option>
            )
          })}
        </select>
      </div>
      <span className="bg-green-800 p-2 rounded-full">
        <ArrowLeftRight onClick={()=>{
          swapHandler()
        }}/>
      </span>
      <div className="to w-fit">
        <h1 className="text-green-400 text-center mb-2 text-2xl">
          To
        </h1>
        <select 
          name="currency" 
          id="currency" 
          value={toCurrency} 
          className="px-8 py-3 bg-zinc-200 text-black rounded-2xl" 
          onChange={(e)=>setToCurrency(e.target.value)}
        >
          {dataKeys.map((elem,idx)=>{
            return(
              <option value={elem} key={idx}>{elem}</option>
            )
          })}
        </select>
      </div>
    </div>
  )
}

export default InputBox