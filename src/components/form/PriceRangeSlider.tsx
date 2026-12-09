import React, { useState, useRef } from "react";
import RangeSliderInput from "react-range-slider-input";
import "react-range-slider-input/dist/style.css";

// Define the props interface
interface PriceRangeSliderProps {
  isLimit?: boolean;
}

const PriceRangeSlider: React.FC<PriceRangeSliderProps> = ({}) => {
  const minLimit = 4000;
  const maxLimit = 5000;

  const [values, setValues] = useState<[number, number]>([4121.53, 4619.69]);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Calculate position percentage for buttons
  const getPositionPercent = (value: number): number =>
    ((value - minLimit) / (maxLimit - minLimit)) * 100;

  const horizontalOffset = 36 + 23;

  // Handler for range slider input with proper typing
  const handleRangeChange = (newValues: number[] | [number, number]) => {
    // Ensure we have exactly 2 values
    if (Array.isArray(newValues) && newValues.length >= 2) {
      setValues([newValues[0], newValues[1]]);
    }
  };

  return (
    <div className="max-w-md mx-auto relative">
      <div ref={sliderRef} className="pt-4">
        {/* Left Price Button */}
        <button
          style={{
            position: "absolute",
            top: "-10px",
            left: `calc(${getPositionPercent(values[0])}% - ${horizontalOffset}px)`,
            transition: "left 0.3s ease",
            zIndex: 10,
            pointerEvents: "auto",
            whiteSpace: "nowrap",
          }}
          className="bg-purple-200 px-4 py-2 rounded-md font-normal text-[#4c3aff] dark:text-[#fff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
          onClick={() => setValues([4121.53, values[1]])}
        >
          ${values[0].toFixed(2)}
        </button>

        {/* Right Price Button */}
        <button
          style={{
            position: "absolute",
            top: "-10px",
            left: `calc(${getPositionPercent(values[1])}% - ${horizontalOffset}px)`,
            transition: "left 0.3s ease",
            zIndex: 10,
            pointerEvents: "auto",
            whiteSpace: "nowrap",
          }}
          className="bg-purple-200 px-4 py-2 rounded-md font-normal text-[#4c3aff] dark:text-[#fff] dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
          onClick={() => setValues([values[0], 4619.69])}
        >
          ${values[1].toFixed(2)}
        </button>
        
        <RangeSliderInput
          min={minLimit}
          max={maxLimit}
          step={0.01}
          value={values}
          onInput={handleRangeChange}
          className="mt-10 custom-range-slider dark:bg-gradient-to-br dark:from-[#6659b0] dark:to-[#b4735b]"
        />
      </div>

      {/* Min/Max Values */}
      <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mt-4">
        <span>Min: ${values[0].toFixed(2)}</span>
        <span>Max: ${values[1].toFixed(2)}</span>
      </div>
    </div>
  );
};

export default PriceRangeSlider;