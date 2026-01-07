export default function TaskList({tasksList}){
    console.log(tasksList)
    return <ul >{
        tasksList.map((task)=><li>
            <span>{task['fieldText']}</span>
        </li>)
        }</ul>
}