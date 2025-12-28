from sqlalchemy.orm import Session
from . import crud, logic, schemas
import datetime
from dateutil import parser
import re

def process_chat_message(message: str, db: Session):
    msg = message.lower()
    
    # Intent: Reschedule / Move Task
    # Example: "Move Math to tomorrow" or "Reschedule Midterm to Friday"
    if "move" in msg or "reschedule" in msg or "postpone" in msg:
        tasks = crud.get_tasks(db, limit=100)
        found_task = None
        
        # Simple fuzzy match for task title
        for task in tasks:
            if task.title.lower() in msg:
                found_task = task
                break
        
        if not found_task:
            return "I couldn't find a task with that name to reschedule. Try creating one first!"
        
        # Attempt to parse date (Very basic logic)
        new_date = None
        if "tomorrow" in msg:
            new_date = datetime.datetime.utcnow() + datetime.timedelta(days=1)
        elif "next week" in msg:
            new_date = datetime.datetime.utcnow() + datetime.timedelta(days=7)
        elif "friday" in msg:
             # Logic to find next friday could go here, simplifying for MVP
             today = datetime.datetime.utcnow().weekday()
             days_ahead = (4 - today) % 7 # 4 is Friday
             if days_ahead == 0: days_ahead = 7
             new_date = datetime.datetime.utcnow() + datetime.timedelta(days=days_ahead)
        
        if new_date:
            crud.update_task(db, found_task.id, schemas.TaskUpdate(due_date=new_date))
            return f"Updated! I've moved '{found_task.title}' to {new_date.strftime('%A, %b %d')}."
        else:
            return f"I found the task '{found_task.title}', but I'm not sure when to move it. Try saying 'tomorrow' or 'next week'."

    # Intent: General Greeting
    if "hello" in msg or "hi" in msg:
        return "Hello! I can help you verify priorities or reschedule tasks."
        
    # Intent: Study Advice
    if "study" in msg or "what" in msg:
        tasks = crud.get_tasks(db)
        subjects = {s.id: s for s in crud.get_subjects(db)}
        prioritized = logic.distribute_study_slots(tasks, subjects)
        
        if not prioritized:
            return "You're all clear! No upcoming tasks found."
            
        top_task = prioritized[0]
        return f"Priority #1: '{top_task['task'].title}' for {top_task['subject'].name} (Due {top_task['task'].due_date.strftime('%b %d')})."

    return "I can help you reschedule tasks. Try 'Move [Task Name] to tomorrow'."
