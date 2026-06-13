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

    const handleChange = (event) =>{
       const{name,value} = event.target;
         setFormData((prev) =>({
          ...prev,
          [name]:value,
         }));
    };

    const handleSubmit = (event) =>{
      event.preventDefault();
      console.log(formData);
    };

  return (
     <div style={{padding:"20px"}}>
        <h1>React CV Builder</h1>
      <form onSubmit={handleSubmit}>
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
        <label>skills</label>
        <textarea name="skills" value={formData.skills} onChange={handleChange}/>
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
        <label>Year:</label>
        <input type="text" name="year" value={formData.year} onChange={handleChange}/>
        <br/>
        <br/>
        
        <button type="submit">Submit</button>
      </form>

      <div>
         <h2>CURRICULUM VITAE</h2>
         <p>Full Name:{formData.fullName}</p>
         <p>Email:{formData.email}</p>
         <p>Phone No:{formData.phone}</p>
         <p>University:{formData.university}</p>
         <p>Objective:{formData.objective}</p>

         <h4>Skills:</h4>
         
         
         <p>Degree:{formData.degree}</p>
         <div>
          <table border={2}>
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
     </div>
  );
}

export default App;
