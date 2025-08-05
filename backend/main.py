from fastapi import FastAPI
from pydantic import BaseModel
from typing import List
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend to access
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Note(BaseModel):
    id: int
    title: str
    content: str

notes_db: List[Note] = []

@app.get("/notes")
def get_notes():
    return notes_db

@app.post("/notes")
def add_note(note: Note):
    notes_db.append(note)
    return {"msg": "Note added"}

@app.delete("/notes/{note_id}")
def delete_note(note_id: int):
    global notes_db
    notes_db = [note for note in notes_db if note.id != note_id]
    return {"msg": "Note deleted"}
