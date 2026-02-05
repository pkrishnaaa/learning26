import React from 'react'

export const MapDemo1 = () => {
    let cars = ["BMW","abcd","adbc","XYZ"]
  return (

    <div>
        <h1>Mapdemo1</h1>
     
     {
        cars.map((c) => {
            return <h1>{c}</h1>
        })
     }
     </div>
  )
}