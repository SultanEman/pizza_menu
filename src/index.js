import React from "react";
import ReactDOM from "react-dom/client";

import "./index.css";

const pizzaData = [
  {
    name: "Focaccia",
    ingredients: "Bread with italian olive oil and rosemary",
    price: 6,
    photoName: "pizzas/focaccia.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Margherita",
    ingredients: "Tomato and mozarella",
    price: 10,
    photoName: "pizzas/margherita.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Spinaci",
    ingredients: "Tomato, mozarella, spinach, and ricotta cheese",
    price: 12,
    photoName: "pizzas/spinaci.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Funghi",
    ingredients: "Tomato, mozarella, mushrooms, and onion",
    price: 12,
    photoName: "pizzas/funghi.jpg",
    soldOut: false,
  },
  {
    name: "Pizza Salamino",
    ingredients: "Tomato, mozarella, and pepperoni",
    price: 15,
    photoName: "pizzas/salamino.jpg",
    soldOut: true,
  },
  {
    name: "Pizza Prosciutto",
    ingredients: "Tomato, mozarella, ham, aragula, and burrata cheese",
    price: 18,
    photoName: "pizzas/prosciutto.jpg",
    soldOut: false,
  },
];

function App() {
  return (
    <>
      <div className="container">
        <Header />
        <Menu />
        <Footer />
      </div>
    </>
  );
}

function Header() {
  return (
    <>
      <header className="header">
        <h1>Fast React Pizza Co.</h1>
      </header>
    </>
  );
}

function Menu() {
  const pizzas = pizzaData;
  const numPizzas = pizzaData.length;

  return (
    <>
      {numPizzas > 0 ? (
        <div className="menu">
          <h2>Our Menu</h2>
          <p>
            Authentic Italian cuisine. 6 creative dishes to choose from. All
            from our stone oven, all organic, all delicious.
          </p>

          <ul className="pizzas">
            {pizzas.map((p) => {
              return <Pizza pizzaData={p} />;
            })}
          </ul>
        </div>
      ) : (
        "We are still working on menu"
      )}
    </>
  );
}

function Pizza({ pizzaData }) {
  return (
    <>
      <li className={`pizza ${pizzaData.soldOut ? "sold-out" : ""}`}>
        <img src={pizzaData.photoName} alt="Name" />
        <div>
          <h3>{pizzaData.name}</h3>
          <p>{pizzaData.ingredients}</p>
          <span>{pizzaData.soldOut ? "Sold out" : pizzaData.price}</span>
        </div>
      </li>
    </>
  );
}

function Footer() {
  const hour = new Date().getHours();
  const openHour = 12;
  const closeHour = 22;
  const isOpen = hour >= openHour && hour <= closeHour;

  console.log(hour, isOpen);

  return (
    <>
      <footer className="footer">
        <Order openHour={openHour} closeHour={closeHour} isOpen={isOpen} />
      </footer>
    </>
  );
}

function Order({ openHour, closeHour, isOpen }) {
  return (
    <>
      <div className="order">
        <p>
          {isOpen
            ? `We are open from ${openHour}:00 to ${closeHour}:00. Come visit us or order online.`
            : `We are happy to welcome you from ${openHour}:00 to ${closeHour}:00`}
        </p>
        <button className="btn">Order</button>
      </div>
    </>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
