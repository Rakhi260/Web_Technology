function AddTopic(props){

    return(
        <>
        <input 
        type="text"
        value={props.newTopic}
        onChange={(e) => props.setNewTopic(e.target.value)}
        placeholder="Enter new Topic"
        />

        <button onClick = {props.addTopic}>Add Topic</button>
        </>
    );
}
export default AddTopic;