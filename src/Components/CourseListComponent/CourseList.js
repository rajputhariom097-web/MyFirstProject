import axios from 'axios';
import { useState,useEffect} from 'react';
import { _apiurlcourse } from '../../api_urls';

//useeffect is a hook to fetch record fro api .its a hook of 
//function component 
function CourseList(){
    const[Courselist,setcourselist]=useState([]);

    useEffect(()=>{
         axios.get(_apiurlcourse+"fetch").then((result)=>{
        useEffect(()=>{
            
        })
        })
        console.log(result.data);
        setcourselist(result.data);

    }).catch((error)=>{
        console.log("error");
    });
};
    return(
    <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
    	 <div class="col_w900 col_w900_last">
    		<div class="col_w580 float_l">
                    <div class="con_tit_01"><span>Course List</span></div>
                    <table border="1">-
                        <tr>
                            <th>Course id</th>
                            <th>course name</th>
                            <th>  duration</th>
                            <th>  Fees</th>
                            <th>Course Module</th>
                        </tr>
                        {CourseList.map((row) => (
                            <tr key={row._id}>
                                <td>{row.coursename}</td>
                                <td>{row.duration}</td>
                                <td>{row.fees}</td>
                                <td>{row.coursemodule}</td>
                            </tr>
                        ))}
                    </table>
                    
                    <div class="cleaner"></div>
           </div>
	        
                
			</div>
        <div class="cleaner"></div>
    </div>
</>

    );

export default CourseList;