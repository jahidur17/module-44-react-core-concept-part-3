import React from 'react';

const FormAction = () => {

    const handleFormAction = (FormData) => {
        console.log(FormData.get("name"));
        console.log(FormData.get("email"));
    }


    return (
        <div>
            <form action={handleFormAction}>
                <input type="text" placeholder='name' />
                <br />
                <input type="email" placeholder='email' name="name" id="" />
                <br />
                <input type="submit" name='email' value="submit" />
            </form>
        </div>
    );
};

export default FormAction;