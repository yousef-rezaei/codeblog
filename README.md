# Code Blog (Node.js + Express + EJS + MongoDB)

A minimal blog to demonstrate full-stack Node.js with **Express**, **EJS server-rendered views**, **MongoDB (Mongoose)**, and a **hand-crafted CSS theme** (no Tailwind).  
It supports listing posts, viewing details, creating posts, and deleting posts.

---

## ✨ Features
- Server-rendered pages (EJS): **Home**, **Details**, **Create**, **404**
- MongoDB via **Mongoose** model (`Blog`)
- **Custom CSS** design (glass/gradient theme, utility classes like `.btn`, `.card`, `.pill`)
- Basic CRUD: `/blogs` (list/create), `/blogs/:id` (show/delete)
- Mongoose v8-ready delete using **`findByIdAndDelete`**

---

## 🧰 Tech Stack
- **Node.js**, **Express**
- **EJS** templates
- **MongoDB** with **Mongoose**
- **Custom CSS** (see `public/css/styles.css`)
- (Optional) Nodemon, ESLint, Prettier, Jest, Supertest

---

## 🏗️ Architecture
```mermaid
graph TD
  A[Browser] --> B[Express routes/controllers]
  B --> C[EJS views + custom CSS]
  B --> D[(MongoDB)]
