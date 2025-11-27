from pydantic import BaseModel

class Task(BaseModel):
    title: str
    description: str
    assigned_to: str
    status: str = "pending"
