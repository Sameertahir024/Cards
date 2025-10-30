import React, { useState } from 'react'

const Card = ({value}) => {
    const [reveal , setReveal] = useState(false)
  return (
    <div className='border-2 w-32 h-9 flex items-center justify-center cursor-pointer' onClick={()=>setReveal(!reveal)}>
        {  reveal ? (<div className=' text-balance'>{value}</div>):(<div>?</div>)}
    </div>
  )
}

export default Card