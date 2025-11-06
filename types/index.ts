import { POSITION_NAMES_LIST } from "@/hexapod";

//@@ types
export type Dimentions = {
  front: number;
  side: number;
  middle: number;
  coxia: number;
  femur: number;
  tibia: number;
};

export type PoseItem = {
  alpha: number;
  beta: number;
  gamma: number;
};

export type PositionName = typeof POSITION_NAMES_LIST[number]

export type Pose  = Record<PositionName, PoseItem>


export type Mat2D = number[][]


export type CameraView = {
    center: {
        x: number;
        y: number;
        z: number;
    };
    eye: {
        x: number;
        y: number;
        z: number;
    };
    up: {
        x: number;
        y: number;
        z: number;
    };
}
