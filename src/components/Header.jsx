import { useState } from 'react';
import appLogo from '../assets/app_logo.png'
import profImage from '../assets/profImage.png'
import { SlOptionsVertical } from "react-icons/sl";

export default function Header() {
    const [open, setOpen] = useState(false);

    return (
        <header className="sticky top-0 h-16 w-screen bg-stone-700 flex items-center z-[9999]">
        <div className="flex ml-20 mr-10 w-1/4 gap-5 items-center">
          <div className="w-12 h-12 rounded-full overflow-hidden">
              <img src={appLogo} alt="imgg not uploaded" />
          </div>
          <h2 className="font-bold text-2xl text-stone-200">The Social Network</h2>
        </div>
        <div className="w-full flex flex-row-reverse mr-20 relative">
          <button onClick={() => setOpen(!open)} className="text-stone-50 text-xl flex items-center hover:bg-stone-600 px-3 py-1 rounded-xl border">
            <div className="w-10 h-10 rounded-full overflow-hidden mr-3">
                <img src={profImage} alt="imgg not uploaded" />
            </div>
            <SlOptionsVertical />
          </button>
          {open && (
            <div className="absolute right-0 mt-12 w-40 bg-white border rounded-md shadow-lg">
              <button onClick={() => setOpen(!open)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Profile
              </button>
              <button onClick={() => setOpen(!open)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Settings
              </button>
              <button onClick={() => setOpen(!open)} className="block w-full text-left px-4 py-2 hover:bg-gray-100">
                Logout
              </button>
            </div>
        )}
        </div>
      </header>
    )
}