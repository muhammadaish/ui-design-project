import React from 'react'
import LeftContent from './LeftContent'
import RightContent from './RightContent'

const Page1Content = ({ users }) => {
  return (
    <div className='pb-10 pt-4 flex flex-col lg:flex-row items-center gap-6 lg:gap-10 min-h-[90vh] lg:h-[90vh] px-4 sm:px-8 lg:px-18 min-w-0 overflow-hidden'>
        <LeftContent />
        <RightContent users={users} />
    </div>
  )
}

export default Page1Content