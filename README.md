TaskFlow — Full-Stack Task Manager

A complete full-stack task management application built with Node.js, React, and MongoDB.

Project Overview

TaskFlow is a responsive task management app that lets users register/login, create and manage tasks with priorities, statuses, due dates, and tags. Features a dark-themed UI with sidebar navigation and real-time stats.

Features Implemented

-User Authentication— Register & Login with JWT-based auth
-Task CRUD— Create, Read, Update, Delete tasks
-Task Properties— Title, description, priority(low/medium/high), status(todo/in-progress/done), due date, tags
-Quick Toggle— Click circle to mark task done/undone instantly
-Filtering— Filter by status, priority, or search by title
-Dashboard Stats— Live count of total, todo, in-progress, and done tasks
-Responsive UI— Works on mobile and desktop(sidebar collapses on mobile)

Technologies Used

 Backend  - Node.js, Express.js             
 Frontend - React 18, React Router v6       
 Database - MongoDB with Mongoose ODM       
 Auth     - JWT (jsonwebtoken) + bcryptjs   
 HTTP     - Axios                           
 Styling  -  Custom CSS (no framework)   

 AI used

 Used ChatGPT for the application research and took help in the process of development of the project.   

Project Structure

taskflow/
├── backend/
│   ├── middleware/
│   │   └── auth.js         
│   ├── models/
│   │   ├── User.js          
│   │   └── Task.js          
│   ├── routes/
│   │   ├── auth.js          
│   │   └── tasks.js         
│   ├── server.js            
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── TaskCard.js   
    │   │   └── TaskModal.js  
    │   ├── context/
    │   │   └── AuthContext.js 
    │   ├── pages/
    │   │   ├── Login.js
    │   │   ├── Register.js
    │   │   └── Dashboard.js  
    │   ├── utils/
    │   │   └── api.js        
    │   ├── App.js            
    │   ├── index.js
    │   └── index.css         
    └── package.json