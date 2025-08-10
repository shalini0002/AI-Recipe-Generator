# AI Recipe Generator

A modern Next.js application that generates personalized recipes using AI. Built with TypeScript, Tailwind CSS, and OpenAI's GPT-3.5-turbo model.

## Features

- 🍳 **AI-Powered Recipe Generation**: Create unique recipes based on your preferences and available ingredients
- 🎨 **Beautiful UI**: Modern, responsive design with Tailwind CSS
- ⚡ **Real-time Generation**: Instant recipe creation with loading states
- 📱 **Mobile Responsive**: Works perfectly on all devices
- 🎯 **Smart Suggestions**: Pre-built example prompts to get you started
- 📋 **Detailed Recipes**: Complete with ingredients, instructions, cooking time, and difficulty level

## Tech Stack

- **Next.js 14** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **OpenAI API** - GPT-3.5-turbo for recipe generation
- **React Hot Toast** - Beautiful toast notifications
- **Axios** - HTTP client for API calls

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- OpenAI API key

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd recipe-ai-generator
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```bash
   # OpenAI API Key
   OPENAI_API_KEY=your_openai_api_key_here
   ```
   
   Get your OpenAI API key from [OpenAI Platform](https://platform.openai.com/api-keys)

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## Usage

1. **Enter your recipe request** in the text area
   - Describe what you want to cook
   - Mention available ingredients
   - Specify dietary preferences
   - Include cooking style preferences

2. **Try example prompts** by clicking on the suggestion buttons

3. **Generate your recipe** by clicking the "Generate Recipe" button

4. **View your recipe** with detailed ingredients, step-by-step instructions, cooking time, and difficulty level

## Project Structure

```
src/
├── app/
│   ├── api/
│   │   └── generate-recipe/
│   │       └── route.ts          # API endpoint for recipe generation
│   ├── globals.css               # Global styles
│   ├── layout.tsx                # Root layout with Toaster
│   └── page.tsx                  # Main page component
├── components/
│   ├── Header.tsx                # Application header
│   ├── RecipeForm.tsx            # Recipe input form
│   └── RecipeDisplay.tsx         # Recipe display component
```

## API Endpoints

### POST /api/generate-recipe

Generates a recipe based on the provided prompt.

**Request Body:**
```json
{
  "prompt": "I want to make a vegetarian pasta dish with mushrooms and spinach"
}
```

**Response:**
```json
{
  "recipe": {
    "title": "Creamy Mushroom and Spinach Pasta",
    "ingredients": [
      "8 oz spaghetti",
      "2 cups mushrooms, sliced",
      "2 cups fresh spinach",
      "3 cloves garlic, minced",
      "1/4 cup heavy cream",
      "1/4 cup parmesan cheese",
      "2 tbsp olive oil",
      "Salt and pepper to taste"
    ],
    "instructions": [
      "Bring a large pot of salted water to boil and cook spaghetti according to package directions",
      "In a large skillet, heat olive oil over medium heat",
      "Add minced garlic and cook until fragrant, about 1 minute",
      "Add sliced mushrooms and cook until they release their moisture and begin to brown",
      "Add spinach and cook until wilted",
      "Stir in heavy cream and parmesan cheese",
      "Add cooked pasta and toss to combine",
      "Season with salt and pepper to taste"
    ],
    "cookingTime": "20 minutes",
    "difficulty": "Easy",
    "servings": "4 servings"
  }
}
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `OPENAI_API_KEY` | Your OpenAI API key | Yes |

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add your `OPENAI_API_KEY` to Vercel environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- OpenAI for providing the GPT API
- Next.js team for the amazing framework
- Tailwind CSS for the beautiful styling utilities
