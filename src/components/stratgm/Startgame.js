import React from 'react'
import styles from './Start.module.css'

const Startgame = ({toggle}) => {
  return (
    <div className={`${styles.container}`}>
      <img src="dices.png" alt="51" />
      <div>
        <h1>DICE GAME</h1>
        <button onClick={(toggle)} className={styles.btn}>Play Now</button>
      </div>
    </div>
  )
}

export default Startgame
