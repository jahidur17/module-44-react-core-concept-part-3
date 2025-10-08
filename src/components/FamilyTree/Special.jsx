import React, { useContext } from 'react';
import { AssetContext } from './FamilyTree';

const Special = ({ name, asset }) => {
    const newAsset = useContext(AssetContext);
    // console.log("new asset", newAsset);
  return (
    <div>
      <h1>special: {name}</h1>
      <p>asset: {asset}</p>
      <p>new asset: {newAsset}</p>
    </div>
  );
};

export default Special;