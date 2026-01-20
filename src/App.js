import logo from './logo.svg';
import './App.css';
import Header from './Components/HeaderComponent/Header';
import Menu from './Components/MenuComponent/Menu';
import Middle from './Components/MiddleComponent/Middle';
import Main from './Components/MainComponent/Main';
import Footer from './Components/FooterComponent/Footer';
import CourseList from './Components/CourseListComponent/CourseList';
import { Routes,Route } from 'react-router-dom';
import NewUser from './Components/UserComponent/NewUser';
import Login from './Components/LoginComponent/Login';  
import Course from './Components/CourseComponent/Course';
function App() {

return (
    <div id="tooplate_wrapper"> 
     <Header/>
     <Menu/>
     <Middle/>
     <Routes>
      <Route path="/" element={<Main/>}></Route>      
      <Route path="CourseList/" element={<CourseList/>}></Route>      
            <Route path="NewUser/" element={<NewUser/>}></Route>  
            <Route path="Login/" element={<Login/>}></Route>
                        <Route path="Course/" element={<Course/>}></Route>

     </Routes>
    <Footer/>
    </div>
  );
}
export default App;
