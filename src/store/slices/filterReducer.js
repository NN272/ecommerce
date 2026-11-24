import { createSlice, current } from "@reduxjs/toolkit";

export const filterSlice = createSlice({
    name: "filters",
    initialState: {
        filters: [
            {
                title: "Availability",
                items: [
                    {
                        title: "In Stock",
                        status: false
                    }, 
                    {
                        title: "Out of stock",
                        status: false
                    }
                ],
                id: 0
            },
            {
                title: "Category",
                items: [
                    {
                        title: "T-Shirt",
                        status: false
                    }, 
                    { 
                        title: "Hoodie",
                        status: false
                    }, 
                    {
                        title: "Jeans",
                        status: false
                    },
                    {
                        title: "Polo shirt",
                        status: false
                    },
                    {
                        title: "Jackets",
                        status: false
                    }
                ],
                id: 1
            },
            {
                title: "Colors",
                items: [
                    {
                        title: "Blue",
                        status: false
                    }, 
                    {
                        title: "Black",
                        status: false
                    },
                    {
                        title: "White",
                        status: false
                    },
                    {
                        title: "Red",
                        status: false
                    }
                ],
                id: 2
            },
            {
                title: "Collections",
                items: [
                    {
                        title: "2026",
                        status: false
                    },
                    { 
                        title: "2025",
                        status: false
                    },
                    {
                        title: "2024",
                        status: false
                    }
                ],
                id: 3
            },
        ]
    },
    reducers: {
        addFilter: (state, action) => {
            console.log("added");
        },
        handleStatus: (state, action) => {
            const path = state.filters[action.payload.id].items;
            const filter = (el) => el.title == action.payload.title;
            state.filters[action.payload.id].items[path.findIndex(filter)].status = action.payload.status;
        }
    }
});

export const {addFilter, handleStatus} = filterSlice.actions;
export const selectFilters = (state) => state.filters;
export default filterSlice.reducer;