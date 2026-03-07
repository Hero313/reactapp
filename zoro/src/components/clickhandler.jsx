function ClickHandler(){
    const handle=()=>{
        alert("buttion clicked");
    }

    return (
    <div>
        <h1> button clicked</h1>
        <button onClick={handle}>clicked here</button>
    </div>
    )
};
export default ClickHandler