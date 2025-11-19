import React, { useState } from "react";

// Fake data: restaurants and their menus.
//In a real DEliveroo App, this would come from a server (API).
const RESTAURANTS = [
  {
    id: 1,
    name: "Pasta Palace",
    cuisine: "Italian",
    deliveryTime: "25-35 min",
    rating: 4.7,
    menu: [
      { id: 101, name: "Spaghetti Bolognese", price: 10.5 },
      { id: 102, name: "Margherita Pizza", price: 9.0 },
      { id: 103, name: "Garlic Bread", price: 4.5 },
    ],
  },
  {
    id: 2,
    name: "Sushi Street",
    cuisine: "Japanese",
    deliveryTime: "30-40 min",
    rating: 4.8,
    menu: [
      { id: 201, name: "Salmon Nigiri (6 pcs)", price: 12.0 },
      { id: 202, name: "California Roll", price: 8.5 },
      { id: 203, name: "Miso Soup", price: 3.0 },
    ],
  },
  {
    id: 3,
    name: "Curry Corner",
    cuisine: "Indian",
    deliveryTime: "35-45 min",
    rating: 4.5,
    menu: [
      { id: 301, name: "Chicken Tikka Masala", price: 11.0 },
      { id: 302, name: "Veggie Curry", price: 9.5 },
      { id: 303, name: "Naan Bread", price: 2.5 },
    ],
  },
];

// Main APP component //
function App() {
  const [basketItems, setBasketItems] = useState([]);

  function handleAddToBasket(restaurant, item) {
    setBasketItems((currentItems) => {
      const existing = currentItems.find(
        (basketItem) => basketItem.item.id === item.id
      );

      if (existing) {
        return currentItems.map((basketItem) =>
          basketItem.item.id === item.id
            ? { ...basketItem, quantity: basketItem.quantity + 1 }
            : basketItem
        );
      }

      return [...currentItems, { restaurantId, item, quantity: 1 }];
    });
  }

  function handleRemoveFromBasket(itemId) {
    setBasketItems((currentItems) => {
      const updated = currentItems
        .map((basketItem) =>
          basketItem.item.id === item.id
            ? { ...basketItem, quantity: basketItem.quantity - 1 }
            : basketItem
        )
        .filter((basketItem) => basketItem.quantity > 0);

      return updated;
    });
  }

  const totalPrice = basketItems.reduce(
    (sum, basketItem) => sum + basketItem.item.price * basketItem.quantity,
    0
  );

  return (
    <div style={styles.app}>
      <Header />
      <div style={styles.mainContent}>
        <RestaurantList
          restaurants={RESTAURANTS}
          onAddToBasket={handleAddToBasket}
        />
        <Basket
          items={basketItems}
          onRemoveFromBasket={handleRemoveFromBasket}
          totalPrice={totalPrice}
        />
      </div>
    </div>
  );
}

// HEADER //
function Header() {
  return (
    <header style={styles.header}>
      <h1 style={{ margin: 0 }}>Mini Deliveroo</h1>
      <p style={{ margin: 0, fontSize: "14px" }}>
        Choose your food, add to basket, pretend it&apos;s coming to your door
        🚴‍♂️
      </p>
    </header>
  );
}

// RESTAURANT LIST //
function RestaurantList({ restaurants, onAddToBasket }) {
  return (
    <div style={styles.restaurantList}>
      <h2>Restaurants</h2>
      {restaurants.map((restaurant) => (
        <RestaurantCard
          key={restaurant.id}
          restaurant={restaurant}
          onAddToBasket={onAddToBasket}
        />
      ))}
    </div>
  );
}

// SINGLE RESTAURANT CARD //
function RestaurantCard({ restaurant, onAddToBasket }) {
  return (
    <div style={styles.restaurantCard}>
      <div style={styles.restaurantHeader}>
        <h3 style={{ margin: 0 }}>{restaurant.name}</h3>
        <span>{restaurant.cuisine}</span>
      </div>
      <div style={styles.restaurantMeta}>
        <span>⭐ {restaurant.rating}</span>
        <span>{restaurant.deliveryTime}</span>
      </div>
      <p style={{ marginTop: "8px", marginBottom: "4px" }}>Menu</p>
      {restaurant.menu.map((item) => (
        <div key={item.id} style={styles.menuItem}>
          <div>
            <div>{item.name}</div>
            <div>£{item.price.toFixed(2)}</div>
          </div>
          <button
            style={styles.button}
            onClick={() => onAddToBasket(restaurant.id, item)}
          >
            Add
          </button>
        </div>
      ))}
    </div>
  );
}

// BASKET //
function Basket({ items, onRemoveFromBasket, totalPrice }) {
  return (
    <aside style={styles.basket}>
      <h2>Your Basket</h2>
      {items.length === 0 ? (
        <p>Your basket is empty. Add some yumm food!</p>
      ) : (
        <>
          {items.map((basketItem) => (
            <div key={basketItem.item.id} style={styles.basketItem}>
              <div>
                <div>{basketItem.item.name}</div>
                <div style={{ fontSize: "12px" }}>
                  Qty: {basketItem.quantity} x £
                  {basketItem.item.price.toFixed(2)}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div>
                  £{(basketItem.item.price * basketItem.quantity).toFixed(2)}
                </div>
                <button
                  style={styles.smallButton}
                  onClick={() => onRemoveFromBasket(basketItem.item.id)}
                >
                  -
                </button>
              </div>
            </div>
          ))}
          <hr />
          <div style={styles.basketTotal}>
            <strong>Total:</strong>
            <strong>£{totalPrice.toFixed(2)}</strong>
          </div>
        </>
      )}
    </aside>
  );
}

// SIMPLE INLINE STYLES //
const styles = {
  app: {
    fontFamily: "system-ui, sans-serif",
    padding: "16px",
    backgroundColor: "#f5f5f5",
    minHeight: "100vh",
  },
  header: {
    marginBottom: "16px",
    padding: "12px 16px",
    backgroundColor: "white",
    borderRadius: "12px",
    boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
  },
  mainContent: {
    display: "flex",
    gap: "16px",
    alignItems: "flex-start",
  },
  restaurantList: {
    flex: 2,
  },
  restaurantCard: {
    backgroundColor: "white",
    padding: "12px 16px",
    borderRadius: "12px",
    marginBottom: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
  },
  restaurantHeader: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "baseline",
    marginBottom: "4px",
  },
  restaurantMeta: {
    display: "flex",
    gap: "8px",
    fontSize: "12px",
    color: "#555",
    marginBottom: "8px",
  },
  menuItem: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "8px",
    padding: "6px 0",
    borderBottom: "1px solid #eee",
  },
  button: {
    padding: "4px 10px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
  },
  basket: {
    flex: 1,
    backgroundColor: "white",
    padding: "12px 16px",
    borderRadius: "12px",
    boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
    minWidth: "260px",
  },
  basketItem: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "8px",
  },
  smallButton: {
    padding: "2px 8px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    fontSize: "14px",
    marginTop: "4px",
  },
  basketTotal: {
    display: "flex",
    justifyContent: "space-between",
  },
};

export default App;
