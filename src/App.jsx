import React from "react";
import "./App.css";
import ProductList from "./Components/ProductList";

function App() {

  return (
    <div className="App">
      <header className="app-header">
        <h1> Product Management App</h1>
        <p>View, manage, and compute totals for your productd.</p>
      </header>
        
      <main>
        <ProductList />
      </main>
    </div>
  )
}

export default App
