# Graph-Based Network Attack Detection System
A backend-focused project that detects potential network attacks using graph-based analysis techniques.

## 🚀 Overview
This project leverages graph structures to model network activity and identify suspicious patterns that may indicate cyber attacks. It is designed as a scalable backend system using FastAPI.

## 🧠 Key Features
- Graph-based network traffic modeling
- Attack pattern detection logic
- FastAPI-powered REST API
- Modular backend architecture
- Data processing using Pandas & NumPy

## 🏗️ Tech Stack
- **Backend:** FastAPI
- **Language:** Python
- **Libraries:** Pandas, NumPy, NetworkX
- **Server:** Uvicorn

## 📁 Project Structure
```bash
backend/
│── app/
│ ├── main.py
│ ├── routes/
│ └── analyze.py
│── requirements.txt
```

## ⚙️ Setup Instructions
```bash

### 1. Clone the repository
git clone https://github.com/Shashank-Patel2004/Graph-Based-Network-Attack-Detection-System.git
cd v2-fullstack/backend

###2. Create virtual environment
python -m venv venv

###3. Activate environment

Windows:
venv\Scripts\activate

Linux/Mac:
source venv/bin/activate

###4. Install dependencies
pip install -r requirements.txt

###5. Run the server
uvicorn app.main:app --reload
```

## 🌐 API Documentation
Once the server is running:  
http://127.0.0.1:8000/docs

## 📊 Future Improvements
- Add real-time traffic monitoring  
- Integrate database (PostgreSQL / MongoDB)  
- Implement authentication & user roles  
- Deploy using Docker & cloud platforms  
- Improve detection algorithms with ML models  

## 🎯 Purpose
This project demonstrates backend development skills along with practical application of graph-based analysis in cybersecurity.

## 👨‍💻 Author
Shashank Patel
