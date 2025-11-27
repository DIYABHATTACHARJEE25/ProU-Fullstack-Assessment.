from pydantic import BaseModel, EmailStr

class Employee(BaseModel):
    name: str
    email: EmailStr

class EmployeeDB(Employee):
    id: str
