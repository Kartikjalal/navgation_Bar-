import {BrowserRouter,Routes,Route,Link} from 'react-router-dom' 
 //first install the react-router-dom in project 
 import House from './home'
 import Info from './About'

function Home(){
  return <House />
}
 
 function About(){
  return <Info />
 }

 function Contact(){
  return <h1>Contact Page</h1>
 }

  function App(){
    return (
      <BrowserRouter id="Routers">
      <nav>
        <Link to="/">Home</Link>|{" "}
        <Link to="/about">About</Link>|{" "}
        <Link to="/contact">Contact</Link>
      </nav>
    {/* Routes*/}

    <Routes>
    <Route path="/" element={<Home />}/>
    <Route path="/about" element={<Info/>}></Route>
    <Route path="/contact" element={<Contact/>}></Route>
    </Routes>
      </BrowserRouter>
    );
  }

 export default App;