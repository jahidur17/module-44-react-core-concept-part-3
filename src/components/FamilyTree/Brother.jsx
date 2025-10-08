import React, { use } from 'react';
import { MoneyContext } from './FamilyTree';

const Brother = () => {

    const [money, setMoney] = use(MoneyContext);
    return (
        <div>
            <h2>brother</h2>
            <button onClick={() => setMoney(money + 1000)}>add 1000 tk</button>
        </div>
    );
};

export default Brother;