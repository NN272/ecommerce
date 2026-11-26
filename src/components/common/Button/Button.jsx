import React from 'react'
import { useDispatch } from 'react-redux';
import { Link, useParams } from 'react-router-dom'
import { cartHandle } from '../../../store/slices/productReducer';

const Button = (props) => {
    const {id} = useParams();
    const dispatch = useDispatch();

    function handleClick(id) {
        if(id != undefined) {
            dispatch(cartHandle(id));
            console.log(props.path);
        }
    }

    return (
        <Link className='text-black' to={`/${props.path}/`}>
            <button onClick={() => handleClick(id)}
                className="mt-6 w-full bg-gray-300 py-3 text-xs font-medium uppercase tracking-wide transition hover:bg-neutral-900 hover:text-white"
            >
                {props.text}
            </button>
        </Link>
    )
}

export default Button;