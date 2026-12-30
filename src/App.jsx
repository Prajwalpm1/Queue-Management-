import React, { useState } from 'react'
import QueueForm from './components/QueueForm'
import QueueDisplay from './components/QueueDisplay'

const App = () => {

  const [queue, setQueue] = useState([])

  const addToQueue = (customer) => {
    setQueue([...queue, {...customer , id:Date.now(), status : 'wating'}])
  }

   const updateStatus = (id,newStatus) => {
    setQueue(queue.map(customer =>
      customer.id === id ? {...customer,status:newStatus} : customer
    ))
  }

   const removeFromQueue = (id) => {
    setQueue(queue.filter(customer => customer.id !== id))
  }

  
  return (
    <div className='h-screen w-full bg-[#1a1a1a] flex items-center flex-col'>
      <header className='py-9 flex items-center justify-center flex-col'>
        <h1 className='text-[#2196f3] text-5xl  font-bold'>Queue Manegement</h1>
        <p className='text-2xl pt-3'>Manege Your Customer Efficiently</p>
     </header>
     <main className='flex justify-between h-screen px-20 py-8 gap-10 w-full '>
        <QueueForm onAdd={addToQueue}/>
        <QueueDisplay queue ={queue} onupdateStatus = {updateStatus} onRemove = {removeFromQueue} />
     </main>
    </div>
  )
}

export default App