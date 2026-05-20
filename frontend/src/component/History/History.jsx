import React, { use } from 'react'
// import withAuthHOC from "../utils/HOC/withAuthHOC";
import { useState,useEffect } from 'react'
import axios  from '../../utils/axios'
import { useContext } from 'react';
import { AuthContext } from '../../utils/AuthContext';

const History = () => {
  const [data, setData] = useState([])
  const [loader, setLoader] = useState(false);

  const {userInfo} = useContext(AuthContext);

  useEffect(() => {

    const fetchUserData = async () => {
      setLoader(true);
      try {
        const response = await axios.get(`/api/resume/get/${userInfo?._id}`);
        console.log("Response data:", response.data.resumes);
        setData(response.data.resumes);
      } catch (error) {
        console.error('Error fetching user data:', error);
      } finally {
        setLoader(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <div className="grid grid-cols-3 gap-6 w-[90%] mx-auto mt-10">
      {data.map((item) => (
        <div key={item._id} className="bg-white rounded-2xl shadow-md p-6">
          <h2 className="font-semibold mb-4 text-center font-bold text-lg">Result</h2>
          <h3 className="font-bold text-lg text-center">{item.score}%</h3>
          <div>
            <h4 className='font-bold text-xl'>{item.resume_name}</h4>
            <p className="text-sm break-words">{item.feedback}</p>
            <p className='text-sm text-gray-500'>{new Date(item.createdAt).toLocaleString()}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

// export default withAuthHOC(History);
export default History;
