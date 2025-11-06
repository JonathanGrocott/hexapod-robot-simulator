import SliderSet from "@/components/slider-set";
import { RANGE_PARAMS } from "@/constants"
import { solveInverseKinematics } from "@/hexapod";
import useMainStore, { onHexapodChange } from "@/stores/main";
import { DEFAULT_IK_PARAMS } from "@/templates"
import { useState } from "react"


type InputItem = {
    min: number;
    max: number;
    step: number;
    id: string;
}

const items:InputItem[] = Object.keys(DEFAULT_IK_PARAMS).map((i)=>({
    id:i,
    ...RANGE_PARAMS[i]
}))

export default function InverseK(){
    const [state, setState] = useState(DEFAULT_IK_PARAMS)


    const onChange = (id:string, val:number)=>{
        const newState = {...state, [id]:val}
        setState(newState)
        const dimensions = useMainStore.getState().hexapod.dimensions;
        const result = solveInverseKinematics(dimensions, newState)

         if (!result.obtainedSolution) {
          
            return
        }
        onHexapodChange("hexapod", { hexapod:result.hexapod });
    }



    return <div className="pt-4"> <SliderSet items={items} values={state}  onChange={onChange} /> </div>
}