import { useEffect, useState } from 'react'
import Recipe from './components/Recipe';
import './App.css';
function App() {
  const [recipes,setRecipes] = useState([]);
  const [search,setSearch] = useState("chicken");
  const [query,setQuery] = useState("chicken");
  const [isSearched,setIsSearched] = useState(false);
  const getRecipes = async () => {
    const res = await fetch(`http://localhost:5000/api/recipes?q=${query}`);
    const data = await res.json();
    setRecipes(data.hits || []);
  };

  useEffect(()=>{
    getRecipes();
  },[query]);

  const submit = (e) => {
    e.preventDefault();
    setQuery(search);
    setIsSearched(true);
  };

  return (
    <div className='App'>
      <h1 className='title'>Recipe Finder</h1>
      <form className='search-form' onSubmit={submit}>
        <input className='search-bar' value={search} onChange={(e)=>setSearch(e.target.value)} placeholder="Search food..." />
        <button className='search-button'>Search</button>
      </form>
      {
        isSearched && recipes.length === 0 ? (
          <div className="no-results">
            No recipes found
          </div>
        ) : (
          <div className='recipes'>
            {
              recipes.map((data)=>(
                <Recipe 
                  key={data.recipe.uri}
                  title={data.recipe.label}
                  calories={data.recipe.calories}
                  image={data.recipe.image}
                  ingredients={data.recipe.ingredients}
                  cuisine={data.recipe.cuisineType}
                  diet={data.recipe.dietLabels}
                  type={data.recipe.dishType}
                  time={data.recipe.totalTime}
                />
              ))
            }
          </div>
        )
      }
    </div>
  )
}

export default App
