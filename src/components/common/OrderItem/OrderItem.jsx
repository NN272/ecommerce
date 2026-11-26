import React from 'react'
import item1 from '../../../assets/ProductCard1.png'
import { useDispatch } from 'react-redux'
import { cartHandle } from '../../../store/slices/productReducer';

const OrderItem = (props) => {
    const dispatch = useDispatch();

    return (
        <article className="flex w-95 mt-3 bg-neutral-100 text-neutral-900">
            <img src={props.image} alt="" className="block h-30 w-30 object-cover" />

            <div className="flex flex-1 flex-col">
                <div className="flex items-start justify-between">
                <p className="m-0 text-sm">{props.title}</p>
                <button
                    type="button"
                    onClick={() => dispatch(cartHandle(props.id))}
                    className="cursor-pointer p-0 text-sm underline underline-offset-4"
                >
                    Remove
                </button>
                </div>

                <p className="mt-5 text-sm text-neutral-500">
                {props.color}/{props.size}
                </p>

                <div className="mt-auto flex items-baseline justify-between">
                <span className="text-sm text-[#0a1a8c]">1</span>
                <span className="text-sm font-medium">
                    {props.price}$
                </span>
                </div>
            </div>
        </article>
    )
}

export default OrderItem;