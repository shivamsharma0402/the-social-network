import postImage from "../assets/profImage.png"
import { FaRegHeart } from "react-icons/fa6";
import { FaRegComments } from "react-icons/fa";
import { FaRegShareSquare } from "react-icons/fa";
import { BiRepost } from "react-icons/bi";

export default function FeedPost({showDetails, author_name}) {
  return (
    <div onClick={showDetails} className="bg-green-100 h-96 m-5 border-black rounded-lg flex flex-col shadow-lg">
    {/* Profile */}
      {/* Image */}
    <div className="relative h-4/6 overflow-hidden m-2 rounded-lg">
        <img src={postImage} alt="" className="h-full w-full object-contain bg-slate-200" />
        <div className="absolute top-3 left-3 flex items-center gap-2 shadow-lg  opacity-1 rounded-md">
            <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-white bg-white">
                <img src={postImage} alt="icon" className="h-full w-full object-cover" />
            </div>
            <h3 className="font-bold text-blue-800">{author_name}</h3>
            {/* <h4 className="text-sm">1st Jan</h4> */}
        </div>
    </div>

      {/* Content + Footer wrapper */}
      <div className="flex flex-col flex-1">
        
        {/* Text */}
        <h3 className="mb-2 px-2">
          Out in Khatu Shyam Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Qui, laborum accusamus. Dolores rerum accusamus ea!
        </h3>

        {/* Footer Icons */}
        <div className="mt-auto border-t px-2 py-2 rounded flex justify-between items-center bg-stone-800 text-stone-50 text-2xl">
            <div className="flex items-center gap-1">
                <FaRegHeart /><span className="text-sm">212</span>
            </div>
            <div className="flex items-center gap-1">
                <FaRegComments /><span className="text-sm">212</span>
            </div>
            <div className="flex items-center gap-1">
                <BiRepost /><span className="text-sm">212</span>
            </div>
            <div className="flex items-center gap-1">
                <FaRegShareSquare /><span className="text-sm">212</span>
            </div>
        </div>
      </div>
    </div>
  );
}
