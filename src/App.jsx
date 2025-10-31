import './App.css';
import { Route, Routes } from 'react-router-dom';
import MainPage from './pages/MainPage';
import Gow2005 from './pages/Gow2005';
import GoW2008 from './pages/Gow2008';
import Gow2010 from './pages/Gow2010';
import Gow2018 from './pages/Gow2018';
import Gow2022 from './pages/Gow2022';

function App() {
  

  return (
    <>
      <Routes>
        <Route path='/' element={<MainPage />} />
        <Route path='/info/GoW2005' element={<Gow2005 />} />
        <Route path='/info/GoW2008' element={<GoW2008 />} />
        <Route path='/info/GoW2010' element={<Gow2010 />} />
        <Route path='/info/GoW2018' element={<Gow2018 />} />
        <Route path='/info/GoW2022' element={<Gow2022 />} />
      </Routes>
    </>
  )
}

export default App
