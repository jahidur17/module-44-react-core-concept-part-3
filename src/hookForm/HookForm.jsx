import React from 'react';
import useInputField from '../hooks/useInputField';

const HookForm = () => {


    const [name, onChangeName] = useInputField("")
    const [email, emailOnChange] = useInputField("");
    const [password, setPassword] = useInputField("")
    const handleSubmit = e =>{
        e.preventDefault()
        console.log("submit", name, email, password)
    }

    return (
        <div>
            <form onSubmit={handleSubmit}>
                <input type="text" defaultValue={name} onChange={onChangeName} placeholder='name' />
                <br />
                <input type="email" defaultValue={email} onChange={emailOnChange} name="" id="" />
                <br />
                <input type="password" defaultValue={password} onChange={setPassword} name="" id="" />
                <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default HookForm;