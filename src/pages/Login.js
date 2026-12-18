
import "./Login.css";
import girl from "../assets/bria-rmbg3-cutout.png";
import { FaFacebook } from "react-icons/fa";
import { AiFillGoogleCircle } from "react-icons/ai";
import { useNavigate } from "react-router-dom";
function Login() {
    const navigate = useNavigate();
    return (
        <section className="login">
            <div className="container">
                <div className="login-page">
                    <div className="login-box">

                        <div className="left-login">
                            <img src={girl} className="girl" alt="Postfolio character" />
                        </div>

                        <div className="right-login">
                            <h1>Log in</h1>
                            <p className="login-para1">
                                Hello, friend! I am Postfolio</p>
                               
                                <p className="login-para2">Your all-in-one content management platform.</p>
                        
                            <form className="form">
                                <input type="email" className="email" placeholder="Email"></input>
                                 <input type="password" className="password" placeholder="Password"></input>
                            <button className="start" onClick={()=>{navigate('/dashboard')}}>Let's start</button>
                            </form>
                            <div className="icons">
                            <FaFacebook className="fb" />
                            <AiFillGoogleCircle className="google"/>
                            </div>
                            <p className="acc">Don't have an account? <a href="#" className="signup">Sign up.</a></p>

        
                        </div>

                    </div>
                </div>
            </div>
        </section>
    );
}

export default Login;
