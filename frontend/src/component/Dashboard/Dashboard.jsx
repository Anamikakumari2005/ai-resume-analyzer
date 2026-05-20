import React from 'react'
import withAuthHOC from '../../utils/HOC/withAuthHOC';
import { useState, useEffect } from 'react';
import axios from '../../utils/axios'
import { useContext } from 'react';
import { AuthContext } from '../../utils/AuthContext';


const Dashboard = () => {
  const [result, setResult] = useState(null)
  const [uploadFiletext, setUploadFiletext] = useState("Upload your resume")
  const [loading, setLoading] = useState(false)
  const [resumeFile, setResumeFile] = useState(null)
  const [jobDesc, setJobDesc] = useState("")
  const {userInfo} = useContext(AuthContext);

  const handleOnChangeFile = (e) => {
    console.log(e)   // undefined aana chahiye
  
  setResumeFile(e.target.files[0])
  setUploadFiletext(e.target.files[0].name)
} 

  const handleUpload = async()=>{
    setResult(null)
    if(!jobDesc || !resumeFile){
      alert("please fill job Description & Uploaded Resume")
      return ;
    }
    const formData = new FormData();
    formData.append("resume", resumeFile);
    formData.append("job_desc", jobDesc);
    formData.append("user",userInfo._id);
    setLoading(true);
     try {
      const result = await axios.post('/api/resume/addResume', formData);
      setResult(result.data.data)
      console.log(result);
     } catch (error) {
      console.error(error);
     }finally{
      setLoading(false);
     }
  }
  return (
    <div className="flex w-full bg-gray-100 min-h-screen p-6 gap-6">

      {/* LEFT SIDE */}
      <div className="w-[70%] bg-white rounded-2xl shadow-md p-6">

        <h3 className="text-gray-500 font-semibold">
          Smart Resume Screening
        </h3>

        <h1 className="text-3xl font-bold mb-4">
          Resume Match Score
        </h1>

        {/* Instructions */}
        <div className="bg-gray-100 p-4 rounded-xl mb-4">
          <p className="text-sm">
            🔔 <b>Important Instructions:</b><br />
            • Please paste the complete job description before submitting.<br />
            • Only PDF (.pdf) resumes are accepted.
          </p>
        </div>

        {/* Upload Section */}
        <div className="flex items-center gap-4 mb-4">
          <input
            type="file"
            className="bg-gray-100 p-3 rounded-xl w-full" onChange={handleOnChangeFile}
          />

          <button className="bg-gradient-to-r bg-blue-500 text-white px-6 py-2 rounded-full shadow-md " >
            {uploadFiletext} 
          </button>
        </div>

        {/* Textarea + Analyze */}
        <div className="flex gap-6 items-center">

          <textarea value={jobDesc} onChange={(e)=>setJobDesc(e.target.value)}
            placeholder="Paste Your Job Description"
            className="w-full h-40 border-2 border-gray-300 rounded-xl p-3"
          />

          <button className="w-32 h-32 rounded-full bg-gradient-to-r  bg-blue-500 text-white font-bold text-lg shadow-lg hover:scale-105 transition-all duration-300" onClick={handleUpload}>
            Analyze
          </button>

        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="w-[30%]">

        <div className="bg-white rounded-2xl shadow-md p-6 text-center">
          <h2 className="font-semibold mb-4" >Analyze With AI</h2>

          <img
            src={userInfo?.photoUrl}
            alt="profile"
            className="w-24 h-24 rounded-full mx-auto mb-3"
          />

          <h3 className="font-bold text-lg">
            {userInfo?.name}
          </h3>
        </div>
        {

       result && <div className="bg-white rounded-2xl shadow-md p-6  mt-10">
          <h2 className="font-semibold mb-4 text-center font-bold text-lg">Result</h2>

          
          <h3 className="font-bold text-lg text-center">
            {result?.score}%
          </h3>
          <div className='pl-0'>
            <h4 className='font-bold text-xl'>Feedback</h4>
            <p>{result?.feedback}</p>
          </div>
        </div>
}

      </div>

    </div>
  )
}

export default withAuthHOC(Dashboard);