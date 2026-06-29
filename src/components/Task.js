import React from 'react'
import styles from './style.module.css'

export default function Task({ id, taskTitle, taskStatus, handleTaskCompletion, showDeleteModal }) {
    return (
        <div className={styles.taskContainer} onDoubleClick={handleTaskCompletion} id={id}>
            <div className={styles.taskPart}>
                <img src="./IMGS/--check.svg" alt="check" className={`${styles[taskStatus.toLowerCase() + "CheckMark"]}`} />
                <span className={`${styles.taskTitle} ${styles[taskStatus.toLowerCase()]}`}>{taskTitle}</span>
            </div>
            <div className={styles.taskPart}>

                <div className={styles.completionMarkContainer}>
                    <img src={`./IMGS/--${taskStatus.toLowerCase()}.svg`} alt='' />
                    <span className={styles.completedText}>{taskStatus}</span>
                </div>
                <button className={styles.taskRemoveButton} id={id} onClick={showDeleteModal}>
                    <img src="./IMGS/--bin-line.svg" alt="bin" />
                </button>
            </div>
        </div>
    )
}
