import React,{useId} from "react";

function InputBox({label,amount,onAmountChange,onCurrencyChange,currencyOptions = [],
    selectedCurrency = "usd",amountDisabled = false,
    currencyDisabled = false,
    className = "",
}){
    const id = useId()
    return (
        <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
            <div className="flex-1 mr-4">
                <label htmlFor="currency" className="text-black/40 mb-2 inline0block">{label}</label>
                <input type="number"
                    id={id}
                    className="outline-none w-full bg-transparent py-1.5"
                    placeholder="Amount" disabled={amountDisabled} value={amount} onFocus={(e)=>{
                            e.target.value = null
                    }}
                    onChange={(e)=> onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div>
                <div className="w-40 text-right">
                    <p className="text-black/40 mb-2 w-full">Currency Type</p>
                    <select className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
                        value={selectedCurrency}
                        onChange={(e)=>{
                            onCurrencyChange && onCurrencyChange(e.target.value)
                        }}
                        disabled={currencyDisabled}>
                        {currencyOptions.map((currency)=>(<option key={currency} value={currency}>{currency}</option>))}    
                        
                    </select>
                </div>
            </div>
        </div>
    )
}

export default InputBox;