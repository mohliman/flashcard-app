import React from 'react'

function StatCard({title, value, svg}) {
  return (
    <div className="border mb-4 rounded-xl flex justify-between items-center">
        <div className="">
            <div className="flex flex-col gap-2 px-4">
                <span>{title}</span>
                <span className="font-bold text-3xl">{value}</span>
            </div>
        </div>
        <div className=" border-l p-7 py-10">
            <img src={svg} alt="image" className="w-5 h-5" />
        </div>
    </div>
  )
}

export default StatCard
