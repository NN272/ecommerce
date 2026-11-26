import React from 'react'
import SearchInput from '../../common/SearchInput/SearchInput';
import ProductCard from '../../common/ProductCard/ProductCard';
import img from '../../../assets/ProductCard1.png'
import { useSelector } from 'react-redux';
import { selectFilters } from '../../../store/slices/filterReducer';

const ProductsLayout = (props) => {
    const filters = useSelector(selectFilters).trueFilters;

    const filtered = props.products.products.filter(obj => {
        const values = Object.values(obj);
        return filters.every(filter => values.includes(filter));
    });

    return (
        <div style={{width: "70%"}}>
            <p className='text-base'>Home/Products</p>
            <p className='text-2xl font-bold'>PRODUCTS</p>
            <SearchInput />
            <div className='flex justify-around flex-wrap'>
                {filtered.map(item => <ProductCard path={"/item/" + item.id} id={item.id} price={item.price} name={item.name} category={item.label} image={item.image} />)}
            </div>
        </div>
    )
}

export default ProductsLayout;