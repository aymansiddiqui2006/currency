import React, { useId } from "react";

function Input({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "usd",
  amountDisable = false,
  currencyDisable = false,
  className = "",
}) {
  const amountinput = useId();

  return (
    <div className={`bg-white p-4 rounded-lg text-sm flex justify-between items-end ${className}`}>
      {/* Left side - Amount input */}
      <div className="flex flex-col ">
        <label
          htmlFor={amountinput}
          className="text-black/40 mb-2 inline-block text-left"
        >
          {label}
        </label>
        <input
          id={amountinput}
          className="text-black outline-none bg-transparent py-0.5 font-medium rounded-md"
          placeholder="Amount"
          type="number"
          disabled={amountDisable}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
        />
      </div>

      {/* Right side - Currency dropdown */}
      <div className="flex flex-col w-1/3 text-right">
        <p className="text-black/40 mb-2 w-full">Currency Type</p>
        <select
          className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none text-black"
          value={selectCurrency}
          onChange={(e) =>
            onCurrencyChange && onCurrencyChange(e.target.value)
          }
          disabled={currencyDisable}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default Input;
