import axios from 'axios';
import { useState } from 'react';
import { _apiurlcourse } from '../../api_urls';

function Course(){
    const [coursename,setcoursename]=useState();
    const [duration,setduration]=useState();
    const [fees,setfees]=useState();
    const [coursemodule,setcoursemodule]=useState();
    const [output,setoutput]=useState();

    const saverecord=()=>{
        const coursedetail={"coursename":coursename,"duration":duration,"fees":fees,
            "coursemodule":coursemodule};
        
        axios.post(_apiurlcourse+"save",coursedetail).then((result)=>{
            setcoursename("");
            setduration("");
            setfees("");
            setcoursemodule("");
            setoutput("Course Added Successfully");
        }).catch((error)=>{
            setoutput("Try Again");
        });    
    };
    return(
        <>
    <div id="tooplate_main_top"></div>        
    <div id="tooplate_main">
         <div class="col_w900 col_w900_last">
            <div class="col_w580 float_l">
                <span style={{color:"red"}}>{output}</span>
           <div class="con_tit_01"><span>Course Entry Form</span></div>            <form>
            <table border="1" align="center">
                <tr>
                    <td>Course Name</td>
                    <td>
        <input type="text" value={coursename}
        onChange={e=>setcoursename(e.target.value)}  />
                    </td>
                </tr>
                <tr>
                    <td>Duration</td>
                    <td>
        <input type="text" value={duration} onChange={e=>setduration(e.target.value)} />
                    </td>
                </tr>
                <tr>
                    <td>fees</td>
                    <td>
    <input type="text" value={fees} 
    onChange={e=>setfees(e.target.value)} />
                    </td>
                </tr>
                <tr>
                    <td>Course Module</td>
                    <td>
    <input type="text" value={coursemodule} onChange={e=>setcoursemodule(e.target.value)} />
                    </td>
                </tr>
            
                <tr>
                    <td colSpan={2} align="center">
    <button type="button" onClick={saverecord}>
        Add Course</button>
                    </td>
                </tr>
            </table> 
            </form>        
                    
            <div class="cleaner"></div>
           </div>	        
                
            </div>
        <div class="cleaner"></div>
    </div>

        </>
    );
}
export default Course;