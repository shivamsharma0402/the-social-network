import profImage from '../assets/profImage.png'


export default function ProfileSuggested({ name, image }){
    return (<div className="gap-1 px-6 flex bg-stone-900 w-full justify-center items-center mb-2">
                <div className="w-16 h-16 rounded-full overflow-hidden">
                    <img src={profImage} alt="imgg not uploaded" />
                </div>
                <div className="w-full flex flex-col items-center my-4">
                    <p>{name}</p>
                    <button className="bg-blue-500 mt-2 px-2 py-1 w-3/5 text-sm rounded-xl">Follow</button>
                </div>
            </div>)
}