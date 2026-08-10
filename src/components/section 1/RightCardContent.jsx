import React from 'react'

const RightCardContent = (props) => {
    return (
        <div className='absolute top-0 left-0 h-full w-full p-4 sm:p-6 lg:p-8 flex flex-col justify-between'>
            <h2 className='bg-white text-lg sm:text-xl font-semibold rounded-full h-10 w-10 sm:h-12 sm:w-12 flex justify-center items-center transition-transform duration-300 hover:scale-110 hover:rotate-12'>{props.id+1}</h2>
            <div>
                <p className='text-shadow-2xs text-base sm:text-lg lg:text-xl leading-relaxed text-white mb-8 sm:mb-14 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-500'>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Iure accusamus cupiditate voluptatibus mollitia alias tempora.</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:props.color}} className='text-white text-sm sm:text-base font-medium px-5 sm:px-8 py-2 rounded-full transition-transform duration-300 hover:scale-105 shadow-lg'>{props.tag}</button>
                    <button className='text-white font-medium px-3 py-2 rounded-full bg-white/20 backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-black hover:rotate-45'><i className="ri-arrow-right-line"></i></button>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent