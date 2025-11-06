/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import useMainStore from "@/stores/main";
import dynamic from "next/dynamic";

const PlotBase = dynamic(() => import("react-plotly.js"), { ssr: false });

export default function Plot() {

    const data = useMainStore((state)=>state.data)
    const layout = useMainStore((state)=>state.layout)


  
  return (
    <div className="h-screen w-screen overflow-hidden pt-14 pl-16 pr-80 pb-12">
      <div className="w-full h-full p-2">
        <div className="w-full h-full">
          <PlotBase
            data={data}
            layout={layout}
            style={{ width: "100%", height: "100%" }}
            useResizeHandler
            config={{ responsive: true }}
            onRelayout={(v)=>{
                if((v as any)["scene.camera"]){
                    useMainStore.setState({cameraView:(v as any)["scene.camera"]})

                }
            }}
          />
        </div>
      </div>
    </div>
  );
}
