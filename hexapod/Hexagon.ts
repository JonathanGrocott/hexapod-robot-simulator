/* eslint-disable @typescript-eslint/no-explicit-any */
/* * *
  ..................
   Hexagon
  ..................

         |-f-|
         *---*---*--------   * f - front
        /    |    \     |    * s - side
       /     |     \    s    * m - middle
      /      |      \   |
     *------cog------* ---
      \      |      /|
       \     |     / |
        \    |    /  |
         *---*---*   |
             |       |
             |---m---|


      (leftFront)     (rightFront)
           v2          v1
            \   head  /
             *---*---*
            /    |    \
  (left    /     |     \
  Middle) /      |      \
    v3 --*------cog------*-- v0 (rightMiddle)
          \      |      /
           \     |     /
            \    |    /
             *---*---*
            /         \
          v4           v5
       (leftBack)   (rightBack)

 * * */
import { Dimentions } from "@/types";
import { POSITION_NAMES_LIST } from "./constants";
import Vector, { Matrix3x4 } from "./Vector";

export type HexagonDimentions = Pick<Dimentions, "front" | "middle" | "side">;
type TransformFn = "cloneTrotShift" | "cloneTrot" | "cloneShift";

class Hexagon {
  public verticesList: Vector[] = [];
  public dimensions: HexagonDimentions;
  public head: Vector = new Vector(0, 0, 0, "error", "error");
  public cog: Vector = new Vector(0, 0, 0, "error", "error");

  constructor(dimensions: HexagonDimentions, flags = { hasNoPoints: false }) {
    this.dimensions = dimensions;

    if (flags.hasNoPoints) {
      return;
    }

    const { front, middle, side } = this.dimensions;
    const vertexX = [middle, front, -front, -middle, -front, front];
    const vertexY = [0, side, side, 0, -side, -side];

    this.verticesList = POSITION_NAMES_LIST.map(
      (position, i) =>
        new Vector(vertexX[i], vertexY[i], 0, `${position}Vertex`, i)
    );
    this.head = new Vector(0, side, 0, "headPoint", 7);
    this.cog = new Vector(0, 0, 0, "centerOfGravityPoint", 6);
  }

  get closedPointsList() {
    return [...this.verticesList, this.verticesList[0]];
  }

  get allPointsList() {
    return [...this.verticesList, this.cog, this.head];
  }

  cloneTrotShift(
    transformMatrix: Matrix3x4,
    tx: number,
    ty: number,
    tz: number
  ): Hexagon {
    return this._doTransform("cloneTrotShift", transformMatrix, tx, ty, tz);
  }

  cloneTrot(transformMatrix: Matrix3x4): Hexagon {
    return this._doTransform("cloneTrot", transformMatrix);
  }

  cloneShift(tx: number, ty: number, tz: number): Hexagon {
    return this._doTransform("cloneShift", tx, ty, tz);
  }

  private _doTransform(
    fn: "cloneTrotShift",
    transformMatrix: Matrix3x4,
    tx: number,
    ty: number,
    tz: number
  ): Hexagon;
  private _doTransform(fn: "cloneTrot", transformMatrix: Matrix3x4): Hexagon;
  private _doTransform(
    fn: "cloneShift",
    tx: number,
    ty: number,
    tz: number
  ): Hexagon;

  // === Implementation (internally uses indexed calls) ===
  private _doTransform(fn: TransformFn, ...args: unknown[]): Hexagon {
    const clone = new Hexagon(this.dimensions, { hasNoPoints: true });

    // Indexing into methods is fine here; overloads keep the public surface typed.
    clone.cog = (this.cog as any)[fn](...args);
    clone.head = (this.head as any)[fn](...args);
    clone.verticesList = this.verticesList.map((p) => (p as any)[fn](...args));

    return clone;
  }
}

export default Hexagon;
