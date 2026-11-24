import { createSlice } from "@reduxjs/toolkit";

export const filterSlice = createSlice({
    name: "filters",
    initialState: {
        filters: [
            {
                title: "Availability",
                items: ["In Stock", "Out of stock"],
                id: 0
            },
            {
                title: "Category",
                items: ["T-Shirt", "Hoodie", "Jeans", "Polo shirt", "Jackets"],
                id: 1
            },
            {
                title: "Colors",
                items: ["Blue", "Black", "White", "Red", "Green"],
                id: 2
            },
            {
                title: "Collections",
                items: ["2026", "2025", "2024"],
                id: 3
            },
        ]
    },
    reducers: {
        addFilter: (state, action) => {
            console.log("added");
        }
    }
});

export const {addFilter} = filterSlice.actions;
export default filterSlice.reducer;