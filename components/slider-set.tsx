import { Slider } from "@/components/ui/slider"


export type SliderIem = {
  min: number;
  max: number;
  step: number;
  id: string;
};

type ChangeFn = (key: string, val: number) => void;
type Values = Record<string, number>;


type SliderSetProps = {
  items: SliderIem[];
  values: Values;
  onChange: ChangeFn;
};

export default function SliderSet({
  items,
  values,
  onChange,
}: SliderSetProps) {
  return (
    <div className="flex flex-col space-y-3">
      {items.map((i) => (
        <Item key={i.id} item={i} values={values} onChange={onChange} />
      ))}
    </div>
  );
}


type RangeItemProps = {
  item: SliderIem;
  values: Values;
  onChange: ChangeFn;
};

function Item({ item, values, onChange }: RangeItemProps) {
  const handleChange = (v:number[]) => {

    onChange(item.id,v[0]);
  };

  const value = [values[item.id]];
  return (
    <div className="w-ful">
      <div className="flex items-center justify-between">
        <div className="capitalize"> {item.id} </div>
        <div className="text-zinc-400"> {value} </div>
      </div>

      {/* <input
        type="range"
        min={item.min}
        max={item.max}
        step={item.step}
        value={value}
        onChange={handleChange}
      /> */}
      <Slider 
      value={value}
      min={item.min}
      max={item.max}
      step={item.step}
      onValueChange={handleChange}
      
      className='mt-1' />
    </div>
  );
}