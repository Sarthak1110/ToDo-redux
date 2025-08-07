import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../features/todo/todoSlice';

export default function AddForm() {
    const [input, setInput] = useState('');
    const dispatch = useDispatch();

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim().length === 0) return;
        
        console.log('Adding todo:', input);
        dispatch(addTodo(input));
        setInput('');
    };

    return (
        <div className="todo-form">
            <form onSubmit={handleSubmit}>
                <div className="form-group">
                    <input
                        type="text"
                        placeholder="What do you need to do?"
                        value={input}
                        onChange={(e) => {
                            console.log('Input changed:', e.target.value);
                            setInput(e.target.value);
                        }}
                        style={{ color: '#000', background: '#fff' }}
                    />
                    <button type="submit" className="add-btn">
                         Add Task
                    </button>
                </div>
            </form>
        </div>
    );
}