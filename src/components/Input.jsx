import React, { forwardRef, useId } from 'react'

const Input = forwardRef( function Input({
    label,
    type = "text",
    className = "",
    ...props
}, ref){    //ref aya hai yahan
    const id = useId()
  return (
    <div className='w-full'>
        {label && <label htmlFor={id} className='block mb-1'>{label}</label>}
        <input type={type} className={`px-3 py-2 rounded-lg bg-white text-black outline-none focus:bg-gray-50 duration-200 
            border border-gray-200 w-full ${className} `} 
            ref={ref}
            id={id}
            {...props}/>
    </div>
  )
})

export default Input

/*ref ek pointer ki tarah hota hai, kisi bhi node ke andar jab hum ref ko kuch variable dete hain toh phir hum uss variable ka use karke
 uss node ko access kar paate hain aur uske saath cheezein kar paate hain*/

/*if a parent wants to pass a ref down to a child’s DOM element, it doesn’t work directly — because refs don’t behave like normal props.
forwardRef is a React utility that lets your component accept a ref from its parent and pass it to a child element. */