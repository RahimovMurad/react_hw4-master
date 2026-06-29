import React from 'react'
import Task from './Task'

export default function TaskList({task}) {
    return (
        <div id={styles.taskList}>
            <Task />

        </div>
    )
}
