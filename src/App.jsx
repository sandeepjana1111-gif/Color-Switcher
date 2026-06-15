import React, { useState } from 'react'
import ChangeColor from './Comopnents/ChangeColor'

const App = () => {
  const [color, setColor] = useState('white')

  const colors = [
    'Pink',
    'Yellow',
    'Blue',
    'Red',
    'Cyan',
    'Orange',
    'Skyblue',
    'green',
  ]

  return (
    <div
      className="min-h-screen bg-gray-900 text-2xl  flex justify-center items-center"
      style={{ backgroundColor: color.toLowerCase() }}
    >
      <ChangeColor color={color} setColor={setColor} colors={colors} />
    </div>
  )
}

export default App
