import { BellIcon, CalendarIcon, FolderClosedIcon, HouseIcon, LayoutDashboardIcon, SettingsIcon, SlidersVerticalIcon, UserIcon } from "lucide-react";
import { Metadata } from "next";
import Settings from "./settings";
import Plot from "./plot";

export const metadata: Metadata = {
  title: 'Hexapod',
  description: '...',
}
 
export default function App() {
  

  return (
    <>
    <Sidebar/>
    <Settings/>
    <Nav/>
    <Plot/>
    </>
  )
}




function Sidebar(){
  return (
    <aside className="fixed left-0 inset-y-0 w-16 border-r border-r-zinc-800 bg-background pt-20 flex flex-col space-y-10 items-center text-zinc-400"> 
    
    <div className="border border-zinc-800 size-10 rounded-md grid place-items-center bg-zinc-800"><HouseIcon className="size-6 text-zinc-200"/> </div>
    <LayoutDashboardIcon className="size-6"/> 
    <SlidersVerticalIcon className="size-6"/>
    <CalendarIcon className="size-6"/>
    <FolderClosedIcon className="size-6"/>
    </aside>
  );
}


function Nav(){
  return (
    <header className='fixed inset-x-0 top-0 h-14 border-b border-b-zinc-800 bg-background flex iems-center justify-between px-4' >
<div className="inline-flex items-center text-xl font-bold uppercase tracking-widest">Hexapod</div>
<div className="inline-flex items-center space-x-4 ">
<SettingsIcon className="size-5"/>
<BellIcon className="size-4"/>
<div className="border border-zinc-800 size-9 rounded-full grid place-items-center ">
  <UserIcon className="size-5"/>
</div>

</div>



    </header>
  )
}