
from typing import List
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
from pydantic import BaseModel
from .database import engine, Base, get_db
from . import models, schemas, crud, logic
import datetime

# Create tables
Base.metadata.create_all(bind=engine)

app = FastAPI(title="Smart Study Planner API")

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/subjects/", response_model=schemas.Subject)
def create_subject(subject: schemas.SubjectCreate, db: Session = Depends(get_db)):
    return crud.create_subject(db=db, subject=subject)

@app.get("/subjects/", response_model=List[schemas.Subject])
def read_subjects(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_subjects(db=db, skip=skip, limit=limit)

@app.post("/tasks/", response_model=schemas.Task)
def create_task(task: schemas.TaskCreate, db: Session = Depends(get_db)):
    return crud.create_task(db=db, task=task)

@app.get("/tasks/", response_model=List[schemas.Task])
def read_tasks(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return crud.get_tasks(db=db, skip=skip, limit=limit)

@app.put("/tasks/{task_id}", response_model=schemas.Task)
def update_task(task_id: int, task_update: schemas.TaskUpdate, db: Session = Depends(get_db)):
    updated_task = crud.update_task(db=db, task_id=task_id, task_update=task_update)
    if updated_task is None:
        raise HTTPException(status_code=404, detail="Task not found")
    return updated_task

@app.get("/schedule/smart")
def get_smart_schedule(db: Session = Depends(get_db)):
    tasks = crud.get_tasks(db=db)
    subjects = {s.id: s for s in crud.get_subjects(db=db)}
    
    prioritized = logic.distribute_study_slots(tasks, subjects)
    
    # Format for frontend
    result = []
    for item in prioritized:
        task = item["task"]
        subject = item["subject"]
        result.append({
            "task_id": task.id,
            "title": task.title,
            "subject_name": subject.name,
            "subject_color": subject.color,
            "priority_score": item["score"],
            "due_date": task.due_date,
            "type": task.task_type
        })
    return result

class ChatRequest(BaseModel):
    message: str

@app.post("/chat")
def chat_endpoint(request: ChatRequest, db: Session = Depends(get_db)):
    from . import chat_logic
    response = chat_logic.process_chat_message(request.message, db)
    return {"response": response}

@app.get("/")
def read_root():
    return {"message": "Smart Study Planner API is running"}
