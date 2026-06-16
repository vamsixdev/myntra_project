Myntra Clone - Full Stack E-Commerce Platform

A comprehensive, full-stack e-commerce web application inspired by Myntra. This project features a React frontend and a Node.js/Express backend with a MySQL database. It includes user authentication, a product catalog, shopping cart functionality, address management, and order booking capabilities.

Features

- User Authentication: Secure registration and login (uses JWT & OTP).
- Product Catalog: Browse through available categories (currently Men's T-shirts, Women's kurtas & Suits).
- Cart & Booking: Add items to cart, manage quantities, and checkout seamlessly.
- Address Management: Add, edit, and select delivery addresses.
- Responsive UI: Built with React, Reactstrap, and Bootstrap for a mobile-friendly shopping experience.
- RESTful API: Structured backend using Node.js, Express, and MySQL.

 Current Development Status: Currently, only the product pages for Men's
         T-shirts, and Women's kurtas & Suits are functional. Other categories and pages are yet to be created.

      
🛠️ Tech Stack

Frontend:

- React (v18)
- React Router DOM (v7)
- Bootstrap & Reactstrap
- Axios (HTTP Client)
- Sass

Backend:

- Node.js & Express (v5)
- MySQL (with `mysql2`)
- JWT (JSON Web Tokens)
- Nodemailer & Twilio (for OTP/Notifications)
- Multer (File uploads)
- OpenAI integration

 📂 Project Structure

```text
myntra_project/
├── frontend/myntra/      # React frontend application
└── backend/              # Node.js + Express backend server
```

⚙️ Prerequisites

Before you begin, ensure you have the following installed on your machine:

- Node.js (v18 or higher)
- npm (Node Package Manager)
- MySQL Server

🔧 Environment Setup

You need to create `.env` files for both the frontend and backend. Example configurations are provided in the respective directories.

Backend (`backend/.env`)

Create a `.env` file inside the `backend` folder based on `backend/.env.example`.

```env
PORT=5000
CORS_ORIGIN=*
# Add your MySQL Database credentials
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=myntra_db
# Add other required keys (JWT secret, Twilio, Nodemailer, etc.)
```

(Note: For local OTP debugging, set `ALLOW_DEBUG_OTP=true` in the backend `.env`)

Frontend (`frontend/myntra/.env`)

Create a `.env` file inside the `frontend/myntra` folder.

```env
REACT_APP_API_URL=http://localhost:5000/api
```

🚀 Installation & Running

### 1. Database Setup

Ensure your MySQL server is running. Create a database (e.g., `myntra_db`) and import your schema for:

- Users
- OTPs
- Addresses
- Products/Images
- Cart & Bookings
  (You should include a `database.sql` file in your repository with the required schemas for easy setup)

2. Backend Setup

Navigate to the backend directory, install dependencies, and start the development server.

```bash
cd backend
npm install
npm run dev
```

The backend server will run on `http://localhost:5000`.

3. Frontend Setup

Open a new terminal, navigate to the frontend directory, install dependencies, and start the React app.

```bash
cd frontend/myntra
npm install
npm start
```

The frontend application will start on `http://localhost:3000`.

🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](../../issues).

📝 License

This project is open-source and available under the [ISC License](LICENSE).

---

Created by [Your Name/GitHub Profile] - This is a portfolio project.
