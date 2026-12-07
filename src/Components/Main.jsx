import React from "react"
import ClaudeRecipe from "./ClaudeRecipe"
import IngredientsList from "./IngredientsList"

export default function Main() {

    const [ingredients, setIngredients] = React.useState([])

    const [recipe, setRecipe] = React.useState("")
    const [recipeError, setRecipeError] = React.useState("")
    

    async function getRecipe() {
        setRecipeError("")
        try {
            const response = await fetch("/api/recipe", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ingredients }),
            })
            const result = await response.json()
            if (!response.ok) throw new Error(result.error)
            setRecipe(result.recipe)
        } catch (error) {
            setRecipeError(error.message || "Could not generate a recipe.")
        }
    }

 

    function addIngredient(formData) {
        const newIngredient = formData.get("ingredient")
        setIngredients(prevIngredients => [...prevIngredients, newIngredient])
    }

    function removeIngredient(index) {
        setIngredients(prevIngredients => prevIngredients.filter((_, ingredientIndex) => ingredientIndex !== index))
    }
    


    return (
        <main>
            <form action={addIngredient} className="add-ingredient-form">
                <input
                    type="text"
                    placeholder="e.g. oregano"
                    aria-label="Add ingredient"
                    name="ingredient"
                />
                <button>Add ingredient</button>
            </form>
            {ingredients.length > 0 && (
                <IngredientsList ingredients={ingredients} getRecipe={getRecipe} removeIngredient={removeIngredient} />
            )}


             {recipeError && <p role="alert">{recipeError}</p>}
             {recipe && <ClaudeRecipe recipe={recipe} />}

            </main>
    )
}
