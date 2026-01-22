import styles from'./App.module.css'
import foto1 from '/logo.jpg'
import { useState} from 'react'

function App() {
const [qualAparece, setQualAparece] = useState('')

      console.log(qualAparece)
  return (
    <>
      <h1 className={styles.titulo}>Ola</h1>
      <img src={foto1} alt="imagem" />

      <button onClick={()=> setQualAparece('texto')}>texto</button>
      <button onClick={()=> setQualAparece('imagem')}>imagem</button>
    </>
  )
}
export default App
