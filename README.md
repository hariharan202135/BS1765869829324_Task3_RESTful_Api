Task 3 – RESTful API (BucketStudy Internship)

This project is a RESTful API developed as part of the BucketStudy Full Stack Web Development Internship (Task 3). The API performs basic CRUD operations (Create, Read, Update, Delete) to manage user data.

Technologies Used

* Node.js
* Express.js
* MongoDB Atlas
* Mongoose (ODM)
* Thunder Client (for API testing)

Project Purpose
The main objective of this task is to build a backend RESTful service, connect it with a database using an ORM, validate requests, handle errors properly, and follow clean code practices.

Environment Variables
Create a .env file in the root directory and add the following:

PORT=5000
MONGO_URI=mongodb+srv://hariharannandha2005_db_user:vEzdDqOpvPqMlzYD@cluster0.ser4gpe.mongodb.net/?appName=Cluster0

How to Run the Project

1. Install all required dependencies using:
   npm install

2. Start the server using:
   npx nodemon server.js

3. The server will start running on:
   [http://localhost:5000](http://localhost:5000)

API Endpoints
Create User:
POST /api/users

Read Users:
GET /api/users

Update User:
PUT /api/users/:id

Delete User:
DELETE /api/users/:id

API Testing
All API endpoints were tested using Thunder Client in Visual Studio Code. Screenshots showing POST, GET, PUT, and DELETE operations are available in the screenshots folder.

Result

* RESTful API successfully implemented
* MongoDB Atlas connected using Mongoose
* CRUD operations working correctly
* Proper error handling and clean code structure followed

Author
Hariharan
BucketStudy Full Stack Web Development Intern
