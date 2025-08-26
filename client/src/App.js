import Home from "./components/Home";

import {BrowserRouter, Routes, Route} from "react-router-dom";

import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
// import Product from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import PageNotFound from "./pages/PageNotFound"

import Header from "./components/Header";


function App() {

  
  return (
    <BrowserRouter>
      <header className="App-header">
        <Header /> 
      </header>

      <Routes>
        <Route path="/" element={<Home />} />
        
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="*" element={<PageNotFound/>} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
