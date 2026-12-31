/* Standing books.
   The page block and boards are a signed field turned into a mesh by marching cubes.
   The fragment shader then shades that mesh with the other five:
   poisson-disk grain, parallax occlusion on the printed cover, triplanar paper,
   a blackbody lamp, and a flow-mapped sheen. */
(function (factory) {
  var inNode = typeof document === "undefined";
  var api = factory(!inNode);
  if (inNode && api && typeof exports === "object" && exports) {
    exports.buildBookMesh = api.buildBookMesh;
    exports.field = api.field;
  }
})(function (run) {
  "use strict";
var EDGE = new Int32Array([0,265,515,778,1030,1295,1541,1804,2060,2309,2575,2822,3082,3331,3593,3840,400,153,915,666,1430,1183,1941,1692,2460,2197,2975,2710,3482,3219,3993,3728,560,825,51,314,1590,1855,1077,1340,2620,2869,2111,2358,3642,3891,3129,3376,928,681,419,170,1958,1711,1445,1196,2988,2725,2479,2214,4010,3747,3497,3232,1120,1385,1635,1898,102,367,613,876,3180,3429,3695,3942,2154,2403,2665,2912,1520,1273,2035,1786,502,255,1013,764,3580,3317,4095,3830,2554,2291,3065,2800,1616,1881,1107,1370,598,863,85,348,3676,3925,3167,3414,2650,2899,2137,2384,1984,1737,1475,1226,966,719,453,204,4044,3781,3535,3270,3018,2755,2505,2240,2240,2505,2755,3018,3270,3535,3781,4044,204,453,719,966,1226,1475,1737,1984,2384,2137,2899,2650,3414,3167,3925,3676,348,85,863,598,1370,1107,1881,1616,2800,3065,2291,2554,3830,4095,3317,3580,764,1013,255,502,1786,2035,1273,1520,2912,2665,2403,2154,3942,3695,3429,3180,876,613,367,102,1898,1635,1385,1120,3232,3497,3747,4010,2214,2479,2725,2988,1196,1445,1711,1958,170,419,681,928,3376,3129,3891,3642,2358,2111,2869,2620,1340,1077,1855,1590,314,51,825,560,3728,3993,3219,3482,2710,2975,2197,2460,1692,1941,1183,1430,666,915,153,400,3840,3593,3331,3082,2822,2575,2309,2060,1804,1541,1295,1030,778,515,265,0]);
var TRI = new Int32Array([-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,9,8,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,2,10,0,2,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,8,3,2,10,8,10,9,8,-1,-1,-1,-1,-1,-1,-1,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,8,11,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,11,2,1,9,11,9,8,11,-1,-1,-1,-1,-1,-1,-1,3,10,1,11,10,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,10,1,0,8,10,8,11,10,-1,-1,-1,-1,-1,-1,-1,3,9,0,3,11,9,11,10,9,-1,-1,-1,-1,-1,-1,-1,9,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,7,3,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,1,9,4,7,1,7,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,8,4,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,4,7,3,0,4,1,2,10,-1,-1,-1,-1,-1,-1,-1,9,2,10,9,0,2,8,4,7,-1,-1,-1,-1,-1,-1,-1,2,10,9,2,9,7,2,7,3,7,9,4,-1,-1,-1,-1,8,4,7,3,11,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,4,7,11,2,4,2,0,4,-1,-1,-1,-1,-1,-1,-1,9,0,1,8,4,7,2,3,11,-1,-1,-1,-1,-1,-1,-1,4,7,11,9,4,11,9,11,2,9,2,1,-1,-1,-1,-1,3,10,1,3,11,10,7,8,4,-1,-1,-1,-1,-1,-1,-1,1,11,10,1,4,11,1,0,4,7,11,4,-1,-1,-1,-1,4,7,8,9,0,11,9,11,10,11,0,3,-1,-1,-1,-1,4,7,11,4,11,9,9,11,10,-1,-1,-1,-1,-1,-1,-1,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,5,4,1,5,0,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,5,4,8,3,5,3,1,5,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,10,4,9,5,-1,-1,-1,-1,-1,-1,-1,5,2,10,5,4,2,4,0,2,-1,-1,-1,-1,-1,-1,-1,2,10,5,3,2,5,3,5,4,3,4,8,-1,-1,-1,-1,9,5,4,2,3,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,11,2,0,8,11,4,9,5,-1,-1,-1,-1,-1,-1,-1,0,5,4,0,1,5,2,3,11,-1,-1,-1,-1,-1,-1,-1,2,1,5,2,5,8,2,8,11,4,8,5,-1,-1,-1,-1,10,3,11,10,1,3,9,5,4,-1,-1,-1,-1,-1,-1,-1,4,9,5,0,8,1,8,10,1,8,11,10,-1,-1,-1,-1,5,4,0,5,0,11,5,11,10,11,0,3,-1,-1,-1,-1,5,4,8,5,8,10,10,8,11,-1,-1,-1,-1,-1,-1,-1,9,7,8,5,7,9,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,3,0,9,5,3,5,7,3,-1,-1,-1,-1,-1,-1,-1,0,7,8,0,1,7,1,5,7,-1,-1,-1,-1,-1,-1,-1,1,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,7,8,9,5,7,10,1,2,-1,-1,-1,-1,-1,-1,-1,10,1,2,9,5,0,5,3,0,5,7,3,-1,-1,-1,-1,8,0,2,8,2,5,8,5,7,10,5,2,-1,-1,-1,-1,2,10,5,2,5,3,3,5,7,-1,-1,-1,-1,-1,-1,-1,7,9,5,7,8,9,3,11,2,-1,-1,-1,-1,-1,-1,-1,9,5,7,9,7,2,9,2,0,2,7,11,-1,-1,-1,-1,2,3,11,0,1,8,1,7,8,1,5,7,-1,-1,-1,-1,11,2,1,11,1,7,7,1,5,-1,-1,-1,-1,-1,-1,-1,9,5,8,8,5,7,10,1,3,10,3,11,-1,-1,-1,-1,5,7,0,5,0,9,7,11,0,1,0,10,11,10,0,-1,11,10,0,11,0,3,10,5,0,8,0,7,5,7,0,-1,11,10,5,7,11,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,0,1,5,10,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,8,3,1,9,8,5,10,6,-1,-1,-1,-1,-1,-1,-1,1,6,5,2,6,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,6,5,1,2,6,3,0,8,-1,-1,-1,-1,-1,-1,-1,9,6,5,9,0,6,0,2,6,-1,-1,-1,-1,-1,-1,-1,5,9,8,5,8,2,5,2,6,3,2,8,-1,-1,-1,-1,2,3,11,10,6,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,0,8,11,2,0,10,6,5,-1,-1,-1,-1,-1,-1,-1,0,1,9,2,3,11,5,10,6,-1,-1,-1,-1,-1,-1,-1,5,10,6,1,9,2,9,11,2,9,8,11,-1,-1,-1,-1,6,3,11,6,5,3,5,1,3,-1,-1,-1,-1,-1,-1,-1,0,8,11,0,11,5,0,5,1,5,11,6,-1,-1,-1,-1,3,11,6,0,3,6,0,6,5,0,5,9,-1,-1,-1,-1,6,5,9,6,9,11,11,9,8,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,3,0,4,7,3,6,5,10,-1,-1,-1,-1,-1,-1,-1,1,9,0,5,10,6,8,4,7,-1,-1,-1,-1,-1,-1,-1,10,6,5,1,9,7,1,7,3,7,9,4,-1,-1,-1,-1,6,1,2,6,5,1,4,7,8,-1,-1,-1,-1,-1,-1,-1,1,2,5,5,2,6,3,0,4,3,4,7,-1,-1,-1,-1,8,4,7,9,0,5,0,6,5,0,2,6,-1,-1,-1,-1,7,3,9,7,9,4,3,2,9,5,9,6,2,6,9,-1,3,11,2,7,8,4,10,6,5,-1,-1,-1,-1,-1,-1,-1,5,10,6,4,7,2,4,2,0,2,7,11,-1,-1,-1,-1,0,1,9,4,7,8,2,3,11,5,10,6,-1,-1,-1,-1,9,2,1,9,11,2,9,4,11,7,11,4,5,10,6,-1,8,4,7,3,11,5,3,5,1,5,11,6,-1,-1,-1,-1,5,1,11,5,11,6,1,0,11,7,11,4,0,4,11,-1,0,5,9,0,6,5,0,3,6,11,6,3,8,4,7,-1,6,5,9,6,9,11,4,7,9,7,11,9,-1,-1,-1,-1,10,4,9,6,4,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,10,6,4,9,10,0,8,3,-1,-1,-1,-1,-1,-1,-1,10,0,1,10,6,0,6,4,0,-1,-1,-1,-1,-1,-1,-1,8,3,1,8,1,6,8,6,4,6,1,10,-1,-1,-1,-1,1,4,9,1,2,4,2,6,4,-1,-1,-1,-1,-1,-1,-1,3,0,8,1,2,9,2,4,9,2,6,4,-1,-1,-1,-1,0,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,3,2,8,2,4,4,2,6,-1,-1,-1,-1,-1,-1,-1,10,4,9,10,6,4,11,2,3,-1,-1,-1,-1,-1,-1,-1,0,8,2,2,8,11,4,9,10,4,10,6,-1,-1,-1,-1,3,11,2,0,1,6,0,6,4,6,1,10,-1,-1,-1,-1,6,4,1,6,1,10,4,8,1,2,1,11,8,11,1,-1,9,6,4,9,3,6,9,1,3,11,6,3,-1,-1,-1,-1,8,11,1,8,1,0,11,6,1,9,1,4,6,4,1,-1,3,11,6,3,6,0,0,6,4,-1,-1,-1,-1,-1,-1,-1,6,4,8,11,6,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,10,6,7,8,10,8,9,10,-1,-1,-1,-1,-1,-1,-1,0,7,3,0,10,7,0,9,10,6,7,10,-1,-1,-1,-1,10,6,7,1,10,7,1,7,8,1,8,0,-1,-1,-1,-1,10,6,7,10,7,1,1,7,3,-1,-1,-1,-1,-1,-1,-1,1,2,6,1,6,8,1,8,9,8,6,7,-1,-1,-1,-1,2,6,9,2,9,1,6,7,9,0,9,3,7,3,9,-1,7,8,0,7,0,6,6,0,2,-1,-1,-1,-1,-1,-1,-1,7,3,2,6,7,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,11,10,6,8,10,8,9,8,6,7,-1,-1,-1,-1,2,0,7,2,7,11,0,9,7,6,7,10,9,10,7,-1,1,8,0,1,7,8,1,10,7,6,7,10,2,3,11,-1,11,2,1,11,1,7,10,6,1,6,7,1,-1,-1,-1,-1,8,9,6,8,6,7,9,1,6,11,6,3,1,3,6,-1,0,9,1,11,6,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,8,0,7,0,6,3,11,0,11,6,0,-1,-1,-1,-1,7,11,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,8,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,1,9,11,7,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,1,9,8,3,1,11,7,6,-1,-1,-1,-1,-1,-1,-1,10,1,2,6,11,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,8,6,11,7,-1,-1,-1,-1,-1,-1,-1,2,9,0,2,10,9,6,11,7,-1,-1,-1,-1,-1,-1,-1,6,11,7,2,10,3,10,8,3,10,9,8,-1,-1,-1,-1,7,2,3,6,2,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,7,0,8,7,6,0,6,2,0,-1,-1,-1,-1,-1,-1,-1,2,7,6,2,3,7,0,1,9,-1,-1,-1,-1,-1,-1,-1,1,6,2,1,8,6,1,9,8,8,7,6,-1,-1,-1,-1,10,7,6,10,1,7,1,3,7,-1,-1,-1,-1,-1,-1,-1,10,7,6,1,7,10,1,8,7,1,0,8,-1,-1,-1,-1,0,3,7,0,7,10,0,10,9,6,10,7,-1,-1,-1,-1,7,6,10,7,10,8,8,10,9,-1,-1,-1,-1,-1,-1,-1,6,8,4,11,8,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,6,11,3,0,6,0,4,6,-1,-1,-1,-1,-1,-1,-1,8,6,11,8,4,6,9,0,1,-1,-1,-1,-1,-1,-1,-1,9,4,6,9,6,3,9,3,1,11,3,6,-1,-1,-1,-1,6,8,4,6,11,8,2,10,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,3,0,11,0,6,11,0,4,6,-1,-1,-1,-1,4,11,8,4,6,11,0,2,9,2,10,9,-1,-1,-1,-1,10,9,3,10,3,2,9,4,3,11,3,6,4,6,3,-1,8,2,3,8,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,0,4,2,4,6,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,9,0,2,3,4,2,4,6,4,3,8,-1,-1,-1,-1,1,9,4,1,4,2,2,4,6,-1,-1,-1,-1,-1,-1,-1,8,1,3,8,6,1,8,4,6,6,10,1,-1,-1,-1,-1,10,1,0,10,0,6,6,0,4,-1,-1,-1,-1,-1,-1,-1,4,6,3,4,3,8,6,10,3,0,3,9,10,9,3,-1,10,9,4,6,10,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,5,7,6,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,5,11,7,6,-1,-1,-1,-1,-1,-1,-1,5,0,1,5,4,0,7,6,11,-1,-1,-1,-1,-1,-1,-1,11,7,6,8,3,4,3,5,4,3,1,5,-1,-1,-1,-1,9,5,4,10,1,2,7,6,11,-1,-1,-1,-1,-1,-1,-1,6,11,7,1,2,10,0,8,3,4,9,5,-1,-1,-1,-1,7,6,11,5,4,10,4,2,10,4,0,2,-1,-1,-1,-1,3,4,8,3,5,4,3,2,5,10,5,2,11,7,6,-1,7,2,3,7,6,2,5,4,9,-1,-1,-1,-1,-1,-1,-1,9,5,4,0,8,6,0,6,2,6,8,7,-1,-1,-1,-1,3,6,2,3,7,6,1,5,0,5,4,0,-1,-1,-1,-1,6,2,8,6,8,7,2,1,8,4,8,5,1,5,8,-1,9,5,4,10,1,6,1,7,6,1,3,7,-1,-1,-1,-1,1,6,10,1,7,6,1,0,7,8,7,0,9,5,4,-1,4,0,10,4,10,5,0,3,10,6,10,7,3,7,10,-1,7,6,10,7,10,8,5,4,10,4,8,10,-1,-1,-1,-1,6,9,5,6,11,9,11,8,9,-1,-1,-1,-1,-1,-1,-1,3,6,11,0,6,3,0,5,6,0,9,5,-1,-1,-1,-1,0,11,8,0,5,11,0,1,5,5,6,11,-1,-1,-1,-1,6,11,3,6,3,5,5,3,1,-1,-1,-1,-1,-1,-1,-1,1,2,10,9,5,11,9,11,8,11,5,6,-1,-1,-1,-1,0,11,3,0,6,11,0,9,6,5,6,9,1,2,10,-1,11,8,5,11,5,6,8,0,5,10,5,2,0,2,5,-1,6,11,3,6,3,5,2,10,3,10,5,3,-1,-1,-1,-1,5,8,9,5,2,8,5,6,2,3,8,2,-1,-1,-1,-1,9,5,6,9,6,0,0,6,2,-1,-1,-1,-1,-1,-1,-1,1,5,8,1,8,0,5,6,8,3,8,2,6,2,8,-1,1,5,6,2,1,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,6,1,6,10,3,8,6,5,6,9,8,9,6,-1,10,1,0,10,0,6,9,5,0,5,6,0,-1,-1,-1,-1,0,3,8,5,6,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,10,5,6,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,7,5,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,11,5,10,11,7,5,8,3,0,-1,-1,-1,-1,-1,-1,-1,5,11,7,5,10,11,1,9,0,-1,-1,-1,-1,-1,-1,-1,10,7,5,10,11,7,9,8,1,8,3,1,-1,-1,-1,-1,11,1,2,11,7,1,7,5,1,-1,-1,-1,-1,-1,-1,-1,0,8,3,1,2,7,1,7,5,7,2,11,-1,-1,-1,-1,9,7,5,9,2,7,9,0,2,2,11,7,-1,-1,-1,-1,7,5,2,7,2,11,5,9,2,3,2,8,9,8,2,-1,2,5,10,2,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,8,2,0,8,5,2,8,7,5,10,2,5,-1,-1,-1,-1,9,0,1,5,10,3,5,3,7,3,10,2,-1,-1,-1,-1,9,8,2,9,2,1,8,7,2,10,2,5,7,5,2,-1,1,3,5,3,7,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,8,7,0,7,1,1,7,5,-1,-1,-1,-1,-1,-1,-1,9,0,3,9,3,5,5,3,7,-1,-1,-1,-1,-1,-1,-1,9,8,7,5,9,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,5,8,4,5,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,5,0,4,5,11,0,5,10,11,11,3,0,-1,-1,-1,-1,0,1,9,8,4,10,8,10,11,10,4,5,-1,-1,-1,-1,10,11,4,10,4,5,11,3,4,9,4,1,3,1,4,-1,2,5,1,2,8,5,2,11,8,4,5,8,-1,-1,-1,-1,0,4,11,0,11,3,4,5,11,2,11,1,5,1,11,-1,0,2,5,0,5,9,2,11,5,4,5,8,11,8,5,-1,9,4,5,2,11,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,5,10,3,5,2,3,4,5,3,8,4,-1,-1,-1,-1,5,10,2,5,2,4,4,2,0,-1,-1,-1,-1,-1,-1,-1,3,10,2,3,5,10,3,8,5,4,5,8,0,1,9,-1,5,10,2,5,2,4,1,9,2,9,4,2,-1,-1,-1,-1,8,4,5,8,5,3,3,5,1,-1,-1,-1,-1,-1,-1,-1,0,4,5,1,0,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,8,4,5,8,5,3,9,0,5,0,3,5,-1,-1,-1,-1,9,4,5,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,11,7,4,9,11,9,10,11,-1,-1,-1,-1,-1,-1,-1,0,8,3,4,9,7,9,11,7,9,10,11,-1,-1,-1,-1,1,10,11,1,11,4,1,4,0,7,4,11,-1,-1,-1,-1,3,1,4,3,4,8,1,10,4,7,4,11,10,11,4,-1,4,11,7,9,11,4,9,2,11,9,1,2,-1,-1,-1,-1,9,7,4,9,11,7,9,1,11,2,11,1,0,8,3,-1,11,7,4,11,4,2,2,4,0,-1,-1,-1,-1,-1,-1,-1,11,7,4,11,4,2,8,3,4,3,2,4,-1,-1,-1,-1,2,9,10,2,7,9,2,3,7,7,4,9,-1,-1,-1,-1,9,10,7,9,7,4,10,2,7,8,7,0,2,0,7,-1,3,7,10,3,10,2,7,4,10,1,10,0,4,0,10,-1,1,10,2,8,7,4,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,7,1,3,-1,-1,-1,-1,-1,-1,-1,4,9,1,4,1,7,0,8,1,8,7,1,-1,-1,-1,-1,4,0,3,7,4,3,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,4,8,7,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,9,10,8,10,11,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,11,9,10,-1,-1,-1,-1,-1,-1,-1,0,1,10,0,10,8,8,10,11,-1,-1,-1,-1,-1,-1,-1,3,1,10,11,3,10,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,2,11,1,11,9,9,11,8,-1,-1,-1,-1,-1,-1,-1,3,0,9,3,9,11,1,2,9,2,11,9,-1,-1,-1,-1,0,2,11,8,0,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,3,2,11,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,10,8,9,-1,-1,-1,-1,-1,-1,-1,9,10,2,0,9,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,2,3,8,2,8,10,0,1,8,1,10,8,-1,-1,-1,-1,1,10,2,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,1,3,8,9,1,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,9,1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,0,3,8,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1,-1]);


  var EDGES = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
  var CORNER = [[0,0,0],[1,0,0],[1,1,0],[0,1,0],[0,0,1],[1,0,1],[1,1,1],[0,1,1]];

  function sdBox(x, y, z, bx, by, bz) {
    var qx = Math.abs(x) - bx, qy = Math.abs(y) - by, qz = Math.abs(z) - bz;
    var ax = Math.max(qx, 0), ay = Math.max(qy, 0), az = Math.max(qz, 0);
    return Math.hypot(ax, ay, az) + Math.min(Math.max(qx, qy, qz), 0);
  }

  /* Positive inside. Pages sit inside two boards, with a cloth spine on the left. */
  function field(x, y, z) {
    var pages = sdBox(x + 0.02, y, z, 0.62, 0.96, 0.10);
    var front = sdBox(x, y, z - 0.098, 0.70, 1.04, 0.026);
    var back = sdBox(x, y, z + 0.098, 0.70, 1.04, 0.026);
    var spine = sdBox(x + 0.62, y, z, 0.075, 1.04, 0.125);
    return -Math.min(pages, front, back, spine);
  }

  function buildBookMesh() {
    var nx = 28, ny = 36, nz = 16;
    var x0 = -0.95, x1 = 0.92, y0 = -1.22, y1 = 1.22, z0 = -0.26, z1 = 0.26;
    var dx = (x1 - x0) / nx, dy = (y1 - y0) / ny, dz = (z1 - z0) / nz;
    var sx = nx + 1, sy = ny + 1;
    var grid = new Float32Array(sx * sy * (nz + 1));
    function gid(i, j, k) { return i + j * sx + k * sx * sy; }
    function at(i, j, k) { return grid[gid(i, j, k)]; }
    var i, j, k;
    for (k = 0; k <= nz; k++) {
      for (j = 0; j <= ny; j++) {
        for (i = 0; i <= nx; i++) {
          grid[gid(i, j, k)] = field(x0 + i * dx, y0 + j * dy, z0 + k * dz);
        }
      }
    }
    var pos = [];
    var map = new Map();
    function cornerPoint(i, j, k, c) {
      var o = CORNER[c];
      return [x0 + (i + o[0]) * dx, y0 + (j + o[1]) * dy, z0 + (k + o[2]) * dz];
    }
    function cornerId(i, j, k, c) {
      var o = CORNER[c];
      return (i + o[0]) + (j + o[1]) * sx + (k + o[2]) * sx * sy;
    }
    function vertex(i, j, k, e, vals) {
      var a = EDGES[e][0], b = EDGES[e][1];
      var ia = cornerId(i, j, k, a), ib = cornerId(i, j, k, b);
      var key = ia < ib ? ia + "," + ib : ib + "," + ia;
      var hit = map.get(key);
      if (hit !== undefined) return hit;
      var pa = cornerPoint(i, j, k, a), pb = cornerPoint(i, j, k, b);
      var va = vals[a], vb = vals[b];
      var mu = (Math.abs(va - vb) < 1e-8) ? 0.5 : (0 - va) / (vb - va);
      if (mu < 0) mu = 0; else if (mu > 1) mu = 1;
      var idx = pos.length / 3;
      pos.push(pa[0] + mu * (pb[0] - pa[0]), pa[1] + mu * (pb[1] - pa[1]), pa[2] + mu * (pb[2] - pa[2]));
      map.set(key, idx);
      return idx;
    }
    var idx = [];
    var outward = 0, inward = 0;
    for (k = 0; k < nz; k++) {
      for (j = 0; j < ny; j++) {
        for (i = 0; i < nx; i++) {
          var vals = [
            at(i, j, k), at(i + 1, j, k), at(i + 1, j + 1, k), at(i, j + 1, k),
            at(i, j, k + 1), at(i + 1, j, k + 1), at(i + 1, j + 1, k + 1), at(i, j + 1, k + 1)
          ];
          var cube = 0;
          for (var c = 0; c < 8; c++) if (vals[c] < 0) cube |= (1 << c);
          var bits = EDGE[cube];
          if (!bits) continue;
          var base = cube * 16;
          for (var t = 0; TRI[base + t] !== -1; t += 3) {
            var i0 = vertex(i, j, k, TRI[base + t], vals);
            var i1 = vertex(i, j, k, TRI[base + t + 1], vals);
            var i2 = vertex(i, j, k, TRI[base + t + 2], vals);
            var ax = pos[i1 * 3] - pos[i0 * 3], ay = pos[i1 * 3 + 1] - pos[i0 * 3 + 1], az = pos[i1 * 3 + 2] - pos[i0 * 3 + 2];
            var bx = pos[i2 * 3] - pos[i0 * 3], by = pos[i2 * 3 + 1] - pos[i0 * 3 + 1], bz = pos[i2 * 3 + 2] - pos[i0 * 3 + 2];
            var nxv = ay * bz - az * by, nyv = az * bx - ax * bz, nzv = ax * by - ay * bx;
            var cx = (pos[i0 * 3] + pos[i1 * 3] + pos[i2 * 3]) / 3;
            var cy = (pos[i0 * 3 + 1] + pos[i1 * 3 + 1] + pos[i2 * 3 + 1]) / 3;
            var cz = (pos[i0 * 3 + 2] + pos[i1 * 3 + 2] + pos[i2 * 3 + 2]) / 3;
            if (nxv * cx + nyv * cy + nzv * cz >= 0) outward++; else inward++;
            idx.push(i0, i1, i2);
          }
        }
      }
    }
    if (inward > outward) {
      for (var s = 0; s < idx.length; s += 3) {
        var tmp = idx[s]; idx[s] = idx[s + 1]; idx[s + 1] = tmp;
      }
    }
    var nrm = new Float32Array(pos.length);
    for (s = 0; s < idx.length; s += 3) {
      i0 = idx[s]; i1 = idx[s + 1]; i2 = idx[s + 2];
      ax = pos[i1 * 3] - pos[i0 * 3]; ay = pos[i1 * 3 + 1] - pos[i0 * 3 + 1]; az = pos[i1 * 3 + 2] - pos[i0 * 3 + 2];
      bx = pos[i2 * 3] - pos[i0 * 3]; by = pos[i2 * 3 + 1] - pos[i0 * 3 + 1]; bz = pos[i2 * 3 + 2] - pos[i0 * 3 + 2];
      nxv = ay * bz - az * by; nyv = az * bx - ax * bz; nzv = ax * by - ay * bx;
      nrm[i0 * 3] += nxv; nrm[i0 * 3 + 1] += nyv; nrm[i0 * 3 + 2] += nzv;
      nrm[i1 * 3] += nxv; nrm[i1 * 3 + 1] += nyv; nrm[i1 * 3 + 2] += nzv;
      nrm[i2 * 3] += nxv; nrm[i2 * 3 + 1] += nyv; nrm[i2 * 3 + 2] += nzv;
    }
    for (i = 0; i < nrm.length; i += 3) {
      var len = Math.hypot(nrm[i], nrm[i + 1], nrm[i + 2]) || 1;
      nrm[i] /= len; nrm[i + 1] /= len; nrm[i + 2] /= len;
    }
    return {
      pos: new Float32Array(pos),
      nrm: nrm,
      idx: new Uint32Array(idx),
      tris: idx.length / 3
    };
  }

  /* Bridson poisson disk. The points become a grain texture so fibers do not clump. */
  function poissonDisk(w, h, radius) {
    var cell = radius / Math.SQRT2;
    var gw = Math.ceil(w / cell), gh = Math.ceil(h / cell);
    var grid = new Int32Array(gw * gh);
    for (var n = 0; n < grid.length; n++) grid[n] = -1;
    var pts = [], active = [];
    function ok(x, y) {
      var cx = Math.floor(x / cell), cy = Math.floor(y / cell);
      for (var yy = cy - 2; yy <= cy + 2; yy++) {
        for (var xx = cx - 2; xx <= cx + 2; xx++) {
          if (xx < 0 || yy < 0 || xx >= gw || yy >= gh) continue;
          var id = grid[yy * gw + xx];
          if (id < 0) continue;
          var dx = pts[id][0] - x, dy = pts[id][1] - y;
          if (dx * dx + dy * dy < radius * radius) return false;
        }
      }
      return true;
    }
    function put(x, y) {
      var id = pts.length;
      pts.push([x, y]);
      active.push(id);
      grid[Math.floor(y / cell) * gw + Math.floor(x / cell)] = id;
    }
    put(Math.random() * w, Math.random() * h);
    while (active.length) {
      var ai = (Math.random() * active.length) | 0;
      var p = pts[active[ai]], placed = false;
      for (var k = 0; k < 28; k++) {
        var ang = Math.random() * Math.PI * 2;
        var rad = radius * (1 + Math.random());
        var x = p[0] + Math.cos(ang) * rad, y = p[1] + Math.sin(ang) * rad;
        if (x < 0 || y < 0 || x >= w || y >= h || !ok(x, y)) continue;
        put(x, y);
        placed = true;
        break;
      }
      if (!placed) active.splice(ai, 1);
    }
    return pts;
  }

  function hash(ix, iy) {
    var n = (ix * 374761393 + iy * 668265263) | 0;
    n = (n ^ (n >> 13)) * 1274126177;
    return ((n ^ (n >> 16)) >>> 0) / 4294967295;
  }
  function noise(x, y) {
    var x0 = Math.floor(x), y0 = Math.floor(y);
    var tx = x - x0, ty = y - y0;
    tx = tx * tx * (3 - 2 * tx); ty = ty * ty * (3 - 2 * ty);
    var a = hash(x0, y0), b = hash(x0 + 1, y0), c = hash(x0, y0 + 1), d = hash(x0 + 1, y0 + 1);
    return a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty;
  }

  function mul(a, b) {
    var o = new Float32Array(16);
    for (var c = 0; c < 4; c++) {
      for (var r = 0; r < 4; r++) {
        o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
      }
    }
    return o;
  }
  function perspective(fovy, aspect, near, far) {
    var f = 1 / Math.tan(fovy / 2), nf = 1 / (near - far);
    return new Float32Array([
      f / aspect, 0, 0, 0,
      0, f, 0, 0,
      0, 0, (far + near) * nf, -1,
      0, 0, (2 * far * near) * nf, 0
    ]);
  }
  function lookAt(eye, center, up) {
    var z0 = eye[0] - center[0], z1 = eye[1] - center[1], z2 = eye[2] - center[2];
    var len = Math.hypot(z0, z1, z2) || 1;
    z0 /= len; z1 /= len; z2 /= len;
    var x0 = up[1] * z2 - up[2] * z1, x1 = up[2] * z0 - up[0] * z2, x2 = up[0] * z1 - up[1] * z0;
    len = Math.hypot(x0, x1, x2) || 1;
    x0 /= len; x1 /= len; x2 /= len;
    var y0 = z1 * x2 - z2 * x1, y1 = z2 * x0 - z0 * x2, y2 = z0 * x1 - z1 * x0;
    return new Float32Array([
      x0, y0, z0, 0,
      x1, y1, z1, 0,
      x2, y2, z2, 0,
      -(x0 * eye[0] + x1 * eye[1] + x2 * eye[2]),
      -(y0 * eye[0] + y1 * eye[1] + y2 * eye[2]),
      -(z0 * eye[0] + z1 * eye[1] + z2 * eye[2]),
      1
    ]);
  }
  function modelMatrix(yaw, pitch, lift) {
    var cy = Math.cos(yaw), sy = Math.sin(yaw);
    var cx = Math.cos(pitch), sx = Math.sin(pitch);
    var Ry = new Float32Array([cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1]);
    var Rx = new Float32Array([1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1]);
    var m = mul(Rx, Ry);
    m[13] = lift || 0;
    return m;
  }

  var VS = "#version 300 es\n" +
    "layout(location=0) in vec3 aPos;\n" +
    "layout(location=1) in vec3 aNrm;\n" +
    "uniform mat4 uMvp;\n" +
    "uniform mat4 uModel;\n" +
    "uniform vec3 uCamObj;\n" +
    "out vec3 vPos;\n" +
    "out vec3 vObjN;\n" +
    "out vec3 vN;\n" +
    "out vec3 vWorld;\n" +
    "out vec3 vViewObj;\n" +
    "void main(){\n" +
    "  vPos = aPos;\n" +
    "  vObjN = aNrm;\n" +
    "  vN = mat3(uModel) * aNrm;\n" +
    "  vWorld = (uModel * vec4(aPos, 1.0)).xyz;\n" +
    "  vViewObj = normalize(uCamObj - aPos);\n" +
    "  gl_Position = uMvp * vec4(aPos, 1.0);\n" +
    "}\n";

  var FS = "#version 300 es\n" +
    "precision highp float;\n" +
    "in vec3 vPos;\n" +
    "in vec3 vObjN;\n" +
    "in vec3 vN;\n" +
    "in vec3 vWorld;\n" +
    "in vec3 vViewObj;\n" +
    "uniform sampler2D uCover;\n" +
    "uniform sampler2D uPoisson;\n" +
    "uniform sampler2D uFlow;\n" +
    "uniform float uTime;\n" +
    "uniform vec3 uCloth;\n" +
    "uniform vec3 uEye;\n" +
    "out vec4 outColor;\n" +
    "vec3 blackbody(float k){\n" +
    "  float t = max(k * 0.01, 10.0);\n" +
    "  float tr = max(t - 60.0, 1.0);\n" +
    "  float r = t <= 66.0 ? 255.0 : 329.69873 * pow(tr, -0.13320476);\n" +
    "  float g = t <= 66.0 ? 99.470803 * log(t) - 161.11957 : 288.12217 * pow(tr, -0.07551485);\n" +
    "  float tb = max(t - 10.0, 1.0);\n" +
    "  float b = t >= 66.0 ? 255.0 : (t <= 19.0 ? 0.0 : 138.51773 * log(tb) - 305.0448);\n" +
    "  return clamp(vec3(r, g, b) / 255.0, 0.0, 1.0);\n" +
    "}\n" +
    "vec3 triplanar(vec3 p, vec3 n, float scale){\n" +
    "  vec3 w = pow(abs(n), vec3(4.0));\n" +
    "  w /= max(w.x + w.y + w.z, 1e-4);\n" +
    "  float sx = texture(uPoisson, p.yz * scale).r;\n" +
    "  float sy = texture(uPoisson, p.xz * scale).r;\n" +
    "  float sz = texture(uPoisson, p.xy * scale).r;\n" +
    "  float g = sx * w.x + sy * w.y + sz * w.z;\n" +
    "  vec3 paper = vec3(0.95, 0.91, 0.82);\n" +
    "  paper *= mix(0.9, 1.0, g);\n" +
    "  float sheet = abs(fract(p.z * 86.0) - 0.5);\n" +
    "  paper *= mix(0.88, 1.0, smoothstep(0.0, 0.2, sheet));\n" +
    "  return paper;\n" +
    "}\n" +
    "float coverHeight(vec2 uv){\n" +
    "  vec3 c = texture(uCover, uv).rgb;\n" +
    "  float l = dot(c, vec3(0.299, 0.587, 0.114));\n" +
    "  float grain = texture(uPoisson, uv * 9.0).r;\n" +
    "  return clamp(l * 0.72 + grain * 0.28, 0.0, 1.0);\n" +
    "}\n" +
    "vec2 parallax(vec2 uv, vec3 viewObj){\n" +
    "  vec3 t = vec3(1.0, 0.0, 0.0);\n" +
    "  vec3 b = vec3(0.0, 1.0, 0.0);\n" +
    "  vec3 viewTS = normalize(vec3(dot(viewObj, t), dot(viewObj, b), dot(viewObj, vec3(0.0, 0.0, 1.0))));\n" +
    "  const int STEPS = 14;\n" +
    "  float layer = 1.0 / float(STEPS);\n" +
    "  vec2 delta = viewTS.xy / max(viewTS.z, 0.35) * 0.007;\n" +
    "  float h = 1.0;\n" +
    "  vec2 p = uv;\n" +
    "  for (int i = 0; i < STEPS; i++){\n" +
    "    if (h < coverHeight(p)) break;\n" +
    "    h -= layer;\n" +
    "    p -= delta * layer;\n" +
    "  }\n" +
    "  vec2 prev = p + delta * layer;\n" +
    "  float h1 = coverHeight(prev);\n" +
    "  float h2 = coverHeight(p);\n" +
    "  float a = h + layer;\n" +
    "  float after = h;\n" +
    "  float w = (a - h1) / max((a - h1) - (after - h2), 1e-4);\n" +
    "  return mix(prev, p, clamp(w, 0.0, 1.0));\n" +
    "}\n" +
    "void main(){\n" +
    "  vec3 n = normalize(vN);\n" +
    "  vec3 on = normalize(vObjN);\n" +
    "  vec3 v = normalize(uEye - vWorld);\n" +
    "  float front = smoothstep(0.28, 0.72, on.z);\n" +
    "  float back = smoothstep(0.28, 0.72, -on.z);\n" +
    "  float spine = smoothstep(0.22, 0.68, -on.x);\n" +
    "  float edge = clamp(1.0 - front - back - spine, 0.0, 1.0);\n" +
    "  vec2 uv = vec2(vPos.x / 1.40 + 0.5, vPos.y / 2.08 + 0.5);\n" +
    "  uv = clamp(uv, 0.001, 0.999);\n" +
    "  vec2 uvp = uv;\n" +
    "  if (front > 0.65) {\n" +
    "    vec2 shifted = parallax(uv, normalize(vViewObj));\n" +
    "    float edgeMask = smoothstep(0.08, 0.62, length(uv - 0.5));\n" +
    "    uvp = mix(uv, shifted, edgeMask * 0.22);\n" +
    "  }\n" +
    "  vec3 printed = texture(uCover, uvp).rgb;\n" +
    "  float grain = texture(uPoisson, vPos.xy * 5.0 + vPos.yz).r;\n" +
    "  vec3 pages = triplanar(vPos, on, 6.0);\n" +
    "  float weave = texture(uPoisson, vPos.yz * 11.0).r;\n" +
    "  vec3 cloth = uCloth * (0.78 + 0.22 * weave);\n" +
    "  float wsum = max(front + back + spine + edge, 1e-3);\n" +
    "  vec3 albedo = (printed * front + cloth * back + cloth * spine + pages * edge) / wsum;\n" +
    "  vec2 flow = texture(uFlow, vPos.xy * 0.3 + 0.5).rg * 2.0 - 1.0;\n" +
    "  vec3 key = blackbody(5300.0);\n" +
    "  vec3 fill = blackbody(6800.0);\n" +
    "  vec3 rimCol = blackbody(4300.0);\n" +
    "  vec3 Lk = normalize(vec3(-0.55, 0.86, 0.72));\n" +
    "  vec3 Lf = normalize(vec3(0.82, 0.12, 0.46));\n" +
    "  vec3 Lr = normalize(vec3(0.15, 0.35, -0.9));\n" +
    "  float wrapK = clamp(dot(n, Lk) * 0.62 + 0.38, 0.0, 1.0);\n" +
    "  float wrapF = clamp(dot(n, Lf) * 0.45 + 0.55, 0.0, 1.0);\n" +
    "  float rim = clamp(dot(n, Lr), 0.0, 1.0);\n" +
    "  float hinge = smoothstep(0.16, 0.0, abs(vPos.x + 0.58)) * smoothstep(-0.02, 0.1, vPos.z);\n" +
    "  float crease = smoothstep(0.06, 0.0, abs(abs(vPos.z) - 0.1)) * edge;\n" +
    "  float foot = smoothstep(-0.72, -1.04, vPos.y);\n" +
    "  float ao = clamp(1.0 - hinge * 0.38 - crease * 0.28 - foot * 0.16, 0.62, 1.0);\n" +
    "  vec3 H = normalize(Lk + v + vec3(flow, 0.0) * 0.08);\n" +
    "  float spec = pow(clamp(dot(n, H), 0.0, 1.0), mix(48.0, 90.0, front));\n" +
    "  float fres = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0);\n" +
    "  vec3 studio = key * wrapK + fill * wrapF * 0.42;\n" +
    "  vec3 color = albedo * studio * ao;\n" +
    "  color = mix(color, printed * (0.94 + 0.08 * wrapK) * ao, front * 0.72);\n" +
    "  color += key * spec * mix(0.03, 0.07, max(front, spine));\n" +
    "  color += rimCol * rim * fres * 0.12;\n" +
    "  color += vec3(0.04) * grain * edge;\n" +
    "  outColor = vec4(color, 1.0);\n" +
    "}\n";

  if (!run) return { buildBookMesh: buildBookMesh, field: field };

  if (!document.querySelector(".a-vol img, .book-cover img, .row-cover img")) return;

  var canvas = document.createElement("canvas");
  var gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: false, antialias: true, preserveDrawingBuffer: true });
  if (!gl) return;
  function compile(type, src) {
    var s = gl.createShader(type);
    gl.shaderSource(s, src);
    gl.compileShader(s);
    if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
      console.warn(gl.getShaderInfoLog(s));
      return null;
    }
    return s;
  }
  var vs = compile(gl.VERTEX_SHADER, VS);
  var fs = compile(gl.FRAGMENT_SHADER, FS);
  if (!vs || !fs) return;
  var prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn(gl.getProgramInfoLog(prog));
    return;
  }
  gl.useProgram(prog);
  var mesh = buildBookMesh();
  if (!mesh.tris) return;
  var vbo = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  var inter = new Float32Array(mesh.pos.length / 3 * 6);
  for (var i = 0, w = 0; i < mesh.pos.length; i += 3) {
    inter[w++] = mesh.pos[i]; inter[w++] = mesh.pos[i + 1]; inter[w++] = mesh.pos[i + 2];
    inter[w++] = mesh.nrm[i]; inter[w++] = mesh.nrm[i + 1]; inter[w++] = mesh.nrm[i + 2];
  }
  gl.bufferData(gl.ARRAY_BUFFER, inter, gl.STATIC_DRAW);
  var ibo = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.idx, gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.cullFace(gl.BACK);
  gl.clearColor(0, 0, 0, 0);

  var uMvp = gl.getUniformLocation(prog, "uMvp");
  var uModel = gl.getUniformLocation(prog, "uModel");
  var uCam = gl.getUniformLocation(prog, "uCamObj");
  var uEye = gl.getUniformLocation(prog, "uEye");
  var uTime = gl.getUniformLocation(prog, "uTime");
  var uCloth = gl.getUniformLocation(prog, "uCloth");
  gl.uniform1i(gl.getUniformLocation(prog, "uCover"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "uPoisson"), 1);
  gl.uniform1i(gl.getUniformLocation(prog, "uFlow"), 2);

  function tex2d(unit, data, w, h, filter) {
    var t = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.REPEAT);
    return t;
  }
  var PW = 128, PH = 128;
  var pts = poissonDisk(PW, PH, 3.4);
  var grain = new Uint8Array(PW * PH * 4);
  pts.forEach(function (p) {
    var x = p[0] | 0, y = p[1] | 0;
    for (var oy = -1; oy <= 1; oy++) {
      for (var ox = -1; ox <= 1; ox++) {
        var xx = (x + ox + PW) % PW, yy = (y + oy + PH) % PH;
        var a = (ox === 0 && oy === 0) ? 255 : 150;
        var o = (yy * PW + xx) * 4;
        if (grain[o] < a) { grain[o] = grain[o + 1] = grain[o + 2] = a; grain[o + 3] = 255; }
      }
    }
  });
  tex2d(1, grain, PW, PH, gl.LINEAR);

  var FW = 64, FH = 64;
  var flow = new Uint8Array(FW * FH * 4);
  for (var fy = 0; fy < FH; fy++) {
    for (var fx = 0; fx < FW; fx++) {
      var e = 0.35;
      var h0x = noise(fx * 0.13 + e, fy * 0.13) - noise(fx * 0.13 - e, fy * 0.13);
      var h0y = noise(fx * 0.13, fy * 0.13 + e) - noise(fx * 0.13, fy * 0.13 - e);
      var vx = -h0y, vy = h0x;
      var fl = Math.hypot(vx, vy) || 1;
      vx /= fl; vy /= fl;
      var o = (fy * FW + fx) * 4;
      flow[o] = (vx * 0.5 + 0.5) * 255;
      flow[o + 1] = (vy * 0.5 + 0.5) * 255;
      flow[o + 2] = 128;
      flow[o + 3] = 255;
    }
  }
  tex2d(2, flow, FW, FH, gl.LINEAR);

  var eye = [-1.05, 0.62, 4.2];
  var view = lookAt(eye, [0, 0, 0], [0, 1, 0]);
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var books = [];
  var running = false;

  function clothOf(img) {
    try {
      var c = document.createElement("canvas");
      c.width = 8; c.height = 8;
      var g = c.getContext("2d", { willReadFrequently: true });
      g.drawImage(img, 0, 0, 8, 8);
      var d = g.getImageData(0, 0, 4, 8).data;
      var r = 0, gc = 0, b = 0, n = 0;
      for (var p = 0; p < d.length; p += 4) { r += d[p]; gc += d[p + 1]; b += d[p + 2]; n++; }
      return [Math.min(0.45, (r / n / 255) * 0.65 + 0.05), Math.min(0.28, (gc / n / 255) * 0.5 + 0.02), Math.min(0.22, (b / n / 255) * 0.45 + 0.015)];
    } catch (err) {
      return [0.22, 0.07, 0.05];
    }
  }

  function sizeFor(img) {
    if (img.closest(".row-cover")) return [240, 360];
    if (img.closest(".book-cover")) return [480, 720];
    return [320, 480];
  }

  function forge(img) {
    if (img.dataset.forged) return;
    if (!img.complete || !img.naturalWidth) return;
    img.dataset.forged = "1";
    var dim = sizeFor(img);
    var show = document.createElement("canvas");
    show.className = "cover book-stage";
    show.width = dim[0];
    show.height = dim[1];
    show.setAttribute("aria-hidden", "true");
    img.insertAdjacentElement("afterend", show);
    var host = img.closest(".a-vol, .book-cover, .row-cover");
    if (host) host.classList.add("is-forged");
    var product = !img.closest(".a-vol");
    var book = {
      img: img,
      show: show,
      product: product,
      yaw: product ? 0.5 : 0.42,
      pitch: product ? 0.2 : 0.13,
      lift: product ? -0.04 : 0.16,
      targetYaw: 0,
      targetPitch: 0,
      cloth: clothOf(img),
      tex: null,
      visible: true,
      hover: false,
      last: 0,
      dirty: true
    };
    book.targetYaw = book.yaw;
    book.targetPitch = book.pitch;
    var tex = gl.createTexture();
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    book.tex = tex;
    books.push(book);
    var el = img.closest(".a-vol") || img.closest(".row-cover") || img.closest(".book-cover");
    if (el && !reduce) {
      el.addEventListener("pointermove", function (ev) {
        var r = el.getBoundingClientRect();
        var px = (ev.clientX - r.left) / r.width - 0.5;
        var py = (ev.clientY - r.top) / r.height - 0.5;
        book.targetYaw = book.yaw + px * 0.22;
        book.targetPitch = book.pitch - py * 0.1;
        book.hover = true;
        book.dirty = true;
        kick();
      });
      el.addEventListener("pointerleave", function () {
        book.targetYaw = book.yaw;
        book.targetPitch = book.pitch;
        book.hover = false;
        book.dirty = true;
        kick();
      });
    }
    book.dirty = true;
  }

  function renderBook(book, time) {
    var w = book.show.width, h = book.show.height;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    var aspect = w / h;
    var proj = perspective(36 * Math.PI / 180, aspect, 0.1, 24);
    var model = modelMatrix(book.targetYaw, book.targetPitch, book.lift);
    var mvp = mul(proj, mul(view, model));
    gl.uniformMatrix4fv(uMvp, false, mvp);
    gl.uniformMatrix4fv(uModel, false, model);
    var cam = [
      model[0] * eye[0] + model[4] * eye[1] + model[8] * eye[2],
      model[1] * eye[0] + model[5] * eye[1] + model[9] * eye[2],
      model[2] * eye[0] + model[6] * eye[1] + model[10] * eye[2]
    ];
    gl.uniform3fv(uCam, cam);
    gl.uniform3fv(uEye, eye);
    gl.uniform1f(uTime, 0.35);
    gl.uniform3fv(uCloth, book.cloth);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, book.tex);
    gl.drawElements(gl.TRIANGLES, mesh.idx.length, gl.UNSIGNED_INT, 0);
    var ctx = book.show.getContext("2d");
    ctx.clearRect(0, 0, w, h);
    if (!book.product) {
      var shade = ctx.createRadialGradient(w * 0.5, h * 0.93, w * 0.04, w * 0.5, h * 0.93, w * 0.34);
      shade.addColorStop(0, "rgba(12, 8, 6, 0.38)");
      shade.addColorStop(1, "rgba(12, 8, 6, 0)");
      ctx.fillStyle = shade;
      ctx.fillRect(0, h * 0.82, w, h * 0.18);
    }
    ctx.drawImage(canvas, 0, 0);
    book.dirty = false;
    book.last = time;
  }

  function frame(time) {
    running = false;
    var again = false;
    for (var i = 0; i < books.length; i++) {
      var b = books[i];
      if (!b.visible) continue;
      var yaw = b._yaw == null ? b.targetYaw : b._yaw;
      var pitch = b._pitch == null ? b.targetPitch : b._pitch;
      yaw += (b.targetYaw - yaw) * 0.14;
      pitch += (b.targetPitch - pitch) * 0.14;
      var moving = b._yaw == null || Math.abs(yaw - b._yaw) > 0.0015 || Math.abs(pitch - b._pitch) > 0.0015;
      b._yaw = yaw;
      b._pitch = pitch;
      if (b.dirty || moving || b.hover) {
        var keepY = b.targetYaw, keepP = b.targetPitch;
        b.targetYaw = yaw;
        b.targetPitch = pitch;
        renderBook(b, time);
        b.targetYaw = keepY;
        b.targetPitch = keepP;
      }
      if (b.hover || moving) again = true;
    }
    if (again) kick();
  }
  function kick() {
    if (!running) { running = true; requestAnimationFrame(frame); }
  }

  function consider(img) {
    if (img.dataset.forged) return;
    var go = function () { forge(img); kick(); };
    if (img.complete && img.naturalWidth) go();
    else img.addEventListener("load", go, { once: true });
  }

  var imgs = [].slice.call(document.querySelectorAll(".a-vol img.cover, .book-cover img.cover, .row-cover img.cover"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        var img = e.target;
        var book = null;
        for (var i = 0; i < books.length; i++) if (books[i].img === img) book = books[i];
        if (e.isIntersecting) {
          if (book) { book.visible = true; book.dirty = true; kick(); }
          else consider(img);
        } else if (book) book.visible = false;
      });
    }, { rootMargin: "200px" });
    imgs.forEach(function (img) { io.observe(img); });
  } else {
    imgs.forEach(consider);
    kick();
  }
});
