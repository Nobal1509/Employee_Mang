import React, { useContext } from "react";
import { AuthContext } from "../../context/AuthProvider";

const AllTask = () => {
  const [userData , setUserData] = useContext(AuthContext);
  return (
    <div className="bg-[#1c1c1c] p-5 rounded mt-5 h-60 ">
      <div className="bg-red-700 mb-2 py-2 px-4 flex justify-between rounded">
        <h2 className="w-1/5">Employye Name</h2>
        <h3 className="w-1/5">New Task</h3>
        <h5 className="w-1/5">Active Task</h5>
        <h5 className="w-1/5">Completed Task</h5>
        <h5 className="w-1/5">Failed Task</h5>
      </div>
      <div className="h-[80%] overflow-auto">
        {userData.map((elem, idx) => {
        return (
          <div key={idx} className="bg-transparent border-2 border-emerald-500 mb-2 py-2 px-4 flex justify-between rounded">
            <h2 className="w-1/5 bg-transparent">{elem.firstName}</h2>
            <h3 className="w-1/5">{elem.taskCounts.newTask}</h3>
            <h5 className="w-1/5">{elem.taskCounts.active}</h5>
            <h5 className="w-1/5">{elem.taskCounts.completed}</h5>
            <h5 className="w-1/5">{elem.taskCounts.failed}</h5>
          </div>
        );
      })}
      </div>
    </div>
  );
};

export default AllTask;
