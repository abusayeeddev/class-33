import React from 'react'
import Heading from './componets/Heading'
import Button from './componets/Button'

function App() {
  return (
    <>
      <div className="w-330 mx-auto h-25 px-5 text-center">
        <Heading />
        <h1 className='text-[55px] text-blue-400 text-center font-bold capitalize '>Welcome to my website. </h1>
        <Button />
      </div>
    </>
  )
}

export default App