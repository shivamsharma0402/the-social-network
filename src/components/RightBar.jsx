import ProfileSuggested from './profile-suggested'
let profiles = [
    {
        name: "Shivam Sharma",
        image: "../assets/profImage.png"
    },
    {
        name: "Shivam Sharma",
        image: "../assets/profImage.png"
    },
]


export default function RightBar(){
    return (<>
        <div className="bg-stone-800 h-screen w-1/4 sticky top-16">
            <p className="mt-[10rem] mb-4 text-stone-200 text-xl font-semibold">Suggestions</p>
                <ul className="pt-3 flex flex-col items-center px-2 uppercase font-semibold text-lg text-stone-200 w-full">
                    {profiles.map(profile => {
                        return (<li className="w-full">
                            <ProfileSuggested name={profile.name} imagePath={profile.image}/>
                    </li>)
                    })}
                </ul>
        </div>
    </>)
}
