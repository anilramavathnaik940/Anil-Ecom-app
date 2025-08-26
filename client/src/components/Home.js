import React, {useState, useEffect} from 'react'

import Product from '../pages/Product';

import {Container,Row, Col} from "react-bootstrap";
import axios from 'axios';

const Home = () => {

  const[data, setData] = useState([]);

  const getData = async()=> {
    const res = await axios.get('https://dummyjson.com/products');
    const data = await res.data;
    setData(data.products);
  }

  useEffect(() => {
    getData();
  }, []);



  return (
  <Container>
        <Row>
          {
            data.map((item) => {
              return(
                <Col xs={12} sm={12} lg={4} md={6} xl={3}>
                  <Product data={item} />
                </Col>
              )
            })
          }
        </Row>
      </Container>
  )
}

export default Home
