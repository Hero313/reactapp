import { useState } from "react";

function SimpleForm() {
    const [name, setName] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        alert(`Submitted Name: ${name}`);
    }

    return (
        <form onSubmit={handleSubmit}>
            <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
        />
        <button type="submit">submit</button>
        </form>
    );
}

export default SimpleForm;