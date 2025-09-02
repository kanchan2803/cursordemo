This is a full-stack web application that allows users to generate dynamic forms from natural language prompts using the Gemini API.

## Project Structure

The project is a monorepo with two main directories:

-   `frontend`: A Next.js 15 application with TypeScript and Tailwind CSS.
-   `backend`: An Express.js application with TypeScript.

## How to Run

### Backend

1.  `cd backend`
2.  Create a `.env` file and add the following environment variables:
    -   `MONGO_URI`: Your MongoDB connection string.
    -   `JWT_SECRET`: A secret key for signing JWTs.
    -   `GEMINI_API_KEY`: Your Gemini API key.
    -   `CLOUDINARY_CLOUD_NAME`: Your Cloudinary cloud name.
    -   `CLOUDINARY_API_KEY`: Your Cloudinary API key.
    -   `CLOUDINARY_API_SECRET`: Your Cloudinary API secret.
3.  `npm install`
4.  `npm run dev` (This will start the server on port 3001)

### Frontend

1.  `cd frontend`
2.  Create a `.env.local` file and add the following environment variable:
    -   `NEXT_PUBLIC_API_URL`: The URL of the backend API (e.g., `http://localhost:3001/api`).
3.  `npm install`
4.  `npm run dev` (This will start the development server on port 3000)

## Important Files

### Backend

-   `src/index.ts`: The main entry point for the backend application.
-   `src/models`: Contains the Mongoose models for the database.
-   `src/routes`: Contains the API routes.
-   `src/middleware`: Contains the authentication middleware.
-   `src/config`: Contains the Cloudinary configuration.

### Frontend

-   `src/app`: The main directory for the Next.js application, using the App Router.
-   `src/services`: Contains the services for making API calls to the backend.
-   `src/components`: Contains reusable React components.
-   `src/contexts`: Contains the authentication context.
-   `src/hooks`: Contains custom React hooks.
-   `src/models`: Contains the frontend data models.

## How to add a dev script

To add a dev script to the backend `package.json` file, add the following to the `scripts` section:

```json
"dev": "ts-node-dev --respawn --transpile-only src/index.ts"
```
