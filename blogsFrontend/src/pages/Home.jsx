import React from 'react'
import Navbar from '../components/Navbar'
import Header from '../components/Header'
import Bloglist from '../components/Bloglist'
import Newsletter from '../components/Newsletter'
import Footer from '../components/Footer'
import { Helmet } from 'react-helmet';


const Home = () => {
  return (
    <>

        {<Helmet>
            <title>My Blog - Home</title>
            <meta name="description" content="Welcome to our blog! Discover the latest articles, tips, and insights on web development, design, and technology." />
            <meta name="viewport" content="width=device-width, initial-scale=1" />
            <meta charSet="utf-8" />

        </Helmet> }
    
        <Navbar/>
        <Header/>
        <Bloglist/> 
        <Newsletter/> 
         <Footer/>
    </>
  )
}

export default Home