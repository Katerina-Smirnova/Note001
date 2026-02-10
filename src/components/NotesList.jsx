import { useContext, useMemo } from "react"
import { NotesContext } from "../context/NotesContext"
import NotesItem from "./NotesItem"

const NotesList = () => {
    const {
        notes,
        filteredNotes
    } = useContext(NotesContext)
    const displayedNotes = useMemo(() => {
        const notesToDisplay = filteredNotes ?? notes;
        return [...notesToDisplay].reverse();
    }, [notes, filteredNotes]); 
    const hasNotes = notes.length > 0
    const isEmptyFilteredNotes = filteredNotes?.length === 0
    if (!hasNotes) {
        return <div className="note__empty-message">Заметок пока нет</div>
    }
    if (hasNotes && isEmptyFilteredNotes) {
        return <div className="note__empty-message">Заметки не найдены</div>
    }

    return (
        <ul className="notes__list" >
            {displayedNotes.map((note) => (
                <NotesItem
                    className="note__item"
                    key={note.id}
                    {...note}
                />
            ))}
        </ul>
    )

}
export default NotesList