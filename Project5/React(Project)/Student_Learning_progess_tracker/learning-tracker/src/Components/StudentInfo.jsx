function StudentInfo(props){
    return(
        <>
        <h2>Students Profile</h2>
        <p>Name: {props.name}</p>
        <p>Branch: {props.branch}</p>
        <p>Year: {props.year}</p>
        </>
    );
}
export default StudentInfo