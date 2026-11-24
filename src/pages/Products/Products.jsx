import React from 'react'
import Header from '../../components/layout/Header/Header';
import Filters from '../../components/layout/Filters/Filters';
import ProductsLayout from '../../components/layout/ProductsLayout/ProductsLayout';
import { useSelector } from 'react-redux';
import { selectProducts } from '../../store/slices/productReducer';
import {selectFilters} from '../../store/slices/filterReducer';

const Products = () => {
    const products = useSelector(selectProducts);
    const filters = useSelector(selectFilters);

    return (
        <div className="flex justify-center items-center flex-col w-full">
            <Header />
            <div style={{width: "95%"}} className='flex '>
                <Filters filters={filters} />
                <ProductsLayout products={products} />
            </div>
        </div>
    )
}

export default Products;