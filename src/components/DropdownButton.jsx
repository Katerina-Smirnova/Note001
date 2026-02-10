import { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
import Button from "./Button";
const DropdownButton = (props) => {
    const {
        className = '',
        children,
    } = props
    const { deleteNote } = useContext(NotesContext);
    const [isOpen, setIsOpen] = useState(false);
    const handleButtonClick = (e) => {
        e.stopPropagation(); 
        setIsOpen(!isOpen);
    };

    const handleDeleteClick = (e) => {
        e.stopPropagation(); 
        deleteNote();
        setIsOpen(false); 
    };

    return (
        <div className="dropdown">
            <Button
                className="dropdown__trigger"
                onClick={handleButtonClick}
            >
                {children}
            </Button>

            {isOpen && (
                <div className="dropdown__menu">
                    <button className="dropdown__item" onClick={handleDeleteClick}>
                        Удалить
                    </button>
                </div>
            )}
        </div>
    )
}
export default DropdownButton