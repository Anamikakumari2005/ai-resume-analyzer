import React, { useContext } from 'react'
// import style from './SideBar.css';
import { Link,useLocation,useNavigate } from 'react-router-dom';
import { AuthContext } from '../../utils/AuthContext';
const SideBar = () => {

  const location = useLocation();
  const navigate = useNavigate();
  const {isLogin, setLogin, userInfo, setUserInfo} = useContext(AuthContext);
  const handlelogout = () => {
    localStorage.clear();
    setLogin(false);
    setUserInfo(null);
    navigate('/');
  }
  return (
    <div className="w-full md:w-64 bg-blue-900 text-white 
                flex md:flex-col justify-around md:justify-start 
                items-center p-4 space-y-0 md:space-y-4">
      <div className='flex mt-13 flex-col gap-4'>
       <div className='font-bold text-7xl ml-15'>📄</div>
        <div className='font-bold text-white text-3xl ml-13'>Resume Screening</div>
        

        <Link to={'/'} className='ml-2 font-bold text-2xl mt-20 cursor-pointer'>
  <div className='text-white bg-blue-700 rounded-2xl pt-3 mb-2 pl-3 pb-2 hover:bg-blue-500 transition-all duration-300'>
    Dashboard
  </div>
</Link>

<Link to={'/history'} className='ml-2 font-bold text-2xl mt-2 cursor-pointer'>
  <div className='text-white bg-blue-700 rounded-2xl pt-3 mb-2 pl-3 pb-2 hover:bg-blue-500 transition-all duration-300'>
    History
  </div>
</Link>

{
  userInfo?.role==='admin' && <Link to={'/admin'} className='ml-2 font-bold text-2xl mt-2 cursor-pointer'>
  <div className='text-white bg-blue-700 rounded-2xl pt-3 mb-2 pl-3 pb-2 hover:bg-blue-500 transition-all duration-300'>
    Admin
  </div>
</Link>
}

  <div onClick={handlelogout} className='ml-2 font-bold text-2xl mt-2 cursor-pointer text-white bg-blue-700 rounded-2xl pt-3 mb-2 pl-3 pb-2 hover:bg-blue-500 transition-all duration-300'>
    Logout
  </div>
      </div>
    </div>
  )
}

export default SideBar
