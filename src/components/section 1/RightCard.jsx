import RightCardContent from './RightCardContent'

const RightCard = (props) => {
    return (
        <div className='h-full shrink-0 overflow-hidden relative w-60 sm:w-72 lg:w-80 rounded-4xl group transition-transform duration-500 hover:-translate-y-2 hover:shadow-2xl'>
            <img className='h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110' src={props.img} alt="" />
            <div className='absolute inset-0 bg-linear-to-t from-black/60 via-black/10 to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-500' />
            <RightCardContent color={props.color} id={props.id} tag={props.tag} />
        </div>
    )
}

export default RightCard