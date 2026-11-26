import React from 'react'

const Images = (props) => {
    return (
        <div className='flex justify-around' style={{width: "50%"}}>
            <img src={props.image} className="h-[32rem] border"></img>
        </div>
    )
}

export default Images;