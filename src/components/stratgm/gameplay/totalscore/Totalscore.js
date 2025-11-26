import React from 'react'
import styles from './Totalscore.module.css'

const Totalscore = ({score}) => {
  return (
   
     <div className={styles.container}>
        <h1>{score}</h1>
        <p>Total score</p>
     </div>
   
  )
}

export default Totalscore
