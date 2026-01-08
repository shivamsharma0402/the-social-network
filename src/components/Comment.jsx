import postImage from "../assets/profImage.png"
import { FaRegHeart } from "react-icons/fa6";


export default function Comment(){
    return (<div className="flex rounded-md items-center mx-2 my-5 justify-around">
                <div className="flex items-center w-full">
                    <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-white">
                        <img src={postImage} alt="icon" className="h-full w-full object-cover" />
                    </div>
                    <h3 className="font-bold text-blue-800 text-sm mx-2">Shivam Sharma</h3><span className="text-sm">this is a smart guy.</span>
                </div>
                <div className="mr-5"><FaRegHeart /></div>

            </div>)
}