import { useParams } from "react-router-dom"  //extract that id
function FoodDetails({recipes}){
    const {id}=useParams()
    const food=recipes.find((recipes)=>recipes.id===parseInt(id))
    return(<>


          <div className="p-6 text-center">
            <h1 className="text-4xl font-bold py-5 text-center">Recipe Detail</h1>
      <img src={food.img} alt={food.name} className="w-96 h-64 object-cover rounded-md mx-auto" />
      <h1 className="text-3xl font-bold mt-4">{food.name}</h1>
      <p className="text-gray-600 mt-2">{food.desc}</p>
      <p className="text-green-600 font-bold text-xl mt-2">${food.price}</p>
    </div>



</>)}export default FoodDetails