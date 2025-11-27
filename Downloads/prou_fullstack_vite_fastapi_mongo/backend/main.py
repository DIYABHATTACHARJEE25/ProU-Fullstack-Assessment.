from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from fastapi.middleware.cors import CORSMiddleware

# 👇 IMPORT CONNECTION FROM YOUR NEW FILE
from database import employees_collection, tasks_collection

# --- Helper to fix MongoDB _id ---
def fix_id(document):
    if document:
        document["id"] = str(document["_id"])
        del document["_id"]
    return document

# --- Pydantic Models ---
class Employee(BaseModel):
    name: str
    email: str
    department: str

class Task(BaseModel):
    title: str
    description: str
    owner_id: str 

# --- FastAPI App ---
app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# --- API Routes ---
@app.get("/")
def read_root():
    return {"message": "API Connected to MongoDB!"}

@app.get("/employees/")
def get_employees():
    return [fix_id(emp) for emp in employees_collection.find()]

@app.post("/employees/")
def create_employee(emp: Employee):
    if employees_collection.find_one({"email": emp.email}):
        raise HTTPException(status_code=400, detail="Email already exists")
    new_emp = emp.dict()
    result = employees_collection.insert_one(new_emp)
    return fix_id(employees_collection.find_one({"_id": result.inserted_id}))

@app.get("/tasks/")
def get_tasks():
    return [fix_id(task) for task in tasks_collection.find()]

@app.post("/tasks/")
def create_task(task: Task):
    new_task = task.dict()
    new_task["status"] = "Pending"
    result = tasks_collection.insert_one(new_task)
    return fix_id(tasks_collection.find_one({"_id": result.inserted_id}))