interface FoodCardProps {
  food: { id: number; name: string; price: number; description: string };
  addToOrder: (foodId: number) => void;
}

export const FoodCard = ({ food, addToOrder }: FoodCardProps) => {
  return (
    <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md p-4 hover:shadow-lg hover:scale-105 transform transition">
      <h3 className="font-semibold text-lg text-gray-900 dark:text-gray-100">{food.name}</h3>
      <p className="text-sm text-gray-600 dark:text-gray-300">{food.description}</p>
      <p className="text-indigo-600 font-bold dark:text-indigo-400">Ksh {food.price}</p>
      <button
        onClick={() => addToOrder(food.id)}
        className="mt-2 bg-indigo-500 text-white px-4 py-1 rounded hover:bg-indigo-600 transition"
      >
        Add to Order
      </button>
    </div>
  );
};
