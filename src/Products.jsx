import React from "react"

const Products = ({p}) => {
    console.log(p);
    
    return(
    <>
    {p.category ? <p style={{fontSize : "18px"}}>category : {p.category}</p> : null}
        <img className="p-img"
            src={p.img}
            alt="" />
        <h2 className="mt-3">
            {p.title}</h2>
        <p>${p.price}</p>
        <p>{p.desc}</p>
        
    </>
    )
}
export default Products