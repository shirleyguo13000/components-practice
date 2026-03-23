import PersonCard from './components/PersonCard.jsx';
import Button from './components/Button.jsx';
import Greeting from './components/Greeting.jsx';
import './App.css'

function App() {
function handleClick() { 
  console.log("Button clicked!"); 
}

  return (
    <>
      <PersonCard name="Alice Wonderland" age="25" occupation="Explorer" />
      <PersonCard name="Darius" age="45" occupation="Chef" />
      <PersonCard name="Taliyah" age="23" occupation="Dancer" />
      <Button text="Click here!" onClick={handleClick} />
      <Button text="Hello!" onClick={handleClick} />
      <Greeting name="Shirley" />
      <Greeting name="Matt" />
      <Greeting name="Junoor"/>
    </>
  )
}

export default App
