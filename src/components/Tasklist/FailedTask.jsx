import React from 'react'

const FailedTask = ({data}) => {
  return (
    <div className="shrink-0 h-full w-[300px] p-2 bg-red-500 rounded-xl">
        <div className="flex justify-between items-center">
          <h3 className="px-3 py-1 bg-[#0A192F] rounded">{data.category}</h3>
          <h4 className="text-sm bg-[#0A192F] rounded p-1">{data.taskDate}</h4>
        </div>
        <h2 className="mt-5 text-2xl font-semibold">{data.taskTitle}</h2>
        <p className="text-sm mt-2">{data.taskDescription}</p>
        <div className='mt-2'>
            <button className='bg-[#0A192F] w-full  rounded-2xl py-1'>Fail</button>
        </div>
      </div>
  )
}

export default FailedTask
