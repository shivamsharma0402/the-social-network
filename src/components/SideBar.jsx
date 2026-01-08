import { IoHomeSharp } from "react-icons/io5";
import { MdOutlineTravelExplore } from "react-icons/md";
import { TiMessages } from "react-icons/ti";
import { CgProfile } from "react-icons/cg";


export default function SideBar(){
    return (<>
        <div className="bg-stone-800 w-1/4 h-screen sticky top-16">
                <ul className="pt-10 flex flex-col items-center uppercase font-semibold text-lg text-stone-200 w-full">
                    <li className="mt-10 mb-4 px-5 py-2 rounded-md hover:bg-stone-600 hover:text-stone-50 w-5/6 flex items-center justify-center gap-2"><IoHomeSharp /><span>Home</span></li>
                    <li className="mb-4 px-5 py-2 rounded-md hover:bg-stone-600 hover:text-stone-50 w-5/6 flex items-center justify-center gap-2"><MdOutlineTravelExplore /><span>Explore</span></li>
                    <li className="mb-4 px-5 py-2 rounded-md hover:bg-stone-600 hover:text-stone-50 w-5/6 flex items-center justify-center gap-2"><TiMessages /><span>Messages</span></li>
                    <li className="mb-4 px-5 py-2 rounded-md hover:bg-stone-600 hover:text-stone-50 w-5/6 flex items-center justify-center gap-2"><CgProfile /><span>Profile</span></li>
                    <li className="mb-4 px-5 py-2 rounded-md hover:bg-stone-600 hover:text-stone-50 w-5/6">+ Create Post</li>
                </ul>
        </div>
    </>)
}