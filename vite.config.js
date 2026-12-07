import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'
import { getRecipe } from './ai.js'

function recipeApi(token) {
  function register(server) {
    server.middlewares.use('/api/recipe', async (request, response) => {
      function send(status, body) {
        response.writeHead(status, { 'Content-Type': 'application/json' })
        response.end(JSON.stringify(body))
      }

      if (request.method !== 'POST') {
        response.setHeader('Allow', 'POST')
        return send(405, { error: 'Use POST to request a recipe.' })
      }
      if (request.headers['content-type']?.split(';')[0] !== 'application/json') {
        return send(415, { error: 'Send the ingredients as JSON.' })
      }

      let ingredients
      try {
        let body = ''
        for await (const chunk of request.setEncoding('utf8').iterator({ destroyOnReturn: false })) {
          body += chunk
          if (body.length > 16_384) {
            request.resume()
            return send(413, { error: 'The ingredient list is too long.' })
          }
        }
        ingredients = JSON.parse(body)?.ingredients
      } catch {
        return send(400, { error: 'Invalid JSON request.' })
      }
      if (!Array.isArray(ingredients) || !ingredients.length ||
          !ingredients.every(ingredient => typeof ingredient === 'string' && ingredient.trim())) {
        return send(400, { error: 'Add at least one ingredient and remove any blank entries.' })
      }
      if (!token || token === 'hf_your_actual_token_here') {
        return send(503, { error: 'Set HF_ACCESS_TOKEN in .env.local and restart Vite.' })
      }

      try {
        return send(200, { recipe: await getRecipe(ingredients, token) })
      } catch (error) {
        console.error('Recipe request failed:', error.message)
        const detail = /^Hugging Face returned HTTP \d{3}$/.test(error.message)
          ? ` ${error.message}.`
          : ''
        return send(502, { error: `Could not generate a recipe.${detail}` })
      }
    })
  }

  return { name: 'recipe-api', configureServer: register, configurePreviewServer: register }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => ({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react(), recipeApi(loadEnv(mode, process.cwd(), 'HF_ACCESS_TOKEN').HF_ACCESS_TOKEN)],
}))
