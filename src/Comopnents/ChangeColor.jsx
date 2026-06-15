import React, { useState } from 'react'

const ChangeColor = ({ color, setColor, colors }) => {
  return (
    <div className="flex justify-center flex-col gap-8 min-h-screen ">
      <h1 className="text-gary-400 text-3xl font-mono text-gray-200">
        Color Switcher App : <span>{color}</span>
      </h1>
      <div className="flex justify-center gap-10 text-white font-mono">
        {/* dynamically change background color  */}

        {colors.map((colorName) => {
          return (
            <button
              key={colorName}
              onClick={() => setColor(colorName)}
              className="py-3 px-8 rounded-2xl bg-gray-800 text-white hover:scale-105 transition cursor-pointer"
            >
              {colorName}
            </button>
          )
        })}

        {/* manually change background color  */}
        {/* <button
          className="bg-pink-700 py-3 px-8 rounded-2xl transition duration-300 hover:bg-pink-400 cursor-pointer"
          onClick={() => setColor('Pink')}
        >
          Pink
        </button>
        <button
          className="bg-red-700 py-3 px-8 rounded-2xl transition duration-300 hover:bg-red-400 cursor-pointer"
          onClick={() => setColor('Red')}
        >
          Red
        </button>
        <button
          className="bg-yellow-700 py-3 px-8 rounded-2xl transition duration-300 hover:bg-yellow-400 cursor-pointer"
          onClick={() => setColor('Yellow')}
        >
          Yellow
        </button>
        <button
          className="bg-blue-700 py-3 px-8 rounded-2xl transition duration-300 hover:bg-blue-400 cursor-pointer"
          onClick={() => setColor('Blue')}
        >
          Blue
        </button> */}
      </div>
    </div>
  )
}

export default ChangeColor
