import React, { useState } from 'react';

const ControlledFiled = () => {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");




    const handleSubmit = (e) =>{
         e.preventDefault();
         console.log(name,email, password)
         if(password.length < 6 ){
            setError("6 character or  longer password needed")
         }
         else{
            setError("")
         }

    }

    const handleNameChange = e =>{
        setName(e.target.value);
    }
     
    const handleEmailChange = e =>{
        setEmail(e.target.value);
    }

    const handlePasswordOnChange = e =>{
        console.log(e.target.value);
        setPassword(e.target.value);

        if(password.length < 6){
            setError("password must be 6 characters or longer./")
        }
        else{
            setError ('')
        }
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text"onChange={handleNameChange} defaultValue={name} placeholder='name' />
                <br />
                <input type="email" defaultValue={email} onChange={handleEmailChange} name="email" placeholder='your email' required  />
                <br />
                <input type="password" name="password" onChange={handlePasswordOnChange} defaultValue={password} placeholder='your password' required  />
                <br />
                <input type="submit" value="submit" />
            </form>
            <p  style={{color: 'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledFiled;