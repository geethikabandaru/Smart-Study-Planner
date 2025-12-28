from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

# --- Subject Schemas ---
class SubjectBase(BaseModel):
    name: str
    color: str = "#3b82f6"
    difficulty: int = 1

class SubjectCreate(SubjectBase):
    pass

class Subject(SubjectBase):
    id: int
    class Config:
        orm_mode = True

# --- Task Schemas ---
class TaskBase(BaseModel):
    title: str
    description: Optional[str] = None
    task_type: str
    due_date: datetime
    is_completed: bool = False

class TaskCreate(TaskBase):
    subject_id: int

class TaskUpdate(BaseModel):
    title: Optional[str] = None
    task_type: Optional[str] = None
    due_date: Optional[datetime] = None
    is_completed: Optional[bool] = None
    subject_id: Optional[int] = None

class Task(TaskBase):
    id: int
    subject_id: int
    priority_score: int
    class Config:
        orm_mode = True

# --- Study Session Schemas ---
class StudySessionBase(BaseModel):
    duration_minutes: int
    is_completed: bool = False

class StudySessionCreate(StudySessionBase):
    subject_id: int
    date: datetime

class StudySession(StudySessionBase):
    id: int
    subject_id: int
    date: datetime
    class Config:
        orm_mode = True
