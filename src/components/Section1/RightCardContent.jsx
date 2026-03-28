import React from 'react'

function RightCardContent(props) {
  return (
     <div className="absolute top-0 left-0 h-full w-full  p-8 flex flex-col justify-between">
        <h2 className="bg-white text-xl font-bold rounded-full h-12 w-12 flex items-center justify-center">
          {props.id + 1}
        </h2>
        <div>
          <p className="text-xl leading-relaxed text-white mb-14">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Possimus
            repudiandae dolorum libero unde, beatae debitis?
          </p>
          <div className="flex justify-between">
            <button style={{backgroundColor:props.color}} className=" text-white font-medium px-8 py-2 rounded-full">
              {props.tag}
            </button>
            <button style={{backgroundColor:props.color}} className=" text-white font-medium px-4 py-2 rounded-full">
              <i class="ri-arrow-right-line"></i>
            </button>
          </div>
        </div>
      </div>
  )
}

export default RightCardContent
