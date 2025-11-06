
import SliderSet, { SliderIem } from "@/components/slider-set";
// import SwitchSet from "@/components/SwitchSet";
import { GAIT_RANGE_PARAMS} from "@/constants"
import { VirtualHexapod } from "@/hexapod";
import { tRotZmatrix } from "@/hexapod/geometry";
import getWalkSequence from "@/hexapod/solvers/walkSequenceSolver";
import useMainStore, { onHexapodChange } from "@/stores/main";
import { create } from "zustand";
import { Button } from "@/components/ui/button"
import { useEffect } from "react";
import { ButtonGroup } from "@/components/ui/button-group";
import { RotateCcw } from "lucide-react";



const getPose = (sequences, i) => {
    return Object.keys(sequences).reduce((newSequences, legPosition) => {
        const { alpha, beta, gamma } = sequences[legPosition]
        newSequences[legPosition] = { alpha: alpha[i], beta: beta[i], gamma: gamma[i] }
        return newSequences
    }, {})
}



const items: SliderIem[] = Object.entries(GAIT_RANGE_PARAMS).map(
  ([key, value]) => ({
    id: key,
    ...value,
  })
);

const initialValues: Record<string, number> = Object.entries(
  GAIT_RANGE_PARAMS
).reduce((acc, [key, val]) => ({ ...acc, [key]: val.default }), {

  isTripodGait: 1,
  isForward: 1,
  inWalkMode: 1,
  tx:0.01

});

type Option = {
    title: string;
    id: string;
    pos: string;
    neg: string;
}
const switches:Option[] = [
  {title:'Walk Style', id:'isTripodGait', pos:'Tripod', neg:'Ripple'},
  {title:'Direction', id:'isForward', pos:'Forward', neg:'Backward'},
  {title:'Movement', id:'inWalkMode', pos:'Walk', neg:'Rotate'},
]


const countSteps = sequence => sequence["leftMiddle"].alpha.length



type State = {
  values:Record<string, number>
  animateBtnTxt:string
};

export const useWalkStore = create<State>(() => ({
  values:initialValues,
  animateBtnTxt:'Animate'
}));


let currentTwist = 0
let walkSequence = null
let animationCount = 0

const onChange = (id: string, value: number) => {

    const currentValues = useWalkStore.getState().values
    const newValues = {...currentValues, [id]:value}
    
    
    // walk seq 
    const {isTripodGait,inWalkMode} = newValues
    const gaitType = isTripodGait ? "tripod" : "ripple"
    const walkMode = inWalkMode ? "walking" : "rotating"
    
    const dimensions = useMainStore.getState().hexapod.dimensions
    walkSequence = getWalkSequence(dimensions, newValues, gaitType, walkMode) ||walkSequence


    const pose = getPose(walkSequence, animationCount)
    onUpdate(pose, currentTwist)
    useWalkStore.setState({values:newValues})
    
};



function onUpdate(pose, newCurrentTwist){
    currentTwist = newCurrentTwist
    const dimensions = useMainStore.getState().hexapod.dimensions

    const hexapod = new VirtualHexapod(dimensions, pose, { wontRotate: true })

    if (!hexapod || !hexapod.body) {
            return
        }


        const matrix = tRotZmatrix(currentTwist)

        onHexapodChange("hexapod", { hexapod: hexapod.cloneTrot(matrix) })

}


function animate(){
    const {isForward, inWalkMode,hipSwing} = useWalkStore.getState().values
    const stepCount = countSteps(walkSequence)

    animationCount = (animationCount + 1) % stepCount

    const tempStep = isForward ? animationCount : stepCount - animationCount
    const step = Math.max(0, Math.min(stepCount - 1, tempStep))
    const pose = getPose(walkSequence, step)

    if (inWalkMode) {
            onUpdate(pose, currentTwist)
            return
    }


    const deltaTwist = (hipSwing * 2) / stepCount
        const twist = isForward
            ? (currentTwist + deltaTwist) % 360
            : (currentTwist - deltaTwist) % 360

        onUpdate(pose, twist)
    
}

const ANIMATION_DELAY = 25
let intervalID: null | NodeJS.Timeout = null

function handleAnimateClick(){
    if(intervalID === null) {

        intervalID= setInterval(animate, ANIMATION_DELAY)
        useWalkStore.setState({animateBtnTxt:'Stop'})
    }else{
        clearInterval(intervalID)
        intervalID = null
        useWalkStore.setState({animateBtnTxt:'Animate'})
    }

}

function reset(){
  if(intervalID !== null){
     clearInterval(intervalID)
      intervalID = null
      useWalkStore.setState({animateBtnTxt:'Animate'})
  }
  currentTwist = 0
  useWalkStore.setState({values:initialValues})
  onChange('tx', 0)

}

export default function WalkConfig() {
  const values = useWalkStore((state) => state.values);
  const animateBtnTxt = useWalkStore((state)=>state.animateBtnTxt)

  useEffect(()=>{
    onChange('tx', 0)

  }, [])

  return (
    <div className="pt-2 relative">
       {
        switches.map((i)=>(<OptionItem key={i.id} item={i}  values={values} />))
       }
      <SliderSet items={items} values={values} onChange={onChange} />

      <Button className='w-full mt-4' variant="outline" onClick={handleAnimateClick}>{animateBtnTxt}</Button>
      <button className='size-7 grid place-items-center  absolute top-0 right-0 hover:bg-zinc-800 rounded-full'  onClick={reset}
      
      ><RotateCcw className='size-4 ' /></button>
    </div>
  );
}



function OptionItem({item, values}:{item:Option, values: Record<string, number>}){

  const handlePos = ()=>{
    onChange(item.id, 1)
  }
  const handleNeg = ()=>{
    onChange(item.id, 0)
  }


  return ( <div className="" > 
          
          
          <div className=""> {item.title} </div>
          <ButtonGroup className="w-full mt-2">
        <Button onClick={handlePos} variant={values[item.id]? 'default':'outline'} className='w-1/2' >{item.pos}</Button>
        <Button onClick={handleNeg} variant={values[item.id]? 'outline':'default'} className='w-1/2' >{item.neg}</Button>
      </ButtonGroup>
           </div>)
}