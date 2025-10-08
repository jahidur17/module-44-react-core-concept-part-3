import React, { useContext } from 'react';
import { MoneyContext } from './FamilyTree';

const  Friend = () => {


    const [money, setMoney] = useContext(MoneyContext);

    return (
        <div>
            <h2>Friend</h2>
            <p>family got: {money}</p>
        </div>
    );
};

export default Friend;