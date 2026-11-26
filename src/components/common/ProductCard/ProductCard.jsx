import React from 'react'
import '../../../styles/ProductCard.css'
import { useDispatch } from 'react-redux'
import {cartHandle} from '../../../store/slices/productReducer'
import { Link } from 'react-router-dom'

const ProductCard = (props) => {
    const dispatch = useDispatch();

    const handleCartEvent = () => {
        const id = props.id;
        dispatch(cartHandle(id));
    }

    return (
        <article className="product-card">
            <div className="product-card__media">
                <Link to={props.path}>
                    <img
                        className="product-card__image"
                        src={props.image}
                        alt={props.name}
                    />
                </Link>
                <button
                type="button"
                className="product-card__add"
                aria-label="Add Item"
                onClick={handleCartEvent}
                >
                +
                </button>
            </div>
        
            <p className="product-card__category">{props.category}</p>
        
            <div className="product-card__info">
                <h3 className="product-card__name">{props.name}</h3>
                <span className="product-card__price">{props.price}</span>
            </div>
        </article>
    )
}

export default ProductCard;