from sqlalchemy.orm import Session
from . import models, schemas
import datetime

# --- Subject CRUD ---
def get_subjects(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Subject).offset(skip).limit(limit).all()

def create_subject(db: Session, subject: schemas.SubjectCreate):
    db_subject = models.Subject(**subject.dict())
    db.add(db_subject)
    db.commit()
    db.refresh(db_subject)
    return db_subject

# --- Task CRUD ---
def get_tasks(db: Session, skip: int = 0, limit: int = 100):
    return db.query(models.Task).offset(skip).limit(limit).all()

def create_task(db: Session, task: schemas.TaskCreate):
    # Calculate initial priority score (simple logic for now)
    # Priority = 100 - (days_until_due * 2) + (subject_difficulty * 5)
    # We need subject difficulty.. skipping for now, will implement in logic
    db_task = models.Task(**task.dict(), priority_score=50) 
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

def update_task_status(db: Session, task_id: int, is_completed: bool):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if task:
        task.is_completed = is_completed
        db.commit()
        db.refresh(task)
    return task

def update_task(db: Session, task_id: int, task_update: schemas.TaskUpdate):
    db_task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not db_task:
        return None
    
    update_data = task_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_task, key, value)
    
    db.commit()
    db.refresh(db_task)
    return db_task

# --- Study Session CRUD ---
def create_study_session(db: Session, session: schemas.StudySessionCreate):
    db_session = models.StudySession(**session.dict())
    db.add(db_session)
    db.commit()
    db.refresh(db_session)
    return db_session
