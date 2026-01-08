import postImage from "../assets/profImage.png"
import { FaRegHeart } from "react-icons/fa6";
import { FaRegComments } from "react-icons/fa";
import { FaRegShareSquare } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";
import Comment from "../components/Comment";

export default function PostDetails(){
    return (<div className="flex h-full">
                <div className="bg-green-100 w-1/2 rounded-lg flex flex-col sticky top-0 shadow-lg">
                    <div className="relative h-full overflow-hidden rounded-lg">
                        <img src={postImage} alt="" className="h-full w-full object-contain bg-slate-200" />
                        <div className="absolute top-3 left-3 flex items-center gap-2 shadow-lg  opacity-1 rounded-md">
                            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-white">
                                <img src={postImage} alt="icon" className="h-full w-full object-cover" />
                            </div>
                            <h3 className="font-bold text-blue-800">Shivam Sharma</h3>
                        </div>
                    </div>

                    {/* Footer Icons */}
                    <div className="mt-auto border-t px-2 py-2 rounded flex justify-between items-center bg-stone-800 text-stone-50 text-2xl">
                        <div className="flex items-center gap-1 ml-5">
                            <FaRegHeart /><span className="text-sm">212</span>
                        </div>
                        <div className="flex items-center gap-1">
                            <BiRepost /><span className="text-sm">212</span>
                        </div>
                        <div className="flex items-center gap-1 mr-5">
                            <FaRegShareSquare /><span className="text-sm">212</span>
                        </div>
                    </div>
                </div>
                <div className="w-1/2 border mx-5 h-full flex flex-col justify-around">
                    <div>
                        <h3 className="font-bold text-lg">Comments</h3>
                        <div className="h-5/6">
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                            <Comment />
                        </div>
                    </div>
                    <div className="h-10 bg-stone-400 sticky bottom-0 border border-black rounded-sm">
                        <input type="text" className="h-full w-full" placeholder="Add your comment..."/>
                    </div>
                </div>
            </div>)
}