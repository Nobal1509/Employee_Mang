import React from 'react'

const AcceptTask = ({data}) => {
  return (
    <div className="shrink-0 h-full w-[300px] p-2 bg-emerald-400 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="px-3 py-1 bg-[#0A192F] rounded">{data.category}</h3>
          <h4 className="text-sm bg-[#0A192F] rounded p-1">{data.taskDate}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
        <p className="text-sm mt-2">
          {data.taskDescription}
         </p>
        <div className='flex justify-between mt-4'>
            <button className='bg-[#0A192F] p-2 text-sm rounded-2xl'>mark a completed</button>
            <button className='bg-[#0A192F] p-2 text-sm rounded-2xl'>mark as failed</button>
        </div>
      </div>
  )
}

export default AcceptTask
