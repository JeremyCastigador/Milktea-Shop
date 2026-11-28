import './Drink.css';
import DrinkCard from './DrinkCard';
import wintermelonImg from './assets/wintermelon.png';
import strawberryImg from './assets/strawberry.png';
import matchaImg from './assets/matcha.png';

function Drink({ addDrinkToOrder }) {
  const drinks = [
    { id: 1, title: 'Wintermelon', size: '22oz', price: 120, poster: wintermelonImg },
    { id: 2, title: 'Strawberry', size: '22oz', price: 140, poster: strawberryImg },
    { id: 3, title: 'Matcha', size: '22oz', price: 160, poster: matchaImg },
  ];

  return (
    <div className="drinks-container">
      <div className="menu-header">
        <div>
          <p className="eyebrow">Freshly brewed</p>
          <h2>Available Drinks</h2>
        </div>
        <p className="menu-subtitle">
          Please <strong>Login</strong> to confirm your order.
        </p>
      </div>

      <div className="drink-grid">
        {drinks.map((item) => (
          <DrinkCard
            key={item.id}
            drink={item}
            onAddToOrder={addDrinkToOrder}
          />
        ))}
      </div>
    </div>
  );
}

export default Drink;