import axios from "axios";
import { useState } from "react"

const ResumeUpload = ({onAutoFill}) => {
  const [loading,setLoading] = useState(false);
  const BACKEND_URI = import.meta.env.VITE_BACKEND_URI;

  const handleFileChange = async(event)=>{
    console.log(event.target);
    setLoading(true);

    const file = event.target.files[0];
    if(!file){
      return;
    }

    try {
        const formData = new FormData();
        formData.append("resume",file);

        const response = await axios.post(`${BACKEND_URI}/parse-resume`,formData,{
          headers:{
            "Content-Type":"multipart/form-data"
          }
        });

        console.log(response?.data?.data)

        onAutoFill(response?.data?.data);
    } catch (error) {
        console.error(error);
        alert("Error parsing resume!");
    }

    setLoading(false);
  }
  return (
   <div className="mb-4">
    <label >Upload Resume</label>
    <input 
      type="file"
      accept=".pdf"
      onChange={handleFileChange}
      className="border p-2 rounded w-full"
      
      />
      
      {loading && <p className="text-blue-500 mt-2">Extracting data...</p>}

   </div>
  )
}

export default ResumeUpload