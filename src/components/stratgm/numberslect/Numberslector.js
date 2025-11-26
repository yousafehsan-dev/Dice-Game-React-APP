
import styles from './Numberselector.module.css'
import styled from 'styled-components';


const Numberselector = ( {SelectedNumber, setSelectedNumber,error,seterror}) => {
    const arrnumber = [1,2,3,4,5,6]
    
   const numbrslecterhandler = (value)=>{
      setSelectedNumber (value)
      seterror("")
   }

  return (
    <div> 
      <p className={styles.error}>{error}</p>
    <div className={styles.container} > 
    {
        arrnumber.map((value, i)=>(
            <Box isSlected ={value === SelectedNumber}
          key={i} onClick={numbrslecterhandler} >{value}</Box>
        ))
    }
    
    </div>
    <p className={styles.text}>Slected Number</p>
    </div>
  )
}
const Box = styled.div`
     height: 72px;
    width: 72px;
    border: 1px solid black;
    display: grid;
    place-items: center;
    font-size: 24px;
    font-weight: 700;
    background-color: ${(props) => (props.isSelected ? "black" : "white")};
    color: ${(props) => (props.isSelected ? "white" : "black")};
   
`

export default Numberselector
