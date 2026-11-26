import { useState } from "react";
import Sizes from "../../components/common/Sizes/Sizes";
import Images from "../../components/layout/Images/Images";
import Details from "../../components/layout/Details/Details";
import Header from "../../components/layout/Header/Header";
import Button from "../../components/common/Button/Button";
import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { selectProducts } from "../../store/slices/productReducer";

export default function Item() {

    const {id} = useParams();
    const items = useSelector(selectProducts);
    const filtered = items.products.filter(item => item.id == id);
    console.log(filtered);

    return (
        <div className="flex justify-center items-center flex-col w-full">
            <Header />
            <div className="flex w-full mt-5 max-w-5xl flex-col gap-6 lg:flex-row lg:items-start" >
                <Images image={filtered[0].image} />
                <div className="relative w-full border border-gray-200 bg-white/60 p-8 pt-10 lg:w-80">
                    <Details title={filtered[0].name} description={filtered[0].section} price={filtered[0].price} />
                    <div className="mt-8">
                        <Sizes />
                        <p className="mt-3 text-[10px] uppercase tracking-wide text-gray-500">
                        <button className="hover:text-neutral-900">Find your size</button>
                        {" | "}
                        <button className="hover:text-neutral-900">Measurement guide</button>
                        </p>
                    </div>
                    <Button text="Add" path={'item/'+id} />
                </div>
            </div>
        </div>
  );
}