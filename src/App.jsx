import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import Navbar from './Navbar';
import Drink from './Drink';
import Order from './Order';
import './App.css';

function App() {
  const [drinks, setDrinks] = useState([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const totalDrinks = drinks.reduce((sum, drink) => sum + drink.quantity, 0);
    document.title = `Milktea | ${totalDrinks} Drink(s) Ordered`;
  }, [drinks]);

  const addDrinkToOrder = (drink) => {
    setDrinks((currentDrinks) => {
      const existingDrink = currentDrinks.find((item) => item.id === drink.id);

      if (existingDrink) {
        return currentDrinks.map((item) =>
          item.id === drink.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [...currentDrinks, { ...drink, quantity: 1 }];
    });
  };

  const clearDrinks = () => {
    setDrinks([]);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar isLoggedIn={isLoggedIn} setIsLoggedIn={setIsLoggedIn} />

        <main className="main-content">
          <Routes>
            <Route
              path="/order"
              element={
                isLoggedIn ? (
                  <Order order={drinks} clearOrder={clearDrinks} />
                ) : (
                  <Navigate to="/" replace />
                )
              }
            />
            <Route
              path="/"
              element={<Drink addDrinkToOrder={addDrinkToOrder} />}
            />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;