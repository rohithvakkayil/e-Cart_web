import React, { useEffect } from 'react'
import { Button, Card,  Col, Row, Spinner } from 'react-bootstrap'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProductData } from"../Redux/slice/productSlice"
import { addToWishlist } from '../Redux/slice/whishListSlice'
import { addToCart } from '../Redux/slice/cartSlice'

function Home() {

  const dispatch = useDispatch()
  const {loading,products,error}=useSelector((state)=>state.productReducer)
  const {wishlist}=useSelector((state)=>state.wishListReducer)
  const cart=useSelector((state)=>state.cartReducer)


  useEffect(()=>{
    dispatch(fetchProductData())
  },[])

  const handleWishlist=(product)=>{
    const existingProduct= wishlist.find(item=>item?.id==product?.id)
    if(existingProduct){
      alert("Product is already exist!")
    }else{
      dispatch(addToWishlist(product))
    }
  }

  const handleCart=(product)=>{
    const existingProduct= cart?.find(item=>item.id==product.id)
    if(existingProduct){
      dispatch(addToCart(product))
      alert("items added")
    }else{
      dispatch(addToCart(product))
      alert("item added successfully")
    }
  }



  return (
    <div style={{marginTop:"70px"}} className='d-flex justify-content-center'>
    {
      loading?<div className='mt-5 text-center fw-bolder'>
        <Spinner animation="border" variant="primary" />Loading....

      </div>:
      <Row className='mt-5 container'>
        {
          products?.length>0?products.map((product,index)=>(

            <Col classname='mt-5 ' sm={12} md={6} lg={4} xl={3}>
           <Card style={{width:'18rem',marginTop:'2rem'}} key={index} >
           <Link to={`/view/${product?.id}`} >
<Card.Img variant='top' style={{width:"100%"}} src={product?.thumbnail}></Card.Img>


            </Link>
            <Card.Body>
              <Card.Title className='text-warning fw-bolder'>{product?.title.slice(0,15)} </Card.Title>
              

            <Card.Text>
            {product?.description.slice(0,20)}
            </Card.Text>

            <div className='d-flex justify-content-between'>

            <Button className='d-flex btn-light' onClick={()=>handleWishlist(product)}><i class="fa-solid fa-heart text-danger"></i> </Button>
            <Button className='d-flex btn-light' onClick={()=>handleCart(product)}><i class="fa-solid fa-cart-shopping text-warning"></i> </Button>

            </div>



            </Card.Body>
      </Card>     
      </Col>
          )): <div className='text-danger text-center mt-5'>Item Not Found!!</div>
      }
      
    </Row>
}  
  </div>
)
}

export default Home