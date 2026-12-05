import { expect, test } from "vitest";
import X3D              from "../../X3D.js";

const
   SFImage = X3D .SFImage,
   MFInt32 = X3D .MFInt32;

const
   canvas  = X3D .createBrowser (),
   Browser = canvas .browser;

test .concurrent ("constructor", () =>
{
   const v1 = new SFImage ();

   expect (v1 .x) .toBe (0);
   expect (v1 .y) .toBe (0);
   expect (v1 .width) .toBe (0);
   expect (v1 .height) .toBe (0);
   expect (v1 .comp) .toBe (0);
   expect (v1 .array) .toHaveLength (0);

   const v2 = new SFImage (1,2,3,new MFInt32 (5,6));

   expect (v2 .x) .toBe (1);
   expect (v2 .y) .toBe (2);
   expect (v2 .width) .toBe (1);
   expect (v2 .height) .toBe (2);
   expect (v2 .comp) .toBe (3);
   expect (v2 .array) .toHaveLength (2);
   expect (v2 .array [0]) .toBe (5);
   expect (v2 .array [1]) .toBe (6);

   const v3 = new SFImage (2,3,4);

   expect (v3 .x) .toBe (2);
   expect (v3 .y) .toBe (3);
   expect (v3 .width) .toBe (2);
   expect (v3 .height) .toBe (3);
   expect (v3 .comp) .toBe (4);
   expect (v3 .array) .toHaveLength (6);
   expect (v3 .array [0]) .toBe (0);
   expect (v3 .array [1]) .toBe (0);
   expect (v3 .array [2]) .toBe (0);
   expect (v3 .array [3]) .toBe (0);
   expect (v3 .array [4]) .toBe (0);
   expect (v3 .array [5]) .toBe (0);

   const v4 = [... v2];

   expect (v4 [0]) .toBe (v2 .width);
   expect (v4 [1]) .toBe (v2 .height);
   expect (v4 [2]) .toBe (v2 .comp);
   expect (v4 .slice (3)) .toEqual ([... v2 .array]);

   const v5 = new SFImage (1,2,3);

   expect (v5 .x) .toBe (1);
   expect (v5 .y) .toBe (2);
   expect (v5 .width) .toBe (1);
   expect (v5 .height) .toBe (2);
   expect (v5 .comp) .toBe (3);
   expect (v5 .array) .toHaveLength (2);
   expect (v5 .array [0]) .toBe (0);
   expect (v5 .array [1]) .toBe (0);

   for (let i = 0; i < 10; ++ i)
      expect (new SFImage (1,1,3,[i]) .array [0]) .toBe (i);
});

test .concurrent ("enumerate", () =>
{
   enumerate (["width", "height", "comp", "array"], new SFImage ());
});

test .concurrent ("getter/setter", () =>
{
   const
      v1 = new SFImage (),
      array = v1 .array;

   v1 .width  = 1;
   v1 .height = 2;
   v1 .comp   = 3;
   v1 .array  = new MFInt32 (5,6);

   expect (v1 .x) .toBe (1);
   expect (v1 .y) .toBe (2);
   expect (v1 .width) .toBe (1);
   expect (v1 .height) .toBe (2);
   expect (v1 .comp) .toBe (3);
   expect (v1 .array) .toBe (array);
   expect (v1 .array) .toHaveLength (2);
   expect (v1 .array [0]) .toBe (5);
   expect (v1 .array [1]) .toBe (6);

   v1 .x     = 2;
   v1 .y     = 3;
   v1 .comp  = 4;
   v1 .array = new MFInt32 (1,2,3,4,5,6);

   expect (v1 .x) .toBe (2);
   expect (v1 .y) .toBe (3);
   expect (v1 .width) .toBe (2);
   expect (v1 .height) .toBe (3);
   expect (v1 .comp) .toBe (4);
   expect (v1 .array) .toBe (array);
   expect (v1 .array) .toHaveLength (6);
   expect (v1 .array [0]) .toBe (1);
   expect (v1 .array [1]) .toBe (2);
   expect (v1 .array [2]) .toBe (3);
   expect (v1 .array [3]) .toBe (4);
   expect (v1 .array [4]) .toBe (5);
   expect (v1 .array [5]) .toBe (6);

   v1 .array .length = 123;
   expect (v1 .array) .toHaveLength (6);

   v1 .array .length = 0;
   expect (v1 .array) .toHaveLength (6);

   v1 .x    = undefined;
   v1 .y    = undefined;
   v1 .comp = undefined;

   expect (v1 .x) .toBe (0);
   expect (v1 .y) .toBe (0);
   expect (v1 .width) .toBe (0);
   expect (v1 .height) .toBe (0);
   expect (v1 .comp) .toBe (0);
   expect (v1 .array) .toHaveLength (0);
});

test .concurrent ("common", () =>
{
   const field = new SFImage ();

   expect (field .getType ()) .toBe (X3D .X3DConstants .SFImage);
   expect (field .getTypeName ()) .toBe ("SFImage");
   expect (Object .prototype .toString .call (field)) .toBe ("[object SFImage]");
});

test .concurrent ("copy", () =>
{
   const
      v1 = new SFImage (1,2,3,new MFInt32 (5,6)),
      v2 = v1 .copy ();

   expect (v2) .not .toBe (v1);
   expect (v2 .getValue ()) .not .toBe (v1 .getValue ());
   expect (v2 .equals (v1)) .toBe (true);
});

test .concurrent ("equals", () =>
{
   const
      a = new SFImage (1,2,3),
      b = new SFImage (2,3,4);

   expect (a .equals (a)) .toBe (true);
   expect (b .equals (b)) .toBe (true);
   expect (a .equals (b)) .toBe (false);
});

test .concurrent ("isDefaultValue", () =>
{
   const
      a = new SFImage (0,0,0,new MFInt32 ()),
      b = new SFImage (1,2,3),
      c = new SFImage ();

   expect (c .isDefaultValue ()) .toBe (true);
   expect (a .isDefaultValue ()) .toBe (true);
   expect (b .isDefaultValue ()) .toBe (false);
});

test .concurrent ("fromString", () =>
{
   const a = new SFImage ();

   a .fromString ("2 3 4 1 2 3 4 5 6");

   expect (a .equals (new SFImage (2, 3, 4, new MFInt32 (1, 2, 3, 4, 5, 6)))) .toBe (true);

   expect (() => a .fromString ("foo")) .toThrow (Error);
});

test .concurrent ("fromVRMLString", () =>
{
   const a = new SFImage ();

   a .fromVRMLString ("2 3 4 1 2 3 4 5 6");

   expect (a .equals (new SFImage (2, 3, 4, new MFInt32 (1, 2, 3, 4, 5, 6)))) .toBe (true);

   expect (() => a .fromVRMLString ("foo")) .toThrow (Error);
});

test .concurrent ("fromXMLString", () =>
{
   const a = new SFImage ();

   a .fromXMLString ("2 3 4 1 2 3 4 5 6");

   expect (a .equals (new SFImage (2, 3, 4, new MFInt32 (1, 2, 3, 4, 5, 6)))) .toBe (true);

   expect (() => a .fromXMLString ("foo")) .toThrow (Error);
});

test .concurrent ("toString", () =>
{
   const a = new SFImage (1, 2, 3, new MFInt32 (1, 2));
   const b = new SFImage (2, 3, 4, new MFInt32 (1, 2, 3, 4, 5, 6));

   expect (a .toString ({ style: "CLEAN" })) .toBe ("1 2 3 0x1 0x2");
   expect (b .toString ({ style: "CLEAN" })) .toBe ("2 3 4 0x1 0x2 0x3 0x4 0x5 0x6");
});

test .concurrent ("Test SFImage connection in PROTO", async () =>
{
   const scene = await Browser .createX3DFromString (`#X3D V4.1 utf8

PROFILE Interchange

COMPONENT Core : 2

PROTO Test [
  inputOutput SFImage image 0 0 0
]
{
  PixelTexture {
    image IS image
  }
}

Test {
  image 1 1 3
    0xff
}
   `);

   expect (scene .rootNodes) .toHaveLength (1);
   expect (scene .rootNodes [0] .getNodeTypeName ()) .toBe ("Test");
   expect (scene .rootNodes [0] .image .equals (new SFImage (1,1,3, new MFInt32 (0xff)))) .toBe (true);
});
