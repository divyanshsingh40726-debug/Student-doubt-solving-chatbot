# AI Tutor

Advanced AI Tutor powered by Groq — helps students understand concepts deeply.

## Features
- Interactive AI chat tailored for educational purposes.
- Subject categorization (Maths, Science, etc.).
- Responsive user interface.
- Dark/Light theme toggle.
- Categorized chat history.

## Tech Stack
- **Frontend**: HTML, CSS, JavaScript
- **Backend**: Node.js, Express
- **APIs**: Groq AI
- **Environment**: dotenv

## Setup Instructions

1. **Install dependencies**
   Ensure you have Node.js installed. Run the following command in the project directory:
   ```bash
   npm install
   ```

2. **Environment Variables**
   Create a `.env` file in the root directory (you can use `.env.example` as a reference) and add your API keys:
   ```env
   GROQ_API_KEY=your_groq_api_key
   PORT=3001
   ```

3. **Run the Application**
   ```bash
   npm start
   ```
   The server will start on port 3001 (or the port specified in your `.env`).

4. **Access the App**
   Open your browser and navigate to `http://localhost:3001`.

## License
MIT
