import './App.css'
import Header from './components/Header'
import Main from './components/Main'
import Footer from './components/Footer'
import Button from './components/Button'


function App() {
  const buttonProps = {
    name : '김은호',
    age : 30,
    address : '서울시 강남구',
  };

  return (
    <>
     <Button {...buttonProps} />
     <Button text={"까페"} />
     <Button text={"블로그"} >
      <Header />
     </Button>
    </>
  )
}

export default App
