import React from 'react'
import SearchInput from '../../common/SearchInput/SearchInput';
import ProductCard from '../../common/ProductCard/ProductCard';
import img from '../../../assets/ProductCard1.png'

const ProductsLayout = (props) => {
    console.log(props);

    return (
        <div style={{width: "70%"}}>
            <p className='text-base'>Home/Products</p>
            <p className='text-2xl font-bold'>PRODUCTS</p>
            <SearchInput />
            <div className='flex justify-around flex-wrap'>
                {props.products.products.map(item => <ProductCard id={item.id} price={item.price} name={item.name} category={item.label} image={item.image} />)}
            </div>
        </div>
    )
}

export default ProductsLayout;