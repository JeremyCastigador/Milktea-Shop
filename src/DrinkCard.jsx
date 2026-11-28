import './DrinkCard.css';

function DrinkCard({ drink, onAddToOrder }) {
  return (
    <article className="drink-card">
      <div className="drink-poster">
        <img src={drink.poster} alt={drink.title} className="drink-image" />
      </div>
      <div className="drink-info">
        <h3>{drink.title}</h3>
        <p className="flavor">{drink.size}</p>
        <p className="price">₱{drink.price}.00</p>
      </div>
      <button type="button" onClick={() => onAddToOrder(drink)}>
        Add to Order
      </button>
    </article>
  );
}

export default DrinkCard;

