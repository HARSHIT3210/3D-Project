import React from "react";
import { counterItems } from "../constants";
import Countup from "react-countup";

export const AnimatedCounter = () => {
  return (
    <div id="counter" className="padding-x-lg xl:mt-0 mt-32">
      <div className="mx-auto grid-3-cols">
        {counterItems.map((item, index) => (
          <div className="bg-black border-1 border-gray-200 shadow-2xl rounded-lg p-2 md:p-10 flex flex-col justify-center gap-2">
            <div
              key={index}
              className="counter-number text-white md:p-0 p-3 text-3xl md:text-5xl font-bold mb-2"
            >
              <Countup suffix={item.suffix} end={item.value} />
              <h2 className="text-sm mt-4">{item.label}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
