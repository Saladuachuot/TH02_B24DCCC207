import React from "react";
import {BrowserRouter as Router, Routes, Route} from "react-router-dom";
import Navbar from "./components/Navbar";
import WeatherApp from "./components/Bai1/Weather";
import NewsApp from "./components/Bai3/NewsApp";
import StudentList from "./components/Bai2/StudentsList";
import StudentDetail from "./components/Bai2/StrudentsDetail";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Navbar />
      <div style={{ padding: "20px", margin: "20px", borderRadius: "10px", border: "1px solid" }}>
        <Routes>
          <Route path="/bai1" element={<WeatherApp />} />
          <Route path="/bai3" element={<NewsApp />} />
          <Route path="/bai2" element={<StudentList />} />
          <Route path="/bai2/:id" element={<StudentDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

