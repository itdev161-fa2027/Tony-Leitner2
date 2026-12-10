# Tony-Leitner Blog

Tony-Leitner is a full-stack MERN blog application built for ITDEV161. It supports account registration and login, authenticated post management, Markdown writing and previewing, categories, category filtering, and responsive views for post listings and details.

## Features

### Authentication
- Register an account with a name, email, and password.
- Log in and receive a JWT.
- Keep the authenticated session in browser local storage.
- Log out to remove the session.
- Protect post creation, editing, and deletion with authentication.
- Restrict editing and deletion to the post owner.

### Posts
- Create, read, update, and delete posts.
- Validate post titles and bodies.
- Assign a category when creating or editing a post.
- Display author and creation date information.
- Display `General` for posts that do not have a category.

### Markdown
- Write posts using standard Markdown.
- Preview Markdown live while creating or editing a post.
- Render headings, bold text, italics, links, ordered and unordered lists, tables, and code blocks.
- Support GitHub-Flavored Markdown with `remark-gfm`.
- Render raw HTML as text without enabling HTML execution.
- Display a plain-text, Markdown-free excerpt of up to 150 characters on post cards.

### Categories
The allowed categories are:
- General
- Technology
- Lifestyle
- Education
- News
- Entertainment
- Other

Categories are validated by the API on both create and update operations. The home page includes an **All** option and one filter option for every category.

## Tech Stack

### Front end
- React
- React Router
- Vite
- Axios
- `react-markdown`
- `remark-gfm`
- `remove-markdown`
- `jwt-decode`

### Back end
- Node.js
- Express
- Mongoose
- MongoDB
- JSON Web Tokens
- bcryptjs
- express-validator

## Project Structure

```text
Tony-Leitner2/
|-- server.js                 # Express API and route definitions
|-- config/
|   `-- db.js                 # MongoDB connection
|-- middleware/
|   `-- auth.js               # JWT route protection
|-- models/
|   |-- Post.js               # Post schema and category constants
|   `-- user.js               # User schema
|-- client/
|   `-- src/
|       |-- components/       # Shared UI components
|       |-- context/          # Authentication provider and context
|       |-- pages/            # Application pages
|       `-- services/api.js   # Front-end API functions
|-- package.json
`-- project-plan.md
```

## Environment Setup

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_jwt_secret
```

Keep `.env` private and do not commit database credentials or JWT secrets to source control. Use a separate database and secret for development and production when possible.

## Installation

Install the server dependencies:

```powershell
npm install
```

Install the React client dependencies:

```powershell
npm install --prefix client
```

## Running the Application

Start MongoDB through the connection configured in `.env`, then start the API:

```powershell
npm start
```

The API runs on `http://localhost:3000`.

In a separate terminal, start the React development server:

```powershell
npm run dev --prefix client
```

Vite will print the local client URL, normally `http://localhost:5173`.

For a production client build:

```powershell
npm run build --prefix client
```

The generated files are placed in `client/dist`.

## API Routes

### Users and authentication

| Method | Route | Authentication | Description |
|---|---|---:|---|
| `POST` | `/api/users` | No | Register a user |
| `POST` | `/api/auth` | No | Log in and receive a JWT |

### Posts

| Method | Route | Authentication | Description |
|---|---|---:|---|
| `GET` | `/api/posts` | No | Get posts, optionally filtered with `?category=Technology` |
| `GET` | `/api/posts/:id` | No | Get one post |
| `POST` | `/api/posts` | Yes | Create a post |
| `PUT` | `/api/posts/:id` | Yes, owner | Update a post |
| `DELETE` | `/api/posts/:id` | Yes, owner | Delete a post |

## Request Examples

Create a post:

```json
{
  "title": "Getting Started with React",
  "body": "# Hello\n\nThis is **Markdown**.",
  "category": "Technology"
}
```

Filter posts:

```text
GET /api/posts?category=Technology
GET /api/posts?category=All
```

Authenticated requests use the `x-auth-token` header:

```text
x-auth-token: <jwt>
```

## Category Behavior

- Missing categories are rejected by API create and update validation.
- Invalid categories are rejected.
- Existing posts default to `General` through the Mongoose schema.
- `General` filtering also includes legacy posts that do not contain a category field.
- `All` filtering returns every post.

## Markdown and Security

Post bodies remain plain text in MongoDB. Markdown is converted to React elements only when it is rendered:
- Raw HTML is not enabled.
- HTML entered into a post is displayed as text.
- GitHub-Flavored Markdown tables and task lists are supported.
- Card previews remove Markdown syntax and are limited to 150 characters.

## Validation and Testing

The implemented checks cover:
- Markdown headings, bold text, italics, links, lists, tables, and code blocks.
- Live form preview and post detail rendering.
- HTML text escaping and disabled raw HTML execution.
- Markdown-free post-card excerpts.
- Category selection while creating and editing.
- Category display on cards and detail pages.
- Category filtering and the All filter.
- Server rejection of missing and invalid categories.
- A General category fallback for existing posts.

Run the front-end production build before submission or deployment:

```powershell
npm run build --prefix client
```

Check the server and post model syntax:

```powershell
node --check server.js
node --check models/Post.js
```

## Project Plan

The final enhancement plan and completion checklist are documented in [project-plan.md](project-plan.md). The project implements both the Markdown enhancement and category enhancement.
