import { useState } from "react";
import { mockData } from "./data";
import { Header } from "./components/Header";
import { FoodCard } from "./components/FoodCard";
import { OrderCard } from "./components/OrderCard";

interface Order {
  id: number;
  name: string;
  price: number;
  quantity: number;
}

function App() {
  const [foods] = useState(mockData.foods);
  const [orders, setOrders] = useState<Order[]>([]);

  const addToOrder = (foodId: number) => {
    const food = foods.find(f => f.id === foodId);
    if (!food) return;

    setOrders(prev => {
      const existing = prev.find(o => o.id === foodId);
      if (existing) {
        return prev.map(o => o.id === foodId ? { ...o, quantity: o.quantity + 1 } : o);
      }
      return [...prev, { ...food, quantity: 1 }];
    });
  };

  const removeFromOrder = (foodId: number) => {
    setOrders(prev => prev.filter(o => o.id !== foodId));
  };

  const totalPrice = orders.reduce((sum, order) => sum + order.price * order.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-800 transition-colors">
      <Header />
      <main className="p-6 max-w-5xl mx-auto">
        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Menu</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {foods.map(food => (
            <FoodCard key={food.id} food={food} addToOrder={addToOrder} />
          ))}
        </div>

        <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-gray-100">Your Orders</h2>
        {orders.length === 0 ? (
          <p className="text-gray-600 dark:text-gray-300">No orders yet.</p>
        ) : (
          <>
            {orders.map(order => (
              <OrderCard key={order.id} order={order} removeFromOrder={removeFromOrder} />
            ))}
            <div className="mt-4 p-4 bg-indigo-100 dark:bg-indigo-800 rounded-lg text-right font-bold text-indigo-700 dark:text-indigo-200">
              Total Price: Ksh {totalPrice}
            </div>
          </>
        )}
      </main>
    </div>
  );
}

export default App;
