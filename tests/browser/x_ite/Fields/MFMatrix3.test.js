import { expect, test } from "vitest";
import X3D              from "../../X3D.js";

const arrays = [
   ["MFMatrix3d", X3D .MFMatrix3d, X3D .SFMatrix3d],
   ["MFMatrix3f", X3D .MFMatrix3f, X3D .SFMatrix3f],
];

for (const [, MFMatrix3, SFMatrix3] of arrays)
{
   test .concurrent ("constructor static methods", () =>
   {
      const a = new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 (10,11,12,13,14,15,16,17,18));

      expect (MFMatrix3 .from (a) .equals (a)) .toBe (true);
      expect (MFMatrix3 .fromArray (a .flat ()) .equals (a)) .toBe (true);
   });

   test .concurrent ("constructor", () =>
   {
      expect ((new MFMatrix3 ()) [0]) .toBe (undefined);
   });

   test .concurrent ("get1Value", () =>
   {
      const field = new MFMatrix3 ();

      expect (field) .toHaveLength (0);

      for (let i = -10; i < 10; ++ i)
      {
         expect (field [i]) .toBe (undefined);
         expect (field) .toHaveLength (0);
      }

      expect (field [field .length]) .toBe (undefined);
      expect (field [-1]) .toBe (undefined);
      expect (field) .toHaveLength (0);

      field .push (new SFMatrix3 ());
      field .push (new SFMatrix3 ());

      expect (field) .toHaveLength (2);
      expect (field [0]) .toBeInstanceOf (SFMatrix3);
      expect (field [1]) .toBeInstanceOf (SFMatrix3);

      expect (field [field .length]) .toBe (undefined);
      expect (field [-1]) .toBe (undefined);
      expect (field) .toHaveLength (2);

      field [2] = new SFMatrix3 ();
      expect (field) .toHaveLength (3);
      expect (field [2]) .toBeInstanceOf (SFMatrix3);
   });

   test .concurrent ("set1Value", () =>
   {
      const field = new MFMatrix3 ();

      field [0] = new SFMatrix3 (1,2,3,4,5,6,7,8,9);
      field [2] = new SFMatrix3 (10,11,12,13,14,15,16,17,18);
      expect (field) .toHaveLength (3);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 (), new SFMatrix3 (10,11,12,13,14,15,16,17,18)))) .toBe (true);
   });

   test .concurrent ("length", () =>
   {
      expect (new MFMatrix3 () .length) .toBe (0);
      expect (new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 (1,2,3,4,5,6,7,8,9)) .length) .toBe (2);

      const m = new MFMatrix3 ();

      m .length = 10;

      expect (m) .toHaveLength (10);

      for (let i = 0; i < 10; ++ i)
         expect (m [i] .equals (new SFMatrix3 ())) .toBe (true);

      m .length = 20;

      expect (m) .toHaveLength (20);

      for (let i = 0; i < 20; ++ i)
         expect (m [i] .equals (new SFMatrix3 ())) .toBe (true);

      // Test shrinking the array and then growing it again.

      for (let i = 0; i < 20; ++ i)
         m [i] = new SFMatrix3 (2,2,2,2,2,2,2,2,2);

      m .length = 10;

      expect (m) .toHaveLength (10);

      m .length = 20;

      expect (m) .toHaveLength (20);

      for (let i = 0; i < 10; ++ i)
         expect (m [i] .equals (new SFMatrix3 (2,2,2,2,2,2,2,2,2))) .toBe (true);

      for (let i = 10; i < 20; ++ i)
         expect (m [i] .equals (new SFMatrix3 ())) .toBe (true);
   });

   test .concurrent ("setValue", () =>
   {
      const field = new MFMatrix3 ();

      field .setValue ([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18]);

      expect (field) .toHaveLength (2);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9), new SFMatrix3 (10, 11, 12, 13, 14, 15, 16, 17, 18)))) .toBe (true);

      field .setValue ([ ]);

      expect (field) .toHaveLength (0);
      expect (field .equals (new MFMatrix3 ())) .toBe (true);

      field .setValue (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9)));

      expect (field) .toHaveLength (1);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9)))) .toBe (true);

      field .setValue (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9), new SFMatrix3 (10, 11, 12, 13, 14, 15, 16, 17, 18)));

      expect (field) .toHaveLength (2);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9), new SFMatrix3 (10, 11, 12, 13, 14, 15, 16, 17, 18)))) .toBe (true);

      field .setValue (new MFMatrix3 ());

      expect (field) .toHaveLength (0);
      expect (field .equals (new MFMatrix3 ())) .toBe (true);
   });

   test .concurrent ("assign", () =>
   {
      const
         field = new MFMatrix3 (),
         value = new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9);

      field .assign (new MFMatrix3 (value, value, value, value));

      expect (field) .toHaveLength (4);
      expect (field .equals (new MFMatrix3 (value, value, value, value))) .toBe (true);

      field .assign (new MFMatrix3 ());

      expect (field) .toHaveLength (0);
      expect (field .equals (new MFMatrix3 ())) .toBe (true);
   });

   test .concurrent ("shrinkToFit", () =>
   {
      const field = new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 (10,11,12,13,14,15,16,17,18));

      expect (field .shrinkToFit ()) .toHaveLength (18);
      expect (field) .toHaveLength (2);
      expect (field .shrinkToFit ()) .toBe (field .shrinkToFit ());

      field .length = 1;
      expect (field .shrinkToFit ()) .toHaveLength (9);
      expect (field) .toHaveLength (1);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9)))) .toBe (true);

      field .length = 2;
      expect (field .shrinkToFit ()) .toHaveLength (18);
      expect (field) .toHaveLength (2);
      expect (field .equals (new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 ()))) .toBe (true);
   });

   test .concurrent ("fromString", () =>
   {
      const a = new MFMatrix3 ();

      a .fromString ("[1.2 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9, 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9 1.2]");

      expect (a) .toHaveLength (2);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1.2, 2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9), new SFMatrix3 (2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9, 1.2)))) .toBe (true);

      a .fromString ("1 2 3 4 5 6 7 8 9");

      expect (a) .toHaveLength (1);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9)))) .toBe (true);

      a .fromString ("[ ]");

      expect (a) .toHaveLength (0);
      expect (a .equals (new MFMatrix3 ())) .toBe (true);

      expect (() => a .fromString ("[1 2 3 4 foo 6 7 8 9]")) .toThrow (Error);
   });

   test .concurrent ("fromVRMLString", () =>
   {
      const a = new MFMatrix3 ();

      a .fromVRMLString ("[1.2 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9, 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9 1.2]");

      expect (a) .toHaveLength (2);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1.2, 2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9), new SFMatrix3 (2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9, 1.2)))) .toBe (true);

      a .fromVRMLString ("1 2 3 4 5 6 7 8 9");

      expect (a) .toHaveLength (1);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9)))) .toBe (true);

      a .fromVRMLString ("[ ]");

      expect (a) .toHaveLength (0);
      expect (a .equals (new MFMatrix3 ())) .toBe (true);

      expect (() => a .fromVRMLString ("[1 2 3 4 foo 6 7 8 9]")) .toThrow (Error);
   });

   test .concurrent ("fromXMLString", () =>
   {
      const a = new MFMatrix3 ();

      a .fromXMLString ("1.2 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9, 2.3 3.4 4.5 5.6 6.7 7.8 8.9 9 1.2");

      expect (a) .toHaveLength (2);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1.2, 2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9), new SFMatrix3 (2.3, 3.4, 4.5, 5.6, 6.7, 7.8, 8.9, 9, 1.2)))) .toBe (true);

      a .fromXMLString ("1 2 3 4 5 6 7 8 9");

      expect (a) .toHaveLength (1);
      expect (a .equals (new MFMatrix3 (new SFMatrix3 (1, 2, 3, 4, 5, 6, 7, 8, 9)))) .toBe (true);

      a .fromXMLString ("");
      expect (a) .toHaveLength (0);
   });

   test .concurrent ("enumerate", () =>
   {
      const a = new MFMatrix3 (new SFMatrix3 (), new SFMatrix3 (), new SFMatrix3 ());

      expect (a) .toBe (a);

      enumerate (["0", "1", "2"], a);

      expect (Reflect .ownKeys (a) .includes ("length")) .toBe (true);
      expect (a) .toHaveLength (3);
      expect (Object .keys (a)) .toEqual (Array .from (Array (a .length) .keys (), String));
      expect (Array .from (a .keys ())) .toEqual (Array .from (Array (a .length) .keys ()));

      const s = Symbol ();

      a [s]     = "symbol";
      a ["abc"] = "string";

      expect (a [s])     .toBe ("symbol");
      expect (a ["abc"]) .toBe ("string");

      expect (Reflect .ownKeys (a) .includes (s))     .toBe (true);
      expect (Reflect .ownKeys (a) .includes ("abc")) .toBe (true);

      expect ("length" in a) .toBe (true);
      expect (s in a) .toBe (true);
      expect ("abc" in a) .toBe (true);

      expect (Object .keys (a) .includes ("0")) .toBe (true);
      expect (Object .keys (a) .includes ("length")) .toBe (false);
      expect (Object .keys (a) .includes (s)) .toBe (false);
      expect (Object .keys (a) .includes ("abc")) .toBe (true);

      expect (Object .keys (a)) .toEqual (Array .from (Array (a .length) .keys (), String) .concat ("abc"));
   });

   test .concurrent ("toString", () =>
   {
      const a = new MFMatrix3 ();
      const b = new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9));
      const c = new MFMatrix3 (new SFMatrix3 (1,2,3,4,5,6,7,8,9), new SFMatrix3 (10,11,12,13,14,15,16,17,18));

      expect (a .toString ({ style: "CLEAN" })) .toBe ("[]");
      expect (b .toString ({ style: "CLEAN" })) .toBe ("1 2 3 4 5 6 7 8 9");
      expect (c .toString ({ style: "CLEAN" })) .toBe ("[1 2 3 4 5 6 7 8 9 10 11 12 13 14 15 16 17 18]");
   });
}
