import { Routes, Route } from "react-router-dom";
import { Header } from "./components/Header";
import { Profilecard } from "./components/Profilecard";
import { Footer } from "./components/Footer";
import { Mybutton } from "./components/Mybutton";
import BMI from "./pages/BMI";
import { Sidebar } from "./components/Sidebar";
import Age from "./pages/Age";
import HeightWeight from "./pages/HeightWeight";

export default function App()
{
  return (
    <div className="min-h-screen flex flex-col">
      {/* ชื่อ Application */}
      <header className="bg-green-300 text-black p-4" >
        <h1>Character Base</h1>
        </header>
      
      <div className="flex flex-1">
          <Sidebar/>
        {/* เมนูด้านข้าง */}
        {/* หน้าจอหลัก */}
        <main className="flex-1 w-screen p-6 bg-white">
          <Routes>
             <Route path="/" element={<BMI />} />
               <Route path="/heightweight" element={<HeightWeight />} />
                 <Route path="/age" element={<Age />} />
          </Routes>
        </main>
      </div>
      <Footer company={"ANT DPU"}/>
    </div>
    
  );
}