import { useContext } from "react"
import Button from "./Button"
import NotesList from "./NotesList"
import SearchNoteForm from "./SearchNoteForm"
import { NotesContext } from "../context/NotesContext"
import NoteForm from "./NoteForm"

const Notes = () => {
    const { addFormNotes } = useContext(NotesContext)
    return (
        <div className="note">
            <div className="note-list">
                <h1 className="notes_title">Заметки</h1>
                <SearchNoteForm />
                <NotesList />
                <Button className='notes_button' onClick={addFormNotes}>+</Button>
            </div>
            
            <div className="note-form">
                <NoteForm/>
            </div>
        </div>
    )
}
export default Notes