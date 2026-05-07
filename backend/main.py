from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy.orm import Session
import models, database
from fastapi import FastAPI, Depends, HTTPException, Query

app = FastAPI()

# Allow React (typically port 3000) to talk to FastAPI
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create the database tables
models.Base.metadata.create_all(bind=database.engine)

@app.post("/tasks")
def create_task(title: str, priority: str = "Medium", db: Session = Depends(database.get_db)):
    # This ensures whatever 'priority' comes from React is saved
    db_task = models.Task(title=title, priority=priority)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@app.post("/tasks")
def create_task(title: str, db: Session = Depends(database.get_db)):
    db_task = models.Task(title=title)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

@app.get("/tasks")
def read_tasks(
    search: str = Query(None), # Added search parameter
    db: Session = Depends(database.get_db)
):
    query = db.query(models.Task)
    if search:
        query = query.filter(models.Task.title.contains(search))
    
    # Optimized sorting: Completed tasks go to bottom, then sort by ID
    return query.order_by(models.Task.is_completed.asc(), models.Task.id.desc()).all()

@app.post("/tasks")
def create_task(title: str, priority: str = "Medium", db: Session = Depends(database.get_db)):
    db_task = models.Task(title=title, priority=priority)
    db.add(db_task)
    db.commit()
    db.refresh(db_task)
    return db_task

# Feature A: Completion Toggle
@app.patch("/tasks/{task_id}/toggle")
def toggle_task(task_id: int, db: Session = Depends(database.get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    task.is_completed = not task.is_completed
    db.commit()
    return task

@app.delete("/tasks/{task_id}")
def delete_task(task_id: int, db: Session = Depends(database.get_db)):
    task = db.query(models.Task).filter(models.Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    db.delete(task)
    db.commit()
    return {"message": "Task deleted successfully"}