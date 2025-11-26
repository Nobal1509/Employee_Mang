import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider';

const CreateTask = () => {

      const [userData , setUserData] = useContext(AuthContext);

      const [taskTitle, setTaskTitle] = useState('')
      const [taskDescription, setTaskDescription] = useState('')
      const [taskDate, setTaskDate] = useState('')
      const [asignTo, setAsignTo] = useState('')
      const [category, setCategory] = useState('')

      const [newTask, setNewTask] = useState({})
      const submmitHandler=(e)=>{
            e.preventDefault();
            setNewTask({taskTitle,taskDescription,taskDate,category,active:false,newTask:true,failed:false,completed:false})
            const data = userData

            data.forEach(function(elem){
                  if(asignTo == elem.firstName){
                        elem.tasks.push(newTask)
                  }
            })
            setUserData(data)
            console.log(data)

            setAsignTo('')
            setCategory('')
            setTaskTitle('')
            setTaskDescription('')
            setTaskDate('')
      }
  return (
    <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
        <form onSubmit={(e)=>{
            submmitHandler(e);
        }} className='flex w-full flex-wrap items-start justify-between'>
          <div className='w-1/2'>
            <div >
                  <h3 className='text-sm text-gray-300 mb-0.5'>Task title</h3>
                  <input value={taskTitle} onChange={(e)=> setTaskTitle(e.target.value)} className='text-sm py-1 px-2 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='Enter Task Title' />
            </div>
            <div>
                  <h3 className='text-sm text-gray-300 mb-0.5'>Date</h3>
                  <input value={taskDate} onChange={(e)=> setTaskDate(e.target.value)} className='text-sm py-1 px-2 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="date" placeholder='Enter deadline' name="" id="" />
            </div>
            <div>
                  <h3 className='text-sm text-gray-300 mb-0.5'>Assign to</h3>
                  <input value={asignTo} onChange={(e)=> setAsignTo(e.target.value)} className='text-sm py-1 px-2 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" name="" id="" placeholder='Employee Name' />
            </div>
            <div>
                  <h3 className='text-sm text-gray-300 mb-0.5'>Category</h3>
                  <input  value={category} onChange={(e)=> setCategory(e.target.value)} className='text-sm py-1 px-2 rounded outline-none bg-transparent border-2 border-gray-400 mb-4' type="text" placeholder='design,dev,etc'/>
            </div>
          </div>
            <div className='w-1/2 flex flex-col items-start'>
                  <h3 className='text-sm text-gray-300 mb-0.5'>Task-Description</h3>
                  <textarea value={taskDescription} onChange={(e)=> setTaskDescription(e.target.value)} className='w-full h-50 text-sm py-2 px-4 rounded outline-none bg-transparent border-2 border-gray-400 resize-none' cols="30" rows="10" name="" id=""></textarea>
                  <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full'>Create Task</button>
            </div>
            
        </form>
      </div>
  )
}

export default CreateTask
