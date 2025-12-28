from sqlalchemy import Column, Integer, String, Boolean, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from .database import Base
import datetime

class Subject(Base):
    __tablename__ = "subjects"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    color = Column(String, default="#3b82f6") # Default blue
    difficulty = Column(Integer, default=1) # 1-5 scale

    tasks = relationship("Task", back_populates="subject")
    sessions = relationship("StudySession", back_populates="subject")

class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, index=True)
    description = Column(String, nullable=True)
    task_type = Column(String) # "exam", "assignment", "study"
    due_date = Column(DateTime)
    priority_score = Column(Integer, default=0)
    is_completed = Column(Boolean, default=False)
    
    subject_id = Column(Integer, ForeignKey("subjects.id"))
    subject = relationship("Subject", back_populates="tasks")

class StudySession(Base):
    __tablename__ = "study_sessions"

    id = Column(Integer, primary_key=True, index=True)
    date = Column(DateTime, default=datetime.datetime.utcnow)
    duration_minutes = Column(Integer)
    is_completed = Column(Boolean, default=False)
    
    subject_id = Column(Integer, ForeignKey("subjects.id"))
    subject = relationship("Subject", back_populates="sessions")
