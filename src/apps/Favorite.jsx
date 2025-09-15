
function Favorite({Favorites ,  deleteFavorite}){
    if (Favorites.length === 0) return <p className="p-6 text-center">No favorites yet!</p>
    return(<>

     <div className="grid grid-cols-4 gap-6 p-6">
      {Favorites.map((recipes) => (
        <div key={recipes.id} className="border rounded-lg shadow-md p-4">
          <img
            src={recipes.img}
            alt={recipes.name}
            className="w-full h-52 object-cover object-center rounded-md"
          />
          
             <h2 className="text-xl font-semibold mt-2">{recipes.name}</h2>
            <p className="text-gray-600">{recipes.desc}</p>
           <div className="flex justify-between align-center">
             <p className="pt-1 text-green-600 font-bold">${recipes.price}</p>
            
             <button
            onClick={() => deleteFavorite(recipes.id)}
            className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 transition self-start font-bold cursor-pointer"
          >
            Remove
          </button>
           </div>
          
         
         
        </div>
      ))}
    </div>
     




</>)} export default Favorite