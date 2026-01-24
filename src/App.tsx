import React from "react";
import "./App.css";
import Fileinput from "./components/Fileinput";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <div className="flex flex-col h-screen justify-between">
        <Fileinput />
        <Footer />
      </div>
    </>
  );
}

export default App;
