import { useContext } from "react"
import { NotesContext } from "../context/NotesContext"

const NotesItem = (props) => {
    const{
        className = '',
        id,
        title,
        content,
        date,

    } = props
    const { outputNote, activeNoteId } = useContext(NotesContext)
    return(
        <li className={`note-item ${id === activeNoteId ? 'active' : ''}`} onClick={() => outputNote(id)} >
            <label className="note-item__label" htmlFor={id}>
                {title}
            </label>
            <p className="note-item__content">
                {content}
            </p>
            <p className="note-item__date">
                {date}
            </p>

        </li>
    )
}
export default NotesItem