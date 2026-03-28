import React from 'react'
import RightCard from './RightCard'

function RightContent(props) {
  return (
   <div id='right' className='h-full p-6 w-2/3 flex flex-nowrap gap-10 overflow-x-auto'>
     {props.users.map(function(elm,idx){
        return <RightCard key={idx} color={elm.color} id={idx} img={elm.img} tag={elm.tag} />
     })}
    </div>
  )
}

export default RightContent
