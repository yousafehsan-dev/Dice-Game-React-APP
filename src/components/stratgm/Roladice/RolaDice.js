
import styles from './RolaDice.module.css'

const RolaDice = ({CurrentDice, RoleDice,setScore}) => {
    

  

    



  return (
    <div className={styles.dicecontainer}>
        <div className={styles.dice} >
            <img src={`dice_${CurrentDice}.png`} alt="5145" srcset="" onClick={RoleDice}/>
        </div>
        <p>Click on Dice to roll</p>
        
    </div>
  )
}

export default RolaDice
