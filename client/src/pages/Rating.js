import React from 'react'
import {FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";


const Rating = ({value, text}) => {
  return (
    <div>
      <span style={{color:'orange',fontSize:'20px'}}>
        {value >=1 ? <FaStar /> : value >= 0.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>

      <span style={{color:'orange',fontSize:'20px'}}>
        {value >=2 ? <FaStar /> : value >= 1.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>

      <span style={{color:'orange',fontSize:'20px'}}>
        {value >=3 ? <FaStar /> : value >= 2.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>

      <span style={{color:'orange',fontSize:'20px'}}>
        {value >=4 ? <FaStar /> : value >= 3.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>

      <span style={{color:'orange',fontSize:'20px'}}>
        {value >=5 ? <FaStar /> : value >= 4.5 ? <FaStarHalfAlt /> : <FaRegStar />}
      </span>

      <span style={{color:'red',fontSize:'15px', marginLeft:'10px', paddingTop:'15px'}}>{text && text}</span>
    </div>
  )
}

export default Rating
