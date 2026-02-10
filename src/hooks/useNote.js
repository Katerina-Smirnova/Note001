import { useEffect, useMemo, useState } from "react"

const useNote = () => {
    const savedNote = localStorage.getItem('notes')
    const saveNotes = (notes) => {
        localStorage.setItem('notes', JSON.stringify(notes))
    }
    const [notes, setNotes] = useState(savedNote ? JSON.parse(savedNote) : [
        { id: 'note-1', title: 'Первая заметка', content: 'Моя первая заметка! Моя первая заметка! Моя первая заметка! Моя первая заметка!', date: '20.08.2025' },
        {
            id: 'note-2', title: 'Длинная заметка',
            content: 'Это очень длинный текст заметки, который занимает несколько строк. Вторая строка текста. Третья строка с дополнительной информацией. Можно продолжать писать сколько нужно.', date: '20.08.2025',
        },
        { id: 'note-3', title: 'Первая заметка', content: 'Моя первая заметка! Моя первая заметка! Моя первая заметка! Моя первая заметка!', date: '20.08.2025' },
        {
            id: 'note-4', title: 'Длинная заметка',
            content: 'Это очень длинный текст заметки, который занимает несколько строк. Вторая строка текста. Третья строка с дополнительной информацией. Можно продолжать писать сколько нужно.', date: '20.08.2025',
        },
        { id: 'note-5', title: 'Первая заметка', content: 'Моя первая заметка! Моя первая заметка! Моя первая заметка! Моя первая заметка!', date: '20.08.2025' },
        {
            id: 'note-6', title: 'Длинная заметка',
            content: 'Это очень длинный текст заметки, который занимает несколько строк. Вторая строка текста. Третья строка с дополнительной информацией. Можно продолжать писать сколько нужно.', date: '20.08.2025',
        },
    ])
    useEffect(() => {
        saveNotes(notes)
    }, [notes])
    const [searchQuery, setSearchQuery] = useState('')
    const [activeNoteId, setActiveNoteId] = useState(null);
    const filteredNotes = useMemo(() => {
        const clearSearchQuery = searchQuery.trim().toLowerCase()
        if (clearSearchQuery.length === 0) return null;

        return notes.filter(({ title, content }) =>
            title.toLowerCase().includes(clearSearchQuery) ||
            content.toLowerCase().includes(clearSearchQuery)
        );
    }, [searchQuery, notes])
    const addFormNotes = () => {
        if (window.innerWidth <= 768) {
            const newNoteId = addNote("Новая заметка", "");
            return newNoteId;
        } else {
            setActiveNoteId(null);
            return null;
        }
    }
    const outputNote = (id) => {
        setActiveNoteId(id);

    };
    const updateNote = (id, updatedData) => {
        setNotes(prevNotes =>
            prevNotes.map(note =>
                note.id === id ? { ...note, ...updatedData } : note
            )
        );
    };
    const addNote = (title, content = '') => {
        if (!title.trim() && !content.trim()) return null;
        const newNote = {
            id: crypto?.randomUUID() ?? Date.now().toString(),
            title: title || 'Новая заметка',
            content: content,
            date: new Date().toLocaleDateString()
        };

        setNotes((prevNotes) => [...prevNotes, newNote]);
        setActiveNoteId(newNote.id);
        return newNote.id;
    };
    const deleteNote = () => {
        if (activeNoteId) {
            const isConfirmed = confirm('Вы уверены, что хотите удалить заметку?')
            if (isConfirmed){
                setNotes(
                    notes.filter((note) => note.id !== activeNoteId)
                )
                setActiveNoteId(null)
            }
        }

    }
    const clearActiveNote = () => {
        setActiveNoteId(null);
    };

    return {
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
    }

}
export default useNote