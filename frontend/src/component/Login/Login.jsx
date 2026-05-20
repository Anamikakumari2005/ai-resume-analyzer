import React from "react";
import { auth, provider } from "../../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import { useContext } from "react";
import { AuthContext } from "../../utils/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "../../utils/axios";
// import withAuthHOC from "../../utils/HOC/withAuthHOC";
const Login = () => {
  const { isLogin, setLogin, userInfo, setUserInfo } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      console.log(user);
      const userData = {
        name: user.displayName,
        email: user.email,
        photoURL: user.photoURL,
      };

      await axios.post('/api/user', userData).then((response) => {
        setUserInfo(response.data.user);
        localStorage.setItem("userInfo", JSON.stringify(response.data.user));
      }).catch((error) => {
        console.error("Error saving user data to backend", error);
      });

      setLogin(true);
      localStorage.setItem("isLogin", "true");
      navigate('/dashboard');
    } catch (error) {
      console.error("Error signing in with Google", error);
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-blue-200 relative px-4">
      
      {/* Blur Background Layer */}
      <div className="absolute inset-0 backdrop-blur-md bg-blue-600/40"></div>

      {/* Login Box */}
      <div className="relative bg-white/30 backdrop-blur-lg p-6 sm:p-8 rounded-2xl shadow-2xl 
                      w-full max-w-sm border border-white/20">
        
        <h2 className="text-xl sm:text-2xl font-bold text-center mb-6 text-white">
          Login
        </h2>

        <div>
          {/* login with google */}
          <button onClick={handleLogin} className="w-full flex items-center justify-center gap-3 
                             bg-white/90 text-gray-700 font-semibold 
                             py-2 sm:py-3 rounded-lg shadow-md 
                             hover:bg-white transition-colors duration-300">
            
            <img 
              src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/53/Google_%22G%22_Logo.svg/512px-Google_%22G%22_Logo.svg.png" 
              alt="Google Logo" 
              className="w-5 h-5 sm:w-6 sm:h-6"
            />
            
            <span  className="text-sm sm:text-base cursor-pointer">
              Login with Google
            </span>

          </button>
        </div>

      </div>

    </div>
  );
};

// export default withAuthHOC(Login);
export default Login;