import Field from "./Field";
import {
    useContext,
    useState,
    useEffect
} from "react"
import { NotesContext } from "../context/NotesContext"
import DropdownButton from "./DropdownButton";

const NoteForm = () => {
    const { activeNoteId, notes, updateNote, addNote, deleteNote, clearActiveNote } = useContext(NotesContext); 

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [isNewNote, setIsNewNote] = useState(false);

    useEffect(() => {
        if (activeNoteId) {
            const note = notes.find(n => n.id === activeNoteId);
            if (note) {
                setTitle(note.title);
                setContent(note.content);
                setIsNewNote(false);
            }
        } else {
            if (!isNewNote) {
                setTitle('');
                setContent('');
                setIsNewNote(true);
            }
        }
    }, [activeNoteId, notes, isNewNote]);

    const handleTitleChange = (e) => {
        const newTitle = e.target.value;
        setTitle(newTitle);

        if (activeNoteId) {
            updateNote(activeNoteId, { title: newTitle });
        } else if (isNewNote && newTitle.trim()) {
            addNote(newTitle, content);
        }
    };

    const handleContentChange = (e) => {
        const newContent = e.target.value;
        setContent(newContent);

        if (activeNoteId) {
            updateNote(activeNoteId, { content: newContent });
        }
    };
    const handleBackClick = () => {
        clearActiveNote();
    };
    return (
        <div className="form">
            {activeNoteId && (
                <button
                    className="mobile-back-button"
                    onClick={handleBackClick}
                    style={{
                        display: 'none', /* Скрываем на десктопе */
                        fontSize: '20px',
                        padding: '10px',
                        marginBottom: '10px'
                    }}
                >
                    ← Назад к списку
                </button>
            )}
            <DropdownButton> ⋮ </DropdownButton>
            <Field
                className="form-title"
                label="Новая заметка"
                typeForm="output"
                value={title}
                isActive={activeNoteId ? true : false}
                onInput={handleTitleChange}
            />
            <p className="form-date">
                {new Date().toLocaleDateString()} | {content.trim().length} символов
            </p>
            <Field
                className="form-content"
                label="Начните ввод"
                value={content}
                typeForm="output"
                onInput={handleContentChange}
                multiline={true}
            />
        </div>
    )
}
export default NoteForm