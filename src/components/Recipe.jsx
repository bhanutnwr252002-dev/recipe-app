import React, { useState } from 'react'
import styles from "./recipe.module.css"
const Recipe = ({title,calories,image,ingredients,cuisine,diet,type,time}) => {
  const [flip,setFlip] = useState(false);
  const formattedCal = Math.round(calories);
  return (
    <div className={styles.card} onClick={()=>setFlip(!flip)}>
      <div className={`${styles.inner} ${flip ? styles.flipped : ""}`}>
        <div className={styles.front}>
          <h2>{title}</h2>
          <img src={image} alt={title} className={styles.image} />
          <p className={styles.cal}>{formattedCal} cal</p>
        </div>
        <div className={styles.back}>
          <p><b>Cuisine:</b> {cuisine?.join(", ")}</p>
          <p><b>Diet:</b> {diet?.join(", ")}</p>
          <p><b>Dish Type:</b> {type?.join(", ")}</p>
          <p><b>Time:</b> {time || 0}</p>
          <p><b>Calories:</b> {formattedCal} cal</p>
          <ol>
            {ingredients?.map((ingredient,index)=>(
                <li key={index}>{ingredient.text}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}

export default Recipe
