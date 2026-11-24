import { createSlice } from "@reduxjs/toolkit";
import img1 from '../../assets/ProductCard3.png'
import img2 from '../../assets/BHWS.png'
import img3 from '../../assets/FSZ.png'
import img4 from '../../assets/LandingPhoto1.png'
import img5 from '../../assets/LandingPhoto2.png'
import img6 from '../../assets/NewItem4.png'
import img7 from '../../assets/NewItem3.png'
import img8 from '../../assets/ProductCard1.png'
import img9 from '../../assets/NewItem2.png'
import img10 from '../../assets/NewItem1.png'

const IN_STOCK = "In Stock";
const OUT_OF_STOCK = "Out of stock";

export const productSlice = createSlice({
    name: "products",
    initialState: {
        products: [
            {
                id: 1,
                name: "Embroidered Seersucker Shirt",
                label: "T-Shirt",
                price: 99,
                color: "Grey",
                section: "Home / New This Week",
                sizes: "M",
                isInCart: false,
                image: img7,
                collection: "2026",
                availability: IN_STOCK
            },
            {
                id: 2,
                name: "Basic Slim Fit T-Shirt",
                label: "T-Shirt",
                price: 99,
                color: "White",
                section: "Home / New This Week",
                sizes: "L",
                isInCart: false,
                image: img6,
                collection: "2025",
                availability: IN_STOCK
            },
            {
                id: 3,
                name: "Blurred Print T-Shirt",
                label: "T-Shirt",
                price: 99,
                color: "White",
                section: "Home / New This Week",
                sizes: "S",
                isInCart: false,
                image: img9,
                collection: "2026",
                availability: IN_STOCK
            },
            {
                id: 4,
                name: "Full Sleeve Zipper",
                label: "T-Shirt",
                price: null,
                color: "Black",
                section: "Home / New This Week",
                sizes: "M",
                isInCart: false,
                image: img3,
                collection: "2025",
                availability: IN_STOCK
            },
            {
                id: 5,
                name: "Basic Heavy Weight T-shirt",
                label: "T-Shirt",
                price: 199,
                color: "White",
                section: "Home / XIV Collections 23-24",
                sizes: "S",
                isInCart: false,
                image: img10,
                collection: "2024",
                availability: IN_STOCK
            },
            {
                id: 6,
                name: "Soft Wash straight Fit Jeans",
                label: "Jeans",
                price: 199,
                color: "White",
                section: "Home / XIV Collections 23-24",
                sizes: "XL",
                isInCart: false,
                image: img5,
                collection: "2025",
                availability: OUT_OF_STOCK
            },
            {
                id: 7,
                name: "Basic Heavy Weight T-shirt",
                label: "T-Shirt",
                price: 199,
                section: "Home / XIV Collections 23-24",
                sizes: "L",
                isInCart: false,
                image: img8,
                collection: "2026",
                color: "Green",
                availability: IN_STOCK
            },
            {
                id: 8,
                name: "Basic Slim Fit T-Shirt",
                label: "T-Shirt",
                price: 199,
                color: "White",
                section: "Products listing",
                sizes: "S",
                isInCart: false,
                image: img1,
                collection: "2025",
                availability: OUT_OF_STOCK
            },
            {
                id: 9,
                name: "Basic Heavy Weight T-shirt",
                label: "T-Shirt",
                price: 199,
                color: "Black",
                section: "Products listing",
                sizes: "S",
                isInCart: false,
                image: img2,
                collection: "2026",
                availability: IN_STOCK
            },
            {
                id: 10,
                name: "Full Sleeve Zipper",
                label: "T-Shirt",
                price: 199,
                color: "Black",
                section: "Products listing",
                sizes: "M",
                isInCart: false,
                image: img3,
                collection: "2025",
                availability: IN_STOCK
            },
            {
                id: 11,
                name: "Abstract Print T-Shirt",
                label: "T-Shirt",
                price: 99,
                color: "Black",
                description: "Relaxed-fit shirt. Camp collar and short sleeves. Button-up front.",
                sizes: "M",
                section: "Product detail page",
                isInCart: false,
                image: img4,
                collection: "2024",
                availability: OUT_OF_STOCK
            },
        ]
    },
    reducers: {
        addProduct: (state, action) => {
            console.log("Product");
        },
        cartHandle: (state, action) => {
            console.log(state);
            if(state.products[action.payload-1].isInCart == false) {
                state.products[action.payload-1].isInCart = true;
            } else {
                state.products[action.payload-1].isInCart = false;
            }
        }
    }
});

export const {addProduct, cartHandle} = productSlice.actions;
export const selectProducts = (state) => state.products;
export default productSlice.reducer;