import { useState } from 'react';
import './Order.css';

function Order({ order, clearOrder }) {
  const [orderingSuccess, setOrderingSuccess] = useState(false);

  const total = order.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const totalItems = order.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    if (order.length === 0) return;

    setOrderingSuccess(true);
    clearOrder();
    setTimeout(() => setOrderingSuccess(false), 2600);
  };

  return (
    <div className="order-container">
      <div className="order-header">
        <div>
          <p className="eyebrow">Your selection</p>
          <h2>My Order Drinks</h2>
        </div>
        <span className="order-count">{totalItems} item(s)</span>
      </div>

      {order.length === 0 && !orderingSuccess && (
        <p className="empty-msg">You haven't ordered any drinks yet.</p>
      )}

      {order.length > 0 && !orderingSuccess && (
        <>
          <ul className="order-list">
            {order.map((item) => (
              <li key={item.id} className="order-item">
                <div className="order-item-main">
                  <span className="drink-name">{item.title}</span>
                  <span className="drink-qty">x{item.quantity}</span>
                </div>
                <span className="drink-price">₱{item.price * item.quantity}.00</span>
              </li>
            ))}
          </ul>

          <div className="order-summary">
            <div>
              <p className="summary-label">Total</p>
              <h3>₱{total}.00</h3>
            </div>
            <button className="checkout-btn" onClick={handleCheckout}>
              Confirm Ordering
            </button>
          </div>
        </>
      )}

      {orderingSuccess && (
        <div className="success-msg">🧋 Drinks Ordered Successfully! Enjoy!</div>
      )}
    </div>
  );
}

export default Order;