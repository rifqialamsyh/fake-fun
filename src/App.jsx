import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/HomePage";
import Faker from "./pages/FakerPage";
import ToSPage from "./pages/ToSPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/faker" element={<Faker />} />
        <Route path="/termsofservice" element={<ToSPage />} />
      </Routes>
    </Router>
  );
}

export default App;
