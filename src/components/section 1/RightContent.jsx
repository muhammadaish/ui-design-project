import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const RightContent = (props) => {
  return (
    <div id='right' className='h-[60vh] sm:h-[70vh] lg:h-full flex rounded-4xl overflow-x-auto flex-nowrap gap-4 sm:gap-6 lg:gap-10 p-4 sm:p-6 w-full lg:w-2/3 min-w-0'>
        {props.users.map(function(elem,idx){
          return <RightCard key={idx} color={elem.color} id={idx} img={elem.img} tag={elem.tag} />
        })}
    </div>
  )
}

export default RightContent