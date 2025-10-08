import React, { use } from 'react';
import Cousin from './Cousin';
import { MoneyContext } from './FamilyTree';

const Aunt = ({ asset }) => {

    const [money, setMoney] = use(MoneyContext);

    const handleAddMoney = () =>{
        setMoney(money + 5000);
    }
  return (
    <div>
      <h2>aunt</h2>
      <section className="flex">
        <Cousin asset={asset} name="toma"></Cousin>
        <Cousin name="ratri"></Cousin>
        <button onClick={handleAddMoney}>add 5000 tk</button>
      </section>
    </div>
  );
};

export default Aunt;