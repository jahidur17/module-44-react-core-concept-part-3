import React, { useState } from 'react';
import Grandpa from './Grandpa';
import './familyTree.css'
import { createContext } from 'react';


export const AssetContext = createContext('')
export const MoneyContext = createContext(0);

const FamilyTree = () => {


    const [money, setMoney] = useState(0)


    const asset = "diamond";
    const newAsset = 'gold'


    return (
      <div className="family-tree">
        <h2>family tree</h2>
        <h4>total family money: {money}</h4>
        <MoneyContext value={[money, setMoney]}>
          <AssetContext.Provider value={newAsset}>
            <Grandpa asset={asset}></Grandpa>
          </AssetContext.Provider>
        </MoneyContext>
      </div>
    );
};

export default FamilyTree;