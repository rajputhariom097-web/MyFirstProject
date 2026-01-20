import { Link } from "react-router-dom";

function Menu(){
    return(
       <div id="tooplate_menu">
        <ul>
            <li><a class="current"><Link to="/">Home</Link></a></li>
            <li><a><Link to="/CourseList">Courses List</Link></a></li>
            <li><a>Batches List</a></li>
            <li><a>Tutorial</a></li>
            <li><Link to="/NewUser">New User</Link></li>
            <li><Link to="/Login">Login</Link></li>  
        
              <li><Link to="/Course">Add Course</Link></li>             
        </ul> 
        
        <div class="cleaner"></div>
    </div> 
    );
}
export default Menu;