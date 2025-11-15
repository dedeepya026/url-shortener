# 📌 URL Shortener (MERN Stack)

A simple full-stack URL Shortener built using **React, Node.js, Express, and MongoDB**, allowing users to convert long URLs into short, shareable links. The backend generates unique short codes and handles redirection, while the frontend provides a clean interface for interaction.

---

## 🚀 Features

* Shorten any long URL into a compact link
* Automatic unique short code generation
* Fast redirection to the original URL
* Simple and responsive React UI
* MongoDB database for storing URL mappings
* Fully functional MERN stack application

---

## 🛠 Tech Stack

**Frontend:** React
**Backend:** Node.js, Express
**Database:** MongoDB (Mongoose)
**Utilities:** shortid, CORS

---

## 📖 Project Description

This project demonstrates a basic full-stack workflow by combining backend API development with a React-powered user interface.
Users can enter any long URL, which gets processed by the backend to generate a unique short code using **shortid**.
MongoDB stores the URL–code mapping, and when a user visits the shortened link, the backend quickly redirects them to the original URL.

The application focuses on clean structure, simple components, and clear communication between the client and server, showcasing the essentials of a MERN stack project.

---

## 🖼️ Screenshots 


### **Home Page**

```
<img width="992" height="455" alt="image" src="https://github.com/user-attachments/assets/554ff50e-79a7-476a-94ae-efde66831934" />

```

### **Short URL Generated**

```
<img width="992" height="455" alt="image" src="https://github.com/user-attachments/assets/64b858c2-5c58-497a-a463-3edb7ae4d9d6" />

```

### **Redirection Working**

```
<img width="1023" height="596" alt="image" src="https://github.com/user-attachments/assets/b2310b36-b7ae-4727-9757-c5f9b787e7ec" />

```

---

## 📂 Folder Structure

```
url-shortener/
│
├── server/
│   ├── server.js
│   ├── config/db.js
│   ├── models/Url.js
│   └── routes/urlRoutes.js
│
└── client/
    ├── public/
    └── src/
        ├── App.js
        ├── api.js
        └── components/ShortenerForm.js
```

---
