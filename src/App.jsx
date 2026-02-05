import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
//import { Headercomponent } from './component/Headercomponent';
//import { Footercomponent } from './component/Footercomponent';
//import {Contentcomponent} from './component/contentcomponent';
import { MapDemo1} from './component/MapDemo1';
import { MapDemo2 } from './component/MapDemo2';
import { MapDemo3 } from './component/MapDemo3';
import { MapDemo4 } from './component/MapDemo4';
import { MapDemo5 } from './component/MapDemo5';
import { Route, Routes } from 'react-router-dom';
import { NetflixHome } from './component/NetflixHome';
import { Navbar } from './component/Navbar';
import { NetflixMovies } from './component/NetflixMovies';
import { NetflixShows } from './component/NetflixShows';
import { HomeComponent } from './component/HomeComponent';
import { About } from './component/About';
import { Contact } from './component/Contact';
import { NetflixSeries } from './component/NetflixSeries';
import { ErrorNotFound } from './component/ErrorNotFound';
import { Watch } from './component/Watch';
import { NetflixSports } from './component/NetflixSports';
import { TeamDetail } from './component/TeamDetail';
//import './App.css'

function App() {
 

  return (
    <div>
      <Navbar></Navbar>
      <Routes>
        <Route path="/netflixHome" element={<NetflixHome/>}> </Route>
        <Route path="/netflixMovies" element={<NetflixMovies/>}> </Route>
        <Route path="/netflixShows" element={<NetflixShows/>}> </Route>
        <Route path="/About" element={<About/>}> </Route>
        <Route path="/Contact" element={<Contact/>}> </Route>
        <Route path="HomeComponent" element={<HomeComponent/>}> </Route>
        <Route path="/netflixSeries" element={<NetflixSeries/>}> </Route>
        <Route path="/ErrorNotFound" element={<ErrorNotFound/>}> </Route>
        <Route path="/Watch" element={<Watch/>}> </Route>
        <Route path="/netflixSports" element={<NetflixSports/>}> </Route>
         <Route path="/TeamDetail" element={<TeamDetail/>}> </Route>
      </Routes>

   </div>
  )
}

export default App
