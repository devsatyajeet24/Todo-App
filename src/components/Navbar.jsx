

function Navbar(){
    return (
        <nav className="flex justify-between bg-amber-200 text--500 py-4">
             <div className="mx-2 logo text-2xl font-bold">iTask</div>
             <ul className="flex gap-4 mx-3">
                
                <li className="cursor-pointer hover:font-bold hover:text-blue-400 transition-all duration-100">Home</li>
                <li className=" cursor-pointer hover:font-bold transition-all hover:text-blue-400 duration-100">About</li>
      
             </ul>
        </nav>
    )
}
export default Navbar;