# DSO101 Assignment 1: CI/CD To-Do App

Name: Tandin Wangchuk  
Student ID: 02250392  
Module: DSO101  
Assignment: Assignment 1  

## Project Overview

This project is a simple To-Do List web application created for DSO101 Assignment 1. The app includes a frontend, backend, database, Docker setup, Docker Hub images, and Render deployment.

## Features

- Add tasks
- View tasks
- Edit tasks
- Delete tasks
- Store tasks in a database
- Use environment variables
- Deploy using Docker and Render

## Technologies Used

React, Node.js, Express.js, PostgreSQL, Docker, Docker Hub, Render, and GitHub.

## Folder Structure

todo-app/
frontend/
Dockerfile
backend/
Dockerfile
render.yaml
.gitignore
README.md

## Environment Variables

Backend:

DB_HOST=your-db-host
DB_USER=your-db-user
DB_PASSWORD=your-db-password
PORT=5000

Frontend:

REACT_APP_API_URL=http://localhost:5000

The .env file should not be pushed to GitHub.

## Docker Commands

Backend:

cd backend
docker build -t yourdockerhub/be-todo:02250392 .
docker push yourdockerhub/be-todo:02250392

Frontend:

cd frontend
docker build -t yourdockerhub/fe-todo:02250392 .
docker push yourdockerhub/fe-todo:02250392

## Render Deployment

The backend and frontend were deployed on Render using Docker images from Docker Hub.

Backend image:

yourdockerhub/be-todo:02250392

Frontend image:

yourdockerhub/fe-todo:02250392

## Automated Deployment

The project uses GitHub and Render for automatic deployment. When new code is pushed to GitHub, Render rebuilds and deploys the updated application.

## Screenshots

Add screenshots of the local app, Docker image build, Docker Hub images, Render deployment, and live application.

## Learning Outcome

I learned how to create a full-stack To-Do app, use environment variables, build Docker images, push images to Docker Hub, deploy on Render, and set up automatic deployment using GitHub.

## References

Docker Documentation: https://docs.docker.com/  
Render Documentation: https://render.com/docs