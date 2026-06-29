import React, { useRef, useState } from 'react'
import styles from './style.module.css'
import Task from './Task'

let taskIdToBeDeleted;
export default function Body() {
    const next = useRef(1);
    const inputElement = useRef();
    const inputErrorText = useRef();
    const deleteModal = useRef();

    let initialTasks = [
        { id: "task " + next.current, title: "Write Code", status: "Completed" }
    ]

    const [tasks, setTasks] = useState(initialTasks);

    function handleNewTask() {
        let inputValue = inputElement.current.value;
        if (inputValue.length <= 2) {
            inputErrorText.current.style.display = 'inline-block';
        }
        else {
            next.current += 1;
            inputErrorText.current.style.display = 'none';
            setTasks([
                ...tasks,
                {
                    id: "task " + next.current,
                    title: inputValue,
                    status: "Pending"
                }
            ]
            )
            inputElement.current.value = "";
        }
    }

    function handleTaskCompletion(e) {
        let taskId = e.target.id;
        let completedTask = tasks.find(t => t.id === taskId);
        if(completedTask.status === "Completed")
            return;
        let filteredTasks = tasks.filter(t => t.id !== taskId);
        setTasks(
            [
                {
                    ...completedTask,
                    status: "Completed"
                },
                ...filteredTasks
            ]
        )
    }

    function showDeleteModal(e) {
        deleteModal.current.style.display = "block";
        let overlay = document.getElementById(styles.overlay);
        overlay.style.display = 'inline-block';
        taskIdToBeDeleted = e.currentTarget.id;
    }

    function hideDeleteModal() {
        deleteModal.current.style.display = "none";
        let overlay = document.getElementById(styles.overlay);
        overlay.style.display = 'none';
    }

    function handleTaskDelete() {
        let filteredTasks = tasks.filter(t=> t.id !== taskIdToBeDeleted)
        setTasks([
            ...filteredTasks,
        ]
        )
        hideDeleteModal();
    }

    return (
        <section id={styles.bodyPart}>

            <h2>My tasks</h2>
            <div>
                <input type="text" placeholder='Add a new task' id={styles.taskInput} ref={inputElement} />
                <button id={styles.addTaskBtn} onClick={handleNewTask}>Add</button>
            </div>
            <label className={styles.inputErrorText} ref={inputErrorText}>Couldn't add task, invalid input</label>
            <div id={styles.taskList}>
                {tasks.map((t) => {
                    return <Task key={t.id} id={t.id} taskTitle={t.title} taskStatus={t.status} handleTaskCompletion={handleTaskCompletion} showDeleteModal={showDeleteModal} />
                })}

            </div>

            <div id={styles.deleteModal} ref={deleteModal}>
                <img src="./IMGS/--red-bin-line.svg" alt="red bin" id={styles.deleteModalTrashBin} />
                <h3>Delete task</h3>
                <span>Are you sure you want to delete</span>
                <br />
                <span>"Task title" ?</span>

                <div id={styles.deleteModalButtonArea}>
                    <button className={styles.modalCancelBtn} onClick={hideDeleteModal}>Cancel</button>
                    <button className={styles.modalDeleteBtn} onClick={handleTaskDelete}>Delete</button>
                </div>
            </div>

        </section>
    )
}
