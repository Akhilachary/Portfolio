import React from 'react'
import "./Certificate.css"
import certificates from "../../assets/certificates"

const Certificate = () => {
  return (
    <div className='certificates'>
        <div className="certificate-title">
            <h1>My Certificates</h1>
        </div>
        <div className="images">
            {
                certificates.map((data,ind)=>
                    <img src={data.w_img} alt={data.w_name} key={ind} />
                )
            }
        </div>
    </div>
  )
}

export default Certificate
