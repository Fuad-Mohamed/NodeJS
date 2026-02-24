import path from "path";
// console.log(
//   path.basename(
//     "C:\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise\\app.js",
//     ".js",
//   ),
// );

// console.log(
//   path.dirname("C:\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise\\app.js"),
// );
// console.log(
//   path.extname("C:\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise\\app.js"),
// );
//
// console.log(
//   path.join(
//     "C:",
//     "Users",
//     "fuadm",
//     "OneDrive",
//     "Desktop",
//     "Just Practise",
//     "app.js",
//     "..",
//   ),
// );

// console.log(
//   path.normalize(
//     "C:\\\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise//\\app.js",
//   ),
// );

console.log(
  path.parse("C:\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise\\app.js").dir,
);
// console.log(
//   path.format({
//     root: "C:\\",
//     dir: "C:\\Users\\fuadm\\OneDrive\\Desktop\\Just Practise",
//     base: "app.js",
//     ext: ".js",
//     name: "app",
//   }),
// );
