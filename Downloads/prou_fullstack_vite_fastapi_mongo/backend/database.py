from pymongo import MongoClient

# Connect to local MongoDB
client = MongoClient("mongodb://localhost:27017/")

# Create/Select Database
db = client["prou_task_manager"]

# Define Collections
employees_collection = db["employees"]
tasks_collection = db["tasks"]
users_collection = db["users"]