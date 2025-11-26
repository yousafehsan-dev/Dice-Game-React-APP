import React from 'react'
import Totalscore from './totalscore/Totalscore'
import Numberslector from '../numberslect/Numberslector'
import styled from 'styled-components'
import RolaDice from '../Roladice/RolaDice'
import { useState } from 'react'
import styles from './gameply.module.css'



const Gameplay = () => {
  const [score,setScore] = useState(0);
  const [SelectedNumber, setSelectedNumber] = useState();
  const [CurrentDice, setCurrentDice] = useState(1);
  const [error, seterror]=useState()


    const RoleDice = ()=>{
      if(!SelectedNumber){
         seterror("You have not selected any Number"); 
       return;
      }
        const RandomNumber = generateRandomNumber(1,7);

        setCurrentDice ((prev)=> RandomNumber);
        
        if(SelectedNumber === RandomNumber){
          setScore((prev)=> prev + RandomNumber)
        }else{
          setScore((prev)=> prev - 2);
        }

        setSelectedNumber(undefined);
    }


    const generateRandomNumber = (min, max) =>{ 
     console.log(Math.floor(Math.random() * (max - min)) + min)
    return Math.floor(Math.random() * (max - min)) + min
     }

      const resetScore = ()=>{
        setScore("");
   }



  return (
 <Maincontainer>
     <div className='top-section'>
        <Totalscore score={score}/>
        <Numberslector setSlectedNumber={SelectedNumber} 
        setSelectedNumber = {setSelectedNumber} error={error} seterror={seterror}/>
    </div>
    <RolaDice CurrentDice={CurrentDice}
    RoleDice={RoleDice}/>
    <div className={styles.btyn}  >
         <button className={styles.bty} onClick={resetScore}>Reset</button>
          {/* <button>Show Rules</button> */}
    </div>
</Maincontainer>
   
  )
}

export default Gameplay

const Maincontainer = styled.main`
.top-section{
  padding-top: 50px;
    display: flex;
    justify-content: space-around;
    align-items: end;
}
`
