import React from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import Rating from './Rating';

import "..//styles/card.css";
import { Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';


const Product = ({data}) => {

  //console.log(data)
  return (
    <Container>
      <Card className='card m-1' key={data.id} >

        <Link to={`/products/${data.id}`}> <Card.Img variant="top" src={data.thumbnail} className='img' alt={data.id} /> </Link>

        <Card.Body className='body' >

          <div 
            className=''>
            <Link to={`/products/${data.id}`} style={{textDecoration:'none', listStyle:'none'}}>
              <Card.Title className='text-danger' style={{fontSize:'20px', width:'auto'}}>{data.title}</Card.Title>
            </Link>
          </div>

          <div style={{alignItems:'justify'}}>
            <Card.Text style={{width:'auto'}} className='text-success'>{data.description.slice(0,100)}</Card.Text>
          </div>

          <div 
            className='mt-3 pt-2'
            style={{display:'flex', justifyContent:'space-between'}}>
            
            <Card.Text>Price: {data.price} $</Card.Text>
            
          </div>

          <div className='pb-2'>
            <Rating value={data.rating}  text={`${data.stock} reviews`}/>
          </div>

          <div className='text-center'>
            <Button variant="primary">AddtoCart</Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
   
  )
}

export default Product;
