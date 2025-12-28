import datetime
from . import models

def calculate_priority(task: models.Task, subject: models.Subject):
    """
    Calculates a priority score (0-100) based on:
    1. Days remaining until due date.
    2. Subject difficulty.
    """
    if task.is_completed:
        return 0

    now = datetime.datetime.utcnow()
    # Ensure due_date is offset-naive to match utcnow
    # (Assuming due_date from DB is naive UTC)
    
    time_remaining = task.due_date - now
    days_remaining = time_remaining.total_seconds() / 86400

    # Base score: 100
    # Penalty per day remaining: 10 points
    # Bonus per difficulty level: 5 points
    
    urgency_score = max(0, 100 - (days_remaining * 10))
    difficulty_score = subject.difficulty * 5
    
    total_score = urgency_score + difficulty_score
    return min(100, int(total_score))

def distribute_study_slots(tasks: list[models.Task], subjects: dict[int, models.Subject]):
    """
    Sorts tasks by calculated priority.
    """
    scored_tasks = []
    for task in tasks:
        subj = subjects.get(task.subject_id)
        if subj:
            score = calculate_priority(task, subj)
            scored_tasks.append({"task": task, "score": score, "subject": subj})
    
    # Sort descending by score
    scored_tasks.sort(key=lambda x: x["score"], reverse=True)
    return scored_tasks
