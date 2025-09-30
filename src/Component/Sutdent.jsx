import React, { use } from 'react';
import { Bar, BarChart, XAxis, YAxis } from 'recharts';

const Sutdent = ({subjactPromice}) => {
    const resultpromice = use(subjactPromice);
    let resultData = (resultpromice.data);
    // console.log(resultData);

    // data proching 
    const StudentsData = resultData.map(studentData => {
        const student = {
          name: studentData.name,
          Physics: studentData.marks.Physics,
          Chemistry : studentData.marks.Chemistry,
          Math : studentData.marks.Math
        };
        return student;
    });


    // console.log(StudentsData);
    return (
      <div>
        <BarChart
          width={900}
          height={300}
          data={StudentsData}
          margin={{
            top: 20,
            right: 30,
            left: 20,
            bottom: 5,
          }}
        >
          <XAxis dataKey="name"></XAxis>
          <YAxis></YAxis>
          <Bar dataKey="Physics" fill='green'></Bar>
          <Bar dataKey="Chemistry" fill='blue'></Bar>
          <Bar dataKey="Math" fill='orange'></Bar>
        </BarChart>
      </div>
    );
};

export default Sutdent;