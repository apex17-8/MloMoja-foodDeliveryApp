import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

export const Header = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header className="flex justify-between items-center p-4 bg-indigo-500 text-white">
      <h1 className="text-lg font-bold">MloMoja - Hotel Food Delivery</h1>
      <button
        onClick={toggleTheme}
        className="bg-white text-indigo-500 px-4 py-1 rounded hover:bg-gray-200 transition"
      >
        Switch to {theme === "light" ? "Dark" : "Light"} Mode
      </button>
    </header>
  );
};
