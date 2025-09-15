import Header from "./componanats/Header"
import Categories from "./apps/Categories"
import { BrowserRouter, Route,  Routes } from "react-router-dom"
import FoodDetails from "./apps/Fooddetail"
import Favorite from "./apps/Favorite"
import { useState } from "react"

function App(){
  const recipes=[
    {
      id:1,
      img:"https://i.pinimg.com/1200x/aa/f3/aa/aaf3aa4e15769c860aff8b2a22edfc78.jpg",
      name:"Big Burger",
      desc:"made with checkin",
      price:12,
    },
    {
      id:2,
      img:"https://i.pinimg.com/736x/95/9d/07/959d075f1d43263e53f1bbff0dee4baf.jpg",
      name:"pizza",
      desc:"vegeterian pizza",
      price:10,
    },
    {
      id:3,
      img:"https://i.pinimg.com/736x/5b/d5/05/5bd505f837ab3aa00ac51eea9ce3c5a4.jpg",
      name:"hot chekin",
      desc:"make with souce",
      price:15,
    },
    {
      id:4,
      img:"https://i.pinimg.com/1200x/6d/31/89/6d3189d24742473a6b3187fc48dffdd6.jpg",
      name:"lassanya",
      desc:"delicous lassangya",
      price:23,
    },
    {
      id:5,
      img:"https://i.pinimg.com/736x/a1/35/b0/a135b0d1f2b4a117f32685d9ff867bb3.jpg",
      name:"shawarma",
      desc:"made with beaf",
      price:8,
    },
    {
      id:6,
      img:"https://i.pinimg.com/736x/e6/c5/39/e6c539fc554cc7767b0f98a4abbc7ed4.jpg",
      name:"gabab",
      desc:"made with chekin",
      price:9,
    },
    {
      id:7,
      img:"https://i.pinimg.com/736x/4b/dc/85/4bdc854d2fb2bfdf5b56586e2dd0c3f5.jpg",
      name:"limon juice",
      desc:"sour ",
      price:2,
    },
    {
      id:8,
      img:"https://i.pinimg.com/736x/f0/5c/c0/f05cc02b61faa5eba4518343d8994884.jpg",
      name:"carrot juice",
      desc:"sweet ",
      price:2,
    },
  ]

  const [Favorites, setfavor]=useState([])
  // const addFavorite=(recipes)=>{
  const toggleFavorite=(recipes)=>{
    if(Favorites.find((fav)=>fav.id=== recipes.id)){
      
       setfavor(Favorites.filter((fav) => fav.id !== recipes.id));
    }
    else {
      
      setfavor([...Favorites, recipes]);
    }

  };

      const deleteFavorite = (id) => {
    setfavor(Favorites.filter((fav) => fav.id !== id));
  };

  

  return(<>
  <BrowserRouter>
  
  <Header/>
  
   
    <Routes>
      {/* <Route path="/" element={<Header/>}/> */}
      <Route path="/Categories" element={<Categories recipes={recipes}  Favorites={Favorites}  toggleFavorite={toggleFavorite}/>}/>
      <Route path="/food/:id" element={<FoodDetails recipes={recipes}/> }/>
      <Route path="/Favorite" element={<Favorite Favorites={Favorites}  deleteFavorite={deleteFavorite}/>}/>
    </Routes>
  
   </BrowserRouter>
  
  </>)} export default App