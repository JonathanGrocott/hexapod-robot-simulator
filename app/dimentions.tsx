import SliderSet, { SliderIem } from "@/components/slider-set";
import useMainStore, { onHexapodChange } from "@/stores/main";
import { DEFAULT_DIMENSIONS } from "@/templates";

const items:SliderIem[] = Object.keys(DEFAULT_DIMENSIONS).map((i)=>({
  id:i,
  min:50,
  max:200,
  step:1
}));


function onChange(id:string, value:number) {
  const dimensions = useMainStore.getState().hexapod.dimensions;
  onHexapodChange("dimensions", { dimensions: { ...dimensions, [id]: value } });
}

export default function Dimentions() {
  const hexapod = useMainStore((state) => state.hexapod);

  return (
    <div className="pt-4"> <SliderSet  items={items} onChange={onChange} values={hexapod.dimensions}  /> </div>
    
  );
}
