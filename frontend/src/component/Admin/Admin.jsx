import React, { useState, useEffect } from 'react'
import withAuthHOC from '../../utils/HOC/withAuthHOC';
import axios from '../../utils/axios'
import { AuthContext } from '../../utils/AuthContext';

const Admin = () => {

  const [data, setData] = useState([])
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const fetchAllData = async () => {
      setLoader(true);
      try {
        const result = await axios.get("/api/resume/get");
        console.log("All data:", result.data.resumes);
        setData(result.data.resumes);
      } catch (error) {
        alert("Error fetching data");
      } finally {
        setLoader(false);
      }
    }

    fetchAllData()
  }, [])

  return (
    <div className="w-[65%] h-fit grid ml-12 grid-cols-3 gap-10">
      {
        data.map((item, index) => {
          return (
            <div key={index} className="bg-white rounded-2xl shadow-md p-6 mt-10 overflow-scroll">
              <h2 className="font-semibold mb-4 text-center font-bold text-lg">Result</h2>
              <h3 className="font-bold text-lg text-center">{item.score}%</h3>
              <div>
                <h4 className='font-bold text-xl'>{item.resume_name}</h4>
                <p className="text-sm break-words">{item.feedback}</p>
                <p className='text-sm text-gray-500'>{new Date(item.createdAt).toLocaleString()}</p>
              </div>
            </div>
          )
        })
      }
    </div>
  )
}

export default withAuthHOC(Admin);