import { useEffect, useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import "./NoteCard.css";

const NoteCard = () => {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [color, setColor] = useState("");
    const [notes, setNotes] = useState([]);
    const [editIndex, setEditIndex] = useState(null);

    // Load and save notes with localStorage
    useEffect(() => {
        const savedNotes = localStorage.getItem("notes");
        
        if(savedNotes){
            setNotes(JSON.parse(savedNotes));
        }
    }, []);
    
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    // Handle Note Deletion
    const deleteNote = (idx) => {
        const updatedNote = notes.filter((_, index) => index !== idx);
        setNotes(updatedNote);
    }

    // Handle Note Editing
    const editNote = (idx) => {
        const selectedNote = notes[idx];
        setTitle(selectedNote.title);
        setDescription(selectedNote.description);
        setColor(selectedNote.color);
        setEditIndex(idx);
    }

  return (
    <div className="container">
        <h1>NotesApp</h1>

        <div className="noteBox">
            <input type="text" placeholder="Enter your title" value={title} onChange={(elem) => {
                setTitle(elem.target.value);
            }} />

            <textarea placeholder="Enter your note text." value={description} onChange={(elem) => {
                setDescription(elem.target.value);
            }}></textarea>

        <div className="bottom">
            <div className="colors">
                <span className={`yellow ${color === "yellow" ? "selected" : ""}`} onClick={() => {
                    setColor("yellow");
                }}></span>

                <span className={`green ${color === "green" ? "selected" : ""}`} onClick={() => {
                    setColor("green");
                }}></span>

                <span className={`pink ${color === "pink" ? "selected" : ""}`} onClick={() => {
                    setColor("pink");
                }}></span>

                <span className={`orange ${color === "orange" ? "selected" : ""}`} onClick={() => {
                    setColor("orange");
                }}></span>

                <span className={`gray ${color === "gray" ? "selected" : ""}`} onClick={() => {
                    setColor("gray");
                }}></span>
            </div>
            
            <button onClick={() => {
                if(title.trim() === "" || description.trim() === ""){
                    alert("Please fill all the fields");
                    return;
                }
                
                if(editIndex !== null){
                    const updatedNotes = [...notes];
                    updatedNotes[editIndex] = {
                        title,
                        description,
                        color: color || "white"
                    };
                    setNotes(updatedNotes);
                    setEditIndex(null);
                }

                else{
                    setNotes((notes) => [
                        ...notes,
                        {
                            title,
                            description,
                            color: color || "white"
                        }
                    ]);
                }
                setTitle("");
                setDescription("");
                setColor("");
            }}>{editIndex !== null ? "Update" : "Add"}</button>
        </div>
    </div>

        <button className="deleteBtn" onClick={() => {
            if(notes.length === 0){
                alert("Nothing to delete");
                return;
            }
            setNotes([]);
        }}>
            Delete all notes
        </button>

        {/* Render Notes */}
        <div className="notesContainer">
            {notes.map((card, idx) => {
                return (
                <div className={`card ${card.color}Card`} key={idx}>
                    <div className="top-section">
                        <h2>{card.title}</h2>
                        <div className="icons">
                            <button onClick={() => editNote(idx)}><Pencil size={18} /></button>
                            <button onClick={() => deleteNote(idx)}><Trash2 size={18} /></button>
                        </div>
                    </div>
                    <p>{card.description}</p>
                </div>
                )
            })}
        </div>
    </div>
  );
}

export default NoteCard;