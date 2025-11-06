const SECTION_NAMES = {
    dimensions: "Dimensions",
    inverseKinematics: "Inverse Kinematics",
    forwardKinematics: "Forward Kinematics",
    legPatterns: "Leg Patterns",
    landingPage: "Root",
    walkingGaits: "Walking Gaits",
}

const PATH_NAMES = {
    inverseKinematics: "/inverse-kinematics",
    forwardKinematics: "/forward-kinematics",
    legPatterns: "/leg-patterns",
    landingPage: "/",
    walkingGaits: "/walking-gaits",
}

const ANGLE_NAMES = ["alpha", "beta", "gamma"]
const DIMENSION_NAMES = ["front", "side", "middle", "coxia", "femur", "tibia"]
const LEG_NAMES = [
    "leftFront",
    "rightFront",
    "leftMiddle",
    "rightMiddle",
    "leftBack",
    "rightBack",
]

const IK_SLIDERS_LABELS = ["tx", "ty", "tz", "rx", "ry", "rz", "hipStance", "legStance"]
const RESET_LABEL = "reset"

const GAIT_SLIDER_LABELS = [
    "hipSwing",
    "liftSwing",
    "legStance",
    "hipStance",
    "tx",
    "tz",
    "rx",
    "ry",
    "stepCount",
]

/*************
 * RANGE PARAMS
 *************/
type RangeData = {
    min:number,
    max:number,
    step:number
}
const rangeParams = (absVal:number):RangeData => ({ min: -absVal, max: absVal, step: 0.01 })
const RANGES = {
    30: rangeParams(30),
    45: rangeParams(45),
    60: rangeParams(60),
    90: rangeParams(90),
    180: rangeParams(180),
}

const translateInputs:RangeData = { min: -1, max: 1, step: 0.01 }

export const RANGE_PARAMS:Record<string,RangeData> = {
    dimensionInputs: { min: 0, max: Infinity, step: 1 },
    tx: translateInputs,
    ty: translateInputs,
    tz: translateInputs,
    rx: RANGES[30],
    ry: RANGES[30],
    rz: RANGES[60],
    legStance: RANGES[90],
    hipStance: RANGES[60],
    alpha: RANGES[90],
    beta: RANGES[180],
    gamma: RANGES[180],
}

export const GAIT_RANGE_PARAMS:Record<string,RangeData & {default:number}>  = {
    tx: { min: -0.25, max: 0.25, step: 0.01, default: 0 },
    tz: { min: -0.5, max: 0.5, step: 0.01, default: 0 },
    rx: { min: -15, max: 15, step: 0.5, default: 0 },
    ry: { min: -15, max: 15, step: 0.5, default: 0 },
    legStance: { min: -50, max: 50, step: 0.5, default: 0 },
    hipStance: { min: 0, max: 40, step: 0.5, default: 20 },
    hipSwing: { min: 10, max: 40, step: 0.5, default: 25 },
    liftSwing: { min: 10, max: 70, step: 0.5, default: 40 },
    stepCount: { min: 3, max: 7, step: 1, default: 5 },
}