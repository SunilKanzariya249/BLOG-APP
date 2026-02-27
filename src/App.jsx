// import React from "react";
// import Button from "./button";
import Navbar from "./navbar";
import Home from "./Home";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Create from "./create";
import BlogDetails from "./blogdetails";
import NotFound from "./notfond";
import { useEffect, useRef, useState } from "react";
function App() {
       
  

  return (
    <>
    
    
      <Router>
        <div className="App">
          <Navbar />
          <div className="Content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/Create" element={<Create />} />
              <Route path="/blogs/:id" element={<BlogDetails />} />
              <Route path="*" element={<NotFound />} />

            </Routes>
          </div>
        </div>
      </Router>

    </>
  );
}

export default App;
