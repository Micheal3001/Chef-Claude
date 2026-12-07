import ReactMarkdown from "react-markdown"
import remarkGfm from "remark-gfm"

function RecipeTable({ node: _node, children, ...props }) {
    return (
        <div className="recipe-table" tabIndex={0} role="region" aria-label="Recipe table">
            <table {...props}>{children}</table>
        </div>
    )
}

export default function ClaudeRecipe({ recipe }) {
    return (
        <section className="suggested-recipe-container" aria-labelledby="recipe-label" aria-live="polite">
            <header className="recipe-banner">
                <h2 id="recipe-label">Chef Claude recommends</h2>
            </header>
            <div className="recipe-content">
                <ReactMarkdown remarkPlugins={[remarkGfm]} components={{ table: RecipeTable }}>
                    {recipe}
                </ReactMarkdown>
            </div>
        </section>
    )
}
