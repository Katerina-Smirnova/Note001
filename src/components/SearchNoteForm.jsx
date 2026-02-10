import { useContext } from "react"
import Field from "./Field"
import { NotesContext } from "../context/NotesContext"

const SearchNoteForm = () => {
    const {
        searchQuery,
        setSearchQuery,
    } = useContext(NotesContext)
    return (
        <form className="notes__form" onSubmit={(event) => event.preventDefault()}>
            <Field
                className="note__field"
                label="Поиск заметок"
                id="search-note"
                typeForm="search"
                type="search"
                value={searchQuery}
                onInput={(event) => setSearchQuery(event.target.value)}
            />
        </form>

    )
}
export default SearchNoteForm