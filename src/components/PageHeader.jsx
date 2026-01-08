export default function PageHeader({headingText}){
    return (
        <div className="sticky top-16 h-12 w-full bg-stone-500 text-stone-50 flex items-center z-[9999]">
            <h3 className="text-xl ml-16 font-semibold">{headingText}</h3>
        </div>
    )
}