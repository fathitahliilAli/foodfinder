// import { GrFavorite } from "react-icons/gr";
import { FaHeart } from "react-icons/fa";
import { Link } from "react-router-dom";

function Categories({ recipes, addFavorite, Favorites , toggleFavorite }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
      {recipes.map((recipe) => {
        const isFavorite = Favorites.some((fav) => fav.id === recipe.id);

        return (
          <div key={recipe.id} className="my-10 mx-5 shadow-md hover:shadow-xl transition-shadow duration-300">
            <div className="relative">
              <img
                src={recipe.img}
                alt={recipe.name}
                className="w-full h-78 object-cover object-center  rounded-lg 
             transition-transform duration-600 ease-in-out 
             hover:scale-105 hover:shadow-lg shadow-md hover:shadow-xl transition-shadow duration-600"
              />
              <div
               onClick={() => toggleFavorite(recipe)}
                className={`absolute top-5 right-3 text-2xl h-8 w-8 bg-white rounded-full shadow-md p-1 hover:scale-110 transition  text-center px-1 py-1 cursor-pointer ${
                  isFavorite ? "text-red-500" : "text-gray-500"
                }`}
              >
                {/* <GrFavorite /> */}
                 <FaHeart />
              </div>
            </div>

            <div className="flex justify-between px-2 align-center py-2">
              <h1 className="text-2xl font-bold">{recipe.name}</h1>
              <h1 className="text-lg font-bold">${recipe.price}</h1>
            </div>

            <div className="pl-2 h-10 w-full bg-[#437057] text-center py-1 text-white text-2xl font-bold">
              <Link to={`/food/${recipe.id}`}>View</Link>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Categories;
