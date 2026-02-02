import React from 'react'
import Versace from "../assets/Versace.png";
import Zara from "../assets/Zara.png";
import Prada from "../assets/Prada.png";
import Gucci from "../assets/Gucci.png";
import Calvin from "../assets/Calvin.png";

const Brands = () => {
  return (
    <div className="w-full bg-black">
      <ul className="flex flex-wrap justify-center sm:justify-between items-center gap-6 sm:gap-10 px-6 sm:px-16 lg:px-60 py-8">
        <li>
          <img src={Versace} alt="versace" className="h-6 sm:h-8 lg:h-10 object-contain" />
        </li>
        <li>
          <img src={Zara} alt="zara" className="h-6 sm:h-8 lg:h-10 object-contain" />
        </li>
        <li>
          <img src={Gucci} alt="gucci" className="h-6 sm:h-8 lg:h-10 object-contain" />
        </li>
        <li>
          <img src={Prada} alt="prada" className="h-6 sm:h-8 lg:h-10 object-contain" />
        </li>
        <li>
          <img src={Calvin} alt="calvin klein" className="h-6 sm:h-8 lg:h-10 object-contain" />
        </li>
      </ul>
    </div>
  )
}

export default Brands
