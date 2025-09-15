# User Management API

This is a simple RESTful API for managing user data, built with Node.js, Express.js, and SQLite. It provides full CRUD (Create, Read, Update, Delete) functionality for user records.

## Features

*   **CRUD Operations:** Complete set of endpoints for managing users.
*   **Data Validation:** Basic validation for incoming user data.
*   **SQLite Database:** Stores user information in a `users.db` file.
*   **CORS Enabled:** Configured to allow cross-origin requests.
*   **Environment Variables:** Uses `dotenv` for managing environment-specific configurations (e.g., port).

## Technologies Used

*   [Node.js](https://nodejs.org/)
*   [Express.js](https://expressjs.com/)
*   [SQLite3](https://www.sqlite.org/)
*   [CORS](https://www.npmjs.com/package/cors)
*   [Dotenv](https://www.npmjs.com/package/dotenv)
*   [Nodemon](https://nodemon.io/) (for development)

## Project Structure

```
user-management-api/
├── database.js     # Handles SQLite database connection and table creation
├── routes/
│   └── users.js    # Defines API routes for user management
├── server.js       # Main application entry point, sets up Express server
├── users.db        # SQLite database file (created on first run)
├── package.json    # Project dependencies and scripts
└── .env.example    # Example environment file
```

## Installation

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd user-management-api
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Create a `.env` file:**
    Create a file named `.env` in the root directory of the project and add the following:
    ```
    PORT=2003
    ```
    You can change the port number as needed.

## Usage

1.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The API will be available at `http://localhost:2003` (or your specified port).
    Nodemon will automatically restart the server on code changes.

2.  **Start the production server:**
    ```bash
    npm start
    ```

## API Endpoints

The API base URL is `http://localhost:2003/api/users` (or your configured port).

### Users

*   **`GET /api/users`**
    *   **Description:** Retrieve a list of all users.
    *   **Response:** `200 OK` - `[{ id, name, email, phone, company, street, city, zipcode, lat, lng }]`

*   **`GET /api/users/:id`**
    *   **Description:** Retrieve details for a single user by ID.
    *   **Parameters:** `id` (path parameter) - The ID of the user.
    *   **Response:** `200 OK` - `{ id, name, email, phone, company, street, city, zipcode, lat, lng }` or `404 Not Found` if user does not exist.

*   **`POST /api/users`**
    *   **Description:** Create a new user.
    *   **Request Body:**
        ```json
        {
            "name": "John Doe",
            "email": "john.doe@example.com",
            "phone": "1-770-736-8031 x56442",
            "company": "Romaguera-Crona",
            "street": "Kulas Light",
            "city": "Gwenborough",
            "zipcode": "92998-3874",
            "lat": "-37.3159",
            "lng": "81.1496"
        }
        ```
    *   **Response:** `201 Created` - `{ success: true, message: 'User created successfully', data: { ...newUser }, userId: newId }` or `400 Bad Request` if validation fails/email exists.

*   **`PUT /api/users/:id`**
    *   **Description:** Update an existing user by ID.
    *   **Parameters:** `id` (path parameter) - The ID of the user to update.
    *   **Request Body:** (Same as `POST` but all fields are required for update)
    *   **Response:** `200 OK` - `{ message: 'User updated', data: { ...updatedUser } }` or `400 Bad Request` / `404 Not Found`.

*   **`DELETE /api/users/:id`**
    *   **Description:** Delete a user by ID.
    *   **Parameters:** `id` (path parameter) - The ID of the user to delete.
    *   **Response:** `200 OK` - `{ success: true, message: 'User deleted successfully' }` or `404 Not Found` if user does not exist.

## Database Schema

The `users` table has the following schema:

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  phone TEXT,
  company TEXT,
  street TEXT,
  city TEXT,
  zipcode TEXT,
  lat TEXT,
  lng TEXT
);
```

## Contributing

Feel free to fork the repository, open issues, and submit pull requests.

## License

(Optional: Add your preferred license here, e.g., MIT, Apache 2.0)
