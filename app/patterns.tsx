import SliderSet, { SliderIem } from "@/components/slider-set";
import { RANGE_PARAMS } from "@/constants";
import { ANGLE_NAMES_LIST } from "@/hexapod/constants";
import { onHexapodChange } from "@/stores/main";
import { DEFAULT_POSE } from "@/templates";
import { useState } from "react";



const initialState = ANGLE_NAMES_LIST.reduce((acc,cur)=>({...acc, [cur]:0}), {})




const inputItems:SliderIem[] = ANGLE_NAMES_LIST.map((i)=>({id:i, ...RANGE_PARAMS[i]}))

export default function LegPatterns() {
    const [state, setState] = useState<Record<string,number>>(initialState)

    const onChange = (key:string, val:number)=>{
        const newState = {...state, [key]:val}
        setState(newState)
        const newPose = Object.keys(DEFAULT_POSE).reduce((acc, cur)=>({...acc, [cur]:{...newState}}), {})

        onHexapodChange("pose", { pose: newPose })
    }
  return (
    <SliderSet items={inputItems} values={state} onChange={onChange}/>
  );
}




