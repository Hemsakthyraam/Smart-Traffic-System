# Smart Traffic Prediction System

A modern, full-stack application designed to predict and visualize traffic congestion using Machine Learning.

## Architecture

This project is built using a microservices-style architecture with three main components:

### 1. Frontend (`/frontend`)
- **Framework**: React with Vite
- **Styling**: Tailwind CSS, Framer Motion (for animations)
- **Visualizations**: Recharts
- **Description**: A premium, responsive dashboard with a glassmorphism aesthetic that displays traffic analytics, prediction forms, and history tables.

### 2. Backend API (`/backend`)
- **Framework**: Node.js with Express
- **Database Integration**: Mongoose (MongoDB)
- **Description**: Serves as the API Gateway. It handles routing, Cross-Origin Resource Sharing (CORS), and forwards prediction requests to the ML service.

### 3. Machine Learning Service (`/ml-service`)
- **Framework**: Python with Flask
- **ML Stack**: scikit-learn, pandas, joblib
- **Description**: Exposes a `/predict` endpoint that takes parameters (`time`, `day`, `weather`, `vehicleCount`) and returns a predicted `congestion` level based on a trained model.

## Getting Started

### Prerequisites
- Node.js & npm
- Python 3.x
- MongoDB (if configuring database)

### Running the Project Locally

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

#### Backend
```bash
cd backend
npm install
npm run dev
```

#### ML Service
```bash
cd ml-service
pip install -r requirements.txt
python app.py
```
