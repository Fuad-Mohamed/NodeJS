import * as fs from "fs/promises";

try {
  //creating a directory
  //   await fs.mkdir("c:\\nodeJS\\PromiseApi", { recursive: true });
  //   console.log("Folder Created");
  // Reading From a Directory
  //
  //Removing a directory
  //   await fs.rmdir("c:\\nodeJS\\Courses");
  //   console.log("Directory removed");
  //creating and writing to a file
  //   await fs.writeFile("README.md", "Hello From Node Js");
  //   console.log("File Created");
  //Reading a file
  //   const data = await fs.readFile("README.md", "utf-8");
  //   console.log(data);
  //appending data to a file
  //   await fs.appendFile("README.md", "\nHello To The King Himself, Fuad Mohamed");
  //   console.log("Appended Successfully");
  //Copying File Content To another
  //   await fs.copyFile("README.md", "info.txt");
  //   console.log("Copied Successfully");
  //Getting File Information(Statistics)

  const info = await fs.stat("info.txt");
  console.log(info.isFile());
} catch (error) {
  console.log(error);
}
