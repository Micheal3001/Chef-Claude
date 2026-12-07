const SYSTEM_PROMPT = `
You are an assistant that receives a list of ingredients and suggests a recipe
using some or all of them. Use as few additional ingredients as possible.
Format the recipe in Markdown. Start with the recipe name as a level 2 heading,
then use level 3 headings for Ingredients and Instructions. Use a bullet list
for ingredients with quantities, a numbered list for instructions, and a
blockquote for any optional cooking tip.
`

export async function getRecipe(ingredients, token) {
    const response = await fetch("https://router.huggingface.co/v1/chat/completions", {
        method: "POST",
        headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            model: "openai/gpt-oss-20b",
            messages: [
                { role: "system", content: SYSTEM_PROMPT },
                { role: "user", content: `I have ${ingredients.join(", ")}. Please suggest a recipe.` },
            ],
            max_tokens: 2048,
            reasoning_effort: "low",
        }),
        signal: AbortSignal.timeout(30_000),
    })
    if (!response.ok) throw new Error(`Hugging Face returned HTTP ${response.status}`)

    const result = await response.json()
    const recipe = result.choices?.[0]?.message?.content
    if (typeof recipe !== "string" || !recipe.trim()) throw new Error("Empty recipe")
    return recipe
}
