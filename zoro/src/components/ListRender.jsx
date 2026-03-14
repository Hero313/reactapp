function ListRender() {
    const items = ["Apple", "Banana", "Orange"];  
    return (
        <ul>
            {items.map((item, index)=> (
                <li key={index}>{items}</li>
            ))}
        </ul>    
    );
}
export default ListRender;