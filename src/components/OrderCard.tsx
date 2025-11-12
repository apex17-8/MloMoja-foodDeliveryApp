interface OrderCardProps {
  order: { id: number; name: string; price: number; quantity: number };
  removeFromOrder: (id: number) => void;
}

export const OrderCard = ({ order, removeFromOrder }: OrderCardProps) => {
  return (
    <div className="bg-gray-50 dark:bg-gray-700 rounded-lg shadow p-3 mb-2 flex justify-between items-center hover:scale-105 transform transition">
      <div>
        <h4 className="font-semibold text-gray-900 dark:text-gray-100">{order.name}</h4>
        <p className="text-sm text-gray-700 dark:text-gray-300">Quantity: {order.quantity}</p>
        <p className="text-sm font-bold text-indigo-600 dark:text-indigo-400">
          Total: Ksh {order.price * order.quantity}
        </p>
      </div>
      <button
        onClick={() => removeFromOrder(order.id)}
        className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
      >
        Remove
      </button>
    </div>
  );
};

