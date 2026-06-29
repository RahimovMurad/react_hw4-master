import React from 'react'
import styles from './style.module.css'

export default function LeftMenu() {
    return (
        <section id={styles.leftMenu}>
            <div id={styles.newTaskButton}>
                <img src="./IMGS/addIcon.svg" alt="add icon" />
                <span>Task Manager</span>
            </div>
            <div className={styles.activeItemSideBar}>
                <img src="./IMGS/--check.svg" alt="check" />
                <span>My tasks</span>
            </div>
        </section >
    )
}
