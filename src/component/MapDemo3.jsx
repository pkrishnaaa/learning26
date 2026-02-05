import React from 'react'

export const MapDemo3 = () => {
    var students = [
        {id:1,name:"KDP",age:23,marks:74,city:"ahmd",gender:"female"},
        {id:1,name:"Hardik",age:23,marks:89,city:"rajkot",gender:"male"},
        {id:1,name:"XYZ",age:23,marks:67,city:"vadodara",gender:"male"}
    ]
  return (
    <div style={{textalign:"center"}}>
        <h1>MapDemo3</h1>
        <table border="2">
            <thead>
                <tr>
                    <th>ID</th>
                    <th>NAME</th>
                    <th>AGE</th>
                    <th>MARKS</th>
                    <th>CITY</th>
                    <th>GENDER</th>
                </tr>
            </thead>
            <tbody>
                {
                    students.map((st)=>{
                        return <tr>
                            <td>{st.id}</td>
                            <td>{st.name}</td>
                            <td>{st.age}</td>
                            <td>{st.marks}</td>
                            <td>{st.city}</td>
                            <td>{st.gender}</td>
                        </tr>
                    }) 
                }
            </tbody>
        </table>
    </div>
  )
}