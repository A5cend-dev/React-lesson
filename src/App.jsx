import Navbar from './components/Navbar/Navbar.jsx';
import './App.css';
import Hero from './components/Hero.jsx';
import About from './components/About/About.jsx';
import Button from './components/Button.jsx';

function App() {
  return (
    <>
    <Navbar />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <Hero data={{Name: "John Doe", Dept: "Computer Science", Proficiency: "Expert"}} />
    <About/>
    <Button className="btn-sign-in" name="Sign In" />
    <Button className="btn-try-now" name="Try Now" />


      
    </>
  );
  
}
export default App;