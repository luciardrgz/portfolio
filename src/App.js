import React from "react";
// components
import Banner from "./Components/Banner";
import Nav from "./Components/Nav";
import Future from "./Components/Future";
import Present from "./Components/Present";
import Work from "./Components/Work";
import Contact from "./Components/Contact";

const App = () => {
  return (
    <div className="bg-site bg-no-repeat bg-cover overflow-hidden">
      <Banner />
      <Nav />
      <Present />
      <Future />
      <Work />
      <Contact />
    </div>
  );
};

export default App;
