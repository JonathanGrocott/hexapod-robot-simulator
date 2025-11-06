import { VirtualHexapod } from "@/hexapod"
import { DEFAULT_DIMENSIONS, DEFAULT_POSE } from "./hexapodParams"
import { Dimentions, Pose } from "@/types"


export type NewParam = {
    pose?:Pose,
    dimensions?:Dimentions
    hexapod?:VirtualHexapod

}


export type UpdateType = 'default'|'pose'| "dimensions" | "hexapod"


export const updateHexapod = (updateType:UpdateType, newParam:NewParam, oldHexapod?:VirtualHexapod):VirtualHexapod => {
    if (updateType === "default") {
        return new VirtualHexapod(DEFAULT_DIMENSIONS, DEFAULT_POSE)
    }

    let hexapod = null
    if(!oldHexapod){
        throw new Error("no oldHexapod!");
    }
    const { pose, dimensions } = oldHexapod

    if (updateType === "pose" && newParam.pose) {
        hexapod = new VirtualHexapod(dimensions, newParam.pose)
    }

    if (updateType === "dimensions" && newParam.dimensions) {
        hexapod = new VirtualHexapod(newParam.dimensions, pose)
    }

    if (updateType === "hexapod") {
        hexapod = newParam.hexapod
    }

    if (!hexapod || !hexapod.foundSolution) {
        return oldHexapod
    }

    return hexapod
}