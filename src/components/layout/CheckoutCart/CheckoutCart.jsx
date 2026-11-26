import React from 'react'
import OrderItem from '../../common/OrderItem/OrderItem';
import { useSelector } from 'react-redux';
import { selectProducts } from '../../../store/slices/productReducer';

const CheckoutCart = () => {
    const items = useSelector(selectProducts).products;
    const filtered = items.filter(item => item.isInCart === true);

    var total = 0;

    if(filtered.length > 0) {
        for(let i = 0;i < filtered.length; i+=1) {
            total = total + filtered[i].price;
        }
    }

    return (
        <div className='border-1 w-[32rem] h-[36rem] flex justify-center flex-col items-center'>
            <div className='w-95'>
                <p className='text-base font-bold'>YOUR CART</p>
            </div>
            <div className='h-[20rem] overflow-auto'>
                {filtered.map(item => <OrderItem id={item.id} image={item.image} title={item.name} price={item.price} color={item.color} size={item.sizes} />)}
            </div>
            <div className='w-95 mt-5 flex justify-between'>
                <p className='text-base font-bold'>Total</p>
                <p className='text-base font-bold text-neutral-500'>{total}$</p>
            </div>
        </div>
    )
}

export default CheckoutCart;