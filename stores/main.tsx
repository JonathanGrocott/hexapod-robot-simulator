/* eslint-disable @typescript-eslint/no-explicit-any */
import { getNewPlotParams, VirtualHexapod } from "@/hexapod";
import { CAMERA_VIEW } from "@/templates";
import { NewParam, updateHexapod, UpdateType } from "@/templates/updateHexapod";
import { CameraView } from "@/types";
import { create } from "zustand";

let revision = 0;

type State = {
  hexapod: VirtualHexapod;
  ready: boolean;
  cameraView: CameraView;
  data: any;
  layout: any;
  revision: number;
};

const cameraView = CAMERA_VIEW;
const hexapod = updateHexapod("default", {});
const [data, layout] = getNewPlotParams(hexapod, cameraView);

const initialState: State = {
  ready: false,
  data,
  hexapod,
  revision: 0,
  layout,
  cameraView,
};
export const useMainStore = create<State>(() => initialState);

export function initialize() {
  useMainStore.setState({ ready: true });
}

export function onHexapodChange(updateType: UpdateType, newParam?: NewParam) {
  revision += 1;
  const { hexapod: hexapodCurrent, cameraView } = useMainStore.getState();

  const hexapod = updateHexapod(updateType, newParam || {}, hexapodCurrent);
  const [data, layout] = getNewPlotParams(hexapod, cameraView);

  useMainStore.setState({ data, layout, hexapod, revision });
}

export default useMainStore;
