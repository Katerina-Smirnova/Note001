import Notes from "./components/Notes"
import { NotesProvider } from "./context/NotesContext";

const App = () => {
    return (
        <NotesProvider>
            <Notes />
        </NotesProvider>
    )
    
}


export default App
