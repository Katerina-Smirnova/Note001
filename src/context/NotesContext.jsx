import { createContext } from "react";
import useNote from "../hooks/useNote";
export const NotesContext = createContext({})

export const NotesProvider = (props) => {
    const { children } = props
    const {
        notes,
        searchQuery,
        setSearchQuery,
        filteredNotes,
        addFormNotes,
        outputNote,
        activeNoteId,
        updateNote,
        addNote,
        deleteNote,
        clearActiveNote
    } = useNote()
    return (
        <NotesContext.Provider
            value={{
                notes,
                searchQuery,
                setSearchQuery,
                filteredNotes,
                addFormNotes,
                outputNote,
                activeNoteId,
                updateNote,
                addNote,
                deleteNote,
                clearActiveNote
            }}
        >
            {children}
        </NotesContext.Provider>
    )

}