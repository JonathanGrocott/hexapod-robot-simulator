"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Dimentions from "./dimentions";
import WalkConfig from "./walk";
import InverseK from "./inversek";
import LegPatterns from "./patterns";

export default function Settings() {
  return (
    <div className="fixed right-0 inset-y-0 border-l border-l-zinc-800 pt-14 w-80">
      <div className="px-2 pb-2 pt-4">
        <Tabs defaultValue="walk">
          <TabsList className='w-full' >
            <TabsTrigger value="walk">Walk</TabsTrigger>
            <TabsTrigger value="dimentions">Dimentions</TabsTrigger>
            <TabsTrigger value="ik">Inverse K</TabsTrigger>
            <TabsTrigger value="patterns">Patterns</TabsTrigger>
          </TabsList>

          <div className="p-2 border border-zinc-800 mt-3 rounded-md pb-4"> 
            
            
          <TabsContent value="walk">
            <WalkConfig />
          </TabsContent>
          <TabsContent value="dimentions">
            <Dimentions />
          </TabsContent>
          <TabsContent value="ik">
            <InverseK />
          </TabsContent>
          <TabsContent value="patterns">
            <LegPatterns />
          </TabsContent>
            
             </div>
        </Tabs>
      </div>
    </div>
  );
}
