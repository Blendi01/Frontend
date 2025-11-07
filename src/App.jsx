import React from "react";
import Home from "./components/Home";
import Content from "./components/Content";
import Features from "./components/Features";
import Form from "./components/Form";
import Testimonial from "./components/Testimonial";
import Calltoaction from "./components/Calltoaction";
import Showcase from "./components/Showcase";
import Team from "./components/Team";
import Contact from "./components/Contact";
import Pricingtable from "./components/Pricingtable";
import Footer from "./components/Footer";
import "./App.css";

export default function App() {
  return (
    <div className="main-page">
      <Home />
      <Content />
      <Features />
      <Form />
      <Testimonial />
      <Calltoaction />
      <Showcase />
      <Team />
      <Contact />
      <Pricingtable />
      <Footer />
    </div>
  );
}
