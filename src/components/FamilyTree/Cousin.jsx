import React from 'react';
import Special from './Special';
import Friend from './Friend';

const Cousin = ({ name, asset }) => {
  return (
    <div>
      <h2>{name}</h2>
      {name === "toma" && <Special asset={asset}></Special>}
      {
        name==="ratri" && <Friend></Friend>
      }
    </div>
  );
};

export default Cousin;