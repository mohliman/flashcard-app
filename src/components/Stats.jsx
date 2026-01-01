import React from 'react'
import StatCard from './StatCard'
import totalCardsSvg from '../assets/images/icon-stats-total.svg'
import masteredSvg from '../assets/images/icon-stats-mastered.svg'
import inProgressSvg from '../assets/images/icon-stats-in-progress.svg'
import notStartedSvg from '../assets/images/icon-stats-not-started.svg'

function Stats() {

  return (
    <div className="min-w-xs border px-4 rounded-xl">
        <h2 className="py-3 font-bold text-xl">Study Statistics</h2>
        <div className="">
          <StatCard title = "Total Cards"
                  value = {40}
                  svg = {totalCardsSvg}/>
        <StatCard
                title = "Mastered"
                  value = {11}
                  svg = {masteredSvg}/>
        <StatCard
                title = "In Progress"
                  value = {21}
                  svg = {inProgressSvg}/>
        <StatCard
                title = "Not Started"
                  value = {8}
                  svg = {notStartedSvg}/>
        </div>
    </div>
  )
}

export default Stats
