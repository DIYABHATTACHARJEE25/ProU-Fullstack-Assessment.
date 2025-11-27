# ProU Fullstack Assessment - Backend (FastAPI + MongoDB)

## Run locally (use a running MongoDB or Atlas URI)
Make sure these are installed:

✔ Node.js

Download from: https://nodejs.org

✔ Python 3.10+

Download from: https://python.org

✔ VS Code Extensions

Install these extensions:

Python

Pylance

FastAPI Snippets (optional)

MongoDB for VS Code

ES7+ React Snippets

Prettier

1. Create and activate virtualenv
   ```bash
   python -m venv venv
   source venv/bin/activate   # windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```
2. Copy `.env.example` to `.env` and set `MONGO_URI` and `SECRET_KEY`
3. Run server
   ```bash
   uvicorn main:app --reload --host 0.0.0.0 --port 8000
   ```
The API will start at: http://127.0.0.1:8000 API Documentation available at: http://127.0.0.1:8000/docs