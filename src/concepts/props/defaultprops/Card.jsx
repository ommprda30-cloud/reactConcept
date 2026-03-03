import React from "react";

const Card = ({user:{username="User",age=18}}) =>{
    console.log(username);
    console.log(Boolean([]));
    

    return(
        <div>
            <h1>{username}</h1>
            <h2>{age}</h2>
            <hr />
        </div>
    )
    
}

export default Card