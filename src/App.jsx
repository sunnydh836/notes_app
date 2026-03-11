import React, { useState } from 'react'



const App = () => {

  const [title, setTitle] = useState('')
  const [details, setDetails] = useState('')

  const [task, setTask] = useState([])
  
  const submitHandler=(e)=>{
    e.preventDefault()

    const copyTask = [...task];
    copyTask.push({title,details})
    setTask(copyTask)
    setTitle('')
    setDetails('')
  }
  const deleteNote=(idx)=>{
    const copyTask=[...task]
    copyTask.splice(idx,1)
    setTask(copyTask)
  }
  return (
    <div className='h-screen lg:flex bg-black text-white'>
      <form onSubmit={(e)=>{
        submitHandler(e)

      }}
      className='flex gap-2 lg:w-1/2 flex-col p-10 items-start'>

        {/* Headiing wala section  */}
       
         <input  className='required border-2 w-full rounded outline-none  px-4 py-2' type='text' placeholder='Write notes heading'value={title} onChange={(e)=>{
          setTitle(e.target.value)

         }}></input>

         {/* Details wala section  */}

        <textarea className=' required flex items-start border-2 w-full outline-none rounded px-4 h-40 py-2' type='text' placeholder='Write details ' value={details} onChange={(e)=>{
          setDetails(e.target.value)
        }}></textarea>
        <button className='border-2  w-full active:scale-95 rounded outline-none font-bold px-10 py-2 text-black bg-white'>Add Notes</button>
      
      </form>
      <div className=' p-10 lg:w-1/2 lg:border-l-2 bg-gray-900'>
      <h1 className='text-4xl font-bold'>Recent notes</h1>
        <div className=' flex flex-wrap gap-5 h-[90%] items-start justify-start overflow-auto  mt-10'>
          {task.map(function (elem,idx){
           return <div key={idx} className=" flex flex-col items-start justify-between relative h-75 w-50 rounded-xl text-black pt-11 pb-5 px-5 bg-cover bg-[url('https://i.pinimg.com/736x/b3/7d/a9/b37da9ef505aefd5bad664fbdc6c8ffd.jpg')]">
          <div> 
           <h3 className='font-bold text-xl leading-tight'>{elem.title}</h3>
            <p className='mt-2 leading-tight font-medium text-gray-600'>{elem.details}</p>
          </div>
            <button onClick={()=>{
              deleteNote(idx)
            }} className='text-white  cusrsor-pointer active:scale-95   font-bold bg-red-500 w-full rounded'>Delete</button>
           </div>

          })}
        
        </div>
      </div>
    </div>
  )
}

export default App