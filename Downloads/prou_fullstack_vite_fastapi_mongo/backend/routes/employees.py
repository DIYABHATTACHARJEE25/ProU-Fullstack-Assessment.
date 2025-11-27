from fastapi import APIRouter
from models.employee import Employee
from database import employees_collection
from bson import ObjectId

router = APIRouter()

@router.post("/employees")
def add_employee(emp: Employee):
    new = employees_collection.insert_one(emp.dict())
    return {"id": str(new.inserted_id), **emp.dict()}

@router.get("/employees")
def get_all_employees():
    employees = []
    for emp in employees_collection.find():
        employees.append({
            "id": str(emp["_id"]),
            "name": emp["name"],
            "email": emp["email"],
        })
    return employees
