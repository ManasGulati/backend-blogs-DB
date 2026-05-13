# Blog REST API — Node.js + Express + MongoDB

> A structured MVC REST API backend for a blogging platform — supporting posts, nested comments, and like/unlike interactions, built with Express 5 and Mongoose.

---

## Table of Contents

- [Overview](#overview)
- [Tools and Technologies](#tools-and-technologies)
- [Project Structure](#project-structure)
- [Methods](#methods)
- [Key Insights](#key-insights)
- [API Endpoints](#api-endpoints)
- [How to Run This Project](#how-to-run-this-project)
- [Result and Conclusion](#result-and-conclusion)
- [Future Work](#future-work)
- [Author and Contact](#author-and-contact)

---

## Overview

Blog REST API is a backend service built with the **MVC (Model-View-Controller)** pattern, exposing a clean REST interface for a blogging platform. It handles **post creation and retrieval**, **nested comment threads**, and **like/unlike toggling**, all backed by MongoDB with Mongoose ODM for schema enforcement and relational population.

The goal was to build a production-structured Node.js backend: clean layer separation, async error handling throughout, and CORS-ready for any frontend client.

---

## Tools and Technologies

| Technology | Purpose |
|---|---|
| **Node.js** | Runtime, event-driven, non-blocking I/O |
| **Express 5** | HTTP server and REST routing |
| **Mongoose 9** | MongoDB ODM: schema design, validation, cross-document population |
| **MongoDB** | NoSQL document store for posts, comments, and likes |
| **dotenv** | Environment variable management: port and DB URI kept out of source |
| **nodemon** | Dev-mode auto-restart on file changes |

> **Design Decision:** Each resource (Post, Comment, Like) has its own Model, Controller, and is wired through a single router , making the codebase easy to extend without touching unrelated layers.

---

## Project Structure

```
├── index.js              # App entry: Express setup, CORS middleware, DB init
├── config/
│   └── database.js       # Mongoose connection with error handling and exit guard
├── routes/
│   └── blog.js           # All REST endpoints: maps HTTP verbs to controllers
├── controller/
│   ├── postC.js          # Post logic: create and fetch all with populated refs
│   ├── commentC.js       # Comment logic: save and push ref into parent Post
│   └── likeC.js          # Like/Unlike logic: atomic $push and $pull on Post
├── models/
│   ├── postM.js          # Post schema: body, date, likes[], comments[] (ObjectId refs)
│   ├── commentM.js       # Comment schema: postID ref, user, body, date
│   └── likeM.js          # Like schema: postID ref, user
├── .env.example          # Environment variable template
└── .gitignore
```

**Architecture pattern:** Controllers handle business logic and delegate persistence to Mongoose models. The router is the single entry point, any new resource gets its own model + controller, then one line in the router.

---

## Methods

**MVC Separation**

Each layer has a single responsibility: models define schema and enforce types, controllers own request/response logic, and the router maps HTTP verbs to handlers. Adding a new resource requires no changes to existing layers.

**Cross-Document References with `.populate()`**

Posts hold arrays of `ObjectId` references to Comments and Likes. When fetching posts, `.populate("likes").populate("comments")` resolves the full documents in a single query chain, giving relational-style output from a document store.

**Atomic Like / Unlike via `$push` / `$pull`**

`likeC` saves a Like document, then atomically pushes its `_id` into the Post's `likes` array using `$push`. `unlikeC` reverses this with `$pull`, no stale references, no manual cleanup.

**CORS Middleware**

A manual CORS middleware in `index.js` allows any origin, permits standard HTTP methods, and handles `OPTIONS` preflight, making the API consumable by any frontend or tool (Postman, browser client, ngrok tunnel).

**Environment-Driven Config**

Port and MongoDB URI are loaded from `.env` via `dotenv`, zero hardcoded credentials in source. The `.env.example` template is committed; the actual `.env` is gitignored.

---

## Key Insights

- **Clean MVC:** Controller, model, and route files are fully decoupled, each does one thing, and swapping the database layer or adding authentication requires no changes to controllers.
- **Mongoose schema validation:** Required fields and typed ObjectId refs are enforced at the schema level, invalid documents never reach the database.
- **Async/await throughout:** Every controller wraps DB calls in `try/catch` with structured JSON error responses, no unhandled promise rejections, consistent error shape across all endpoints.
- **Atomic array operations:** Using `$push` / `$pull` with `findByIdAndUpdate` means likes and comments are updated in a single round-trip without race conditions from manual reads.

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/post` | Create a new blog post |
| `GET` | `/post` | Fetch all posts with likes and comments populated |
| `POST` | `/comment` | Add a comment to a post |
| `POST` | `/like` | Like a post |
| `POST` | `/unlike` | Unlike a post |

**Sample request: create a post:**
```json
POST /post
{
  "user": "manas",
  "body": "My first blog post."
}
```

**Sample response:**
```json
{
  "message": "Post added successfully",
  "data": {
    "_id": "...",
    "user": "manas",
    "body": "My first blog post.",
    "likes": [],
    "comments": [],
    "date": "2026-03-22T..."
  }
}
```

---

## How to Run This Project

**Prerequisites:** Node.js (v14+) and MongoDB running locally

**Step 1: Clone the repository**
```bash
git clone https://github.com/<your-username>/blog-api.git
cd blog-api
```

**Step 2: Install dependencies**
```bash
npm install
```

**Step 3: Configure environment variables**
```bash
cp .env.example .env
# Edit .env if your MongoDB URI or port differs
```

**Step 4: Start the server**

Development (auto-restart with nodemon):
```bash
npm run server
```

Production:
```bash
npm start
```

Server runs at `http://localhost:3000`. Test endpoints with Postman or any HTTP client.

---

## Result and Conclusion

This project demonstrates that a structured, scalable Node.js backend doesn't require a large codebase, just clear layer boundaries and consistent patterns.

**Key achievements:**
- ✅ MVC architecture with zero cross-layer leakage
- ✅ Cross-document population using Mongoose `$push` / `$pull` and `.populate()`
- ✅ Async/await error handling with uniform JSON response shape across all endpoints
- ✅ CORS-ready for any frontend or tool
- ✅ Environment-driven config, no hardcoded secrets in source

---

## Future Work

- [ ] Add **JWT-based authentication** : protect write endpoints behind user sessions
- [ ] Add **user registration and login** endpoints with bcrypt password hashing
- [ ] Implement **pagination** for `GET /post` : cursor or offset-based
- [ ] Add **input validation middleware** (Joi or express-validator) before controllers
- [ ] Write **unit and integration tests** with Jest and Supertest
- [ ] Containerize with **Docker** and add a `docker-compose.yml` for Mongo + API
- [ ] Deploy to **Railway or Render** with a cloud MongoDB Atlas URI

---

## Author and Contact

**Developed by:** Manas Gulati

- **GitHub:** [github.com/ManasGulati](https://github.com/ManasGulati)
- **LinkedIn:** [linkedin.com/in/manasgulatiryu](https://linkedin.com/in/manasgulatiryu)
- **Email:** manasgulati222@gmail.com

---

> Built with Node.js, Express 5, Mongoose, and MongoDB.
