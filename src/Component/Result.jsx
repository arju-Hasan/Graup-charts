import React, { use } from 'react';
import { Line, LineChart, XAxis, YAxis } from 'recharts';
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";





  
  const Result = ({ resultpromice }) => {
      const resultData = use(resultpromice);
//   console.log(resultData);

  return (
    
      <div className="mt-20">
        <LineChart width={800} height={400} data={resultData}>
          <XAxis dataKey={"name"}></XAxis>
          <YAxis></YAxis>
          <Line dataKey={"Math"} stroke="green"></Line>
          <Line dataKey={"Chemistry"} stroke="yellow"></Line>
          <Line dataKey={"Physics"} stroke="red"></Line>
        </LineChart>
      </div>
      
    
  );
};


export default Result;