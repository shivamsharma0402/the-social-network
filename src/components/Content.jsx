import HomePage from "../pages/HomePage";
import RightBar from "./RightBar";
import SideBar from "./SideBar";


export default function Content(){
    return (<>
        <div className="flex h-screen">
            <SideBar/>
            <HomePage />
            <RightBar/>
        </div>
    </>)
}