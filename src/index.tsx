
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Intro from './components/intro/Intro';

import Resume from './components/resume/Resume';
import Projects from "./components/projects/Projects";
import About from "./components/about/About";


const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);
root.render(
  <BrowserRouter>
  <Routes>
    <Route path='/' element={<App/>}>
     <Route path='/' element={<Intro/>}/>
     <Route path='resume' element={<Resume/>}/>
     <Route path='about' element={<About/>}/>
     <Route path='projects' element={<Projects/>}/>
    </Route>
  </Routes>
  </BrowserRouter>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
