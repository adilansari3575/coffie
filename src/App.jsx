import React from "react";
import Nav from "./components/Nav";
import { BrowserRouter as Router } from "react-router-dom";
import Approuter from "./Approuter";
import Footer from "./components/Footer";
const App = () => {
  return (
    <Router>
      <Nav />
      <Approuter/>
    
    </Router>
  );
};

export default App;
