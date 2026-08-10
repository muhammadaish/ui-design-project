import React from 'react'
import HeroText from './HeroText'
import Arrow from './Arrow'

const LeftContent = () => {
    return (
        <div className='h-full flex flex-col justify-between w-full lg:w-1/3 min-w-0'>
            <HeroText />
            <Arrow />
        </div>
    )
}

export default LeftContent