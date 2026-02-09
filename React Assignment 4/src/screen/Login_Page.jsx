import React, { useState } from 'react';
import { Container } from 'react-bootstrap';
import Input_fields from '../components/Input_fields/Input_fields.jsx';
import styles from './Login_Page.module.css';

const Login_Page = () => {

    const [login_screen, setLoginScreen] = useState(true);

    const changeScreen = () => {
        setLoginScreen(!login_screen);
    }
    return (

        login_screen === true ? (
            <div className={styles.mainContainer}>
                <div className={styles.leftContainer}>
                    <div>
                        <h1>Welcome</h1>
                    </div>
                    <div className='d-flex flex-column'>
                        <span>Create Your Account</span>
                        <span>For Free</span>
                    </div>
                    <div>
                        <div className={styles.buttonContainer}>
                            <button onClick={changeScreen} >Sign Up</button>
                        </div>
                    </div>
                </div>
                <div className={styles.rightContainer}>
                    <div>
                        <h1>Login</h1>
                    </div>
                    <div>
                        <span>Username/Email-Address <span className={styles.indicator}>*</span></span>
                        <div>
                            <Input_fields value='text' placeholderValue='Enter Your Username' />
                        </div>
                    </div>
                    <div>
                        <span>Password <span  className={styles.indicator}>*</span></span>
                        <div>
                            <Input_fields value='password' placeholderValue='Enter Your Password' />
                        </div>
                    </div>
                    <div>
                        <div className={styles.buttonContainer}>
                            <button >Sign In</button>
                        </div>
                    </div>
                    <div className={styles.forgotPassword}>
                        <a href="#"><span>Forgot Password?</span></a>
                    </div>
                </div>
            </div>
        ) : (
            <div className={styles.mainContainer}>
                <div className={styles.leftContainer}>
                    <div>
                        <h1>Welcome</h1>
                    </div>
                    <div className='d-flex flex-column'>
                        <span>Already Has An Account</span>
                        <span>Click Below</span>
                    </div>
                    <div>
                        <div className={styles.buttonContainer}>
                            <button onClick={changeScreen} >Sign In</button>
                        </div>
                    </div>
                </div>
                <div style={{padding: '70px 0 0 50px'}} className={styles.rightContainer}>
                    <div>
                        <h1>Sign Up</h1>
                    </div>
                    <div>
                        <span>Username <span className={styles.indicator}>*</span></span>
                        <div>
                            <Input_fields value='text' placeholderValue='Enter Your Username' />
                        </div>
                    </div>
                    <div>
                        <span>Email-Address <span className={styles.indicator}>*</span></span>
                        <div>
                            <Input_fields value='email' placeholderValue='Enter Your Email' />
                        </div>
                    </div>
                    <div>
                        <span>Password <span  className={styles.indicator}>*</span></span>
                        <div>
                            <Input_fields value='password' placeholderValue='Enter Your Password' />
                        </div>
                    </div>
                    <div>
                        <div className={styles.buttonContainer}>
                            <button >Sign Up</button>
                        </div>
                    </div>
                    
                </div>
            </div>
        )
            
        
            
        
    )
}

export default Login_Page;