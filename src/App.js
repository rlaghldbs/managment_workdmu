

import Header from './Header';
import Sidebar from './Sidebar';

import Login from './Login';
import DashBoard from './DashBoard';



const login=true;
let display;

if(!login)  display= <Login />;
else  {display=<div> <Header/>
  <div className="flex">
        <Sidebar />
      <DashBoard />
  
      </div></div>
}
export default function App() {


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      
      {display}
 
    </div>
    
  );
}