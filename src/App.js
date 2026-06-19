import React, { useState } from "react";

function App() {
   const [formData,setFormData] = useState({
     fullName:"",
     email:"", 
     phone:"",
     university:"",
     objective:"",
     skills:"",
     degree:"",
     year:"",
   })

   const[skill,setSkill]=useState("");
   const[skills,setSkills]=useState([]);
   const[showCV,setShowCV]=useState(false);

    const handleChange = (event) =>{
       const{name,value} = event.target;
         setFormData((prev) =>({
          ...prev,
          [name]:value,
         }));
    };

    const addSkill = () =>{
      if(skill.trim() !==""){
        setSkills([...skills,skill]);
        setSkill("");
      }
    };

    const generateCV = (event) =>{
      event.preventDefault();
       setShowCV(true);
    };

    const mystyle = {
        backgroundColor:"grey",
        padding:"20px",
        fontFamily:"Sans-Serif",
        width:"400px",
        height:"auto",
        textAlign:"center",
        position: "relative",
        margin: "40px auto",
      };

      const CVstyle = {
        width: "500px",
      borderRadius:"10px",
      backgroundColor:"rgba(167, 71, 71, 0.5)",
      padding: "10px",
      margin: "40px auto",
      position: "relative",
     
      color: "black",
      }

  return (
     <div>
      <div style={mystyle}>
        <h1 style={{color:"red"}}>React CV Builder</h1>
      <form onSubmit={generateCV}>

        <label>Full Name:</label>
        <input type="text" name="fullName" value={formData.fullName} onChange={handleChange}/>
        <br/>
        <br/>
        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange}/>
        <br/>
        <br/>
        <label>Phone No:</label>
        <input type="number" name="phone" value={FormData.phone} onChange={handleChange}/>
        <br/>
        <br/>
        <label>University:</label>
        <input type="text" name="university" value={formData.university} onChange={handleChange}/>
        <br/>
        <br/>
        <label>Objective:</label>
        <textarea name="objective" value={formData.objective} onChange={handleChange}/>
        <br/>
        <br/>
        
        <label>Degree:</label>
        <select name="degree" value={formData.degree} onChange={handleChange}>
          <option value="Bsc IT">Bsc IT</option>
          <option value="Bsc SE">Bsc SE</option>
          <option value="Bsc CS">Bsc CS</option>
           </select>
        <br/>
        <br/>
        <input
          type="text"
          placeholder="Enter Skill"
          value={skill}
          onChange={(e) => setSkill(e.target.value)}
        />

        <button type="button" onClick={addSkill}>
          Add Skill
        </button>

        <br /><br />
        <label>Year:</label>
        <input type="text" name="year" value={formData.year} onChange={handleChange}/>
        <br/>
        <br/>
        
        <button type="submit">Submit</button>
      </form>
      </div>

     {showCV && (
      <div style={CVstyle}>
         <h2 style={{color:"blue"}}>CURRICULUM VITAE</h2>
         <p>Full Name:{formData.fullName}</p>
         <p>Email:{formData.email}</p>
         <p>Phone No:{formData.phone}</p>
         <p>University:{formData.university}</p>
         <p>Objective:{formData.objective}</p>

         <h4>Skills:</h4>
         <ol>
            {skills.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ol>
         
         
         <p>Degree:{formData.degree}</p>
         <div>
          <table border={4}>
            <thead>
              <tr>
              <th> Qualification</th>
              <th>institude</th>
              <th>Year</th>
              </tr>
            </thead>
            <tbody>
              <tr>
              <td>{formData.degree}</td>
              <td>{formData.university}</td>
              <td>{formData.year}</td>
              </tr>
            </tbody>
          </table>
         </div>
      </div>
     )}

     </div>
  );
}

export default App;
