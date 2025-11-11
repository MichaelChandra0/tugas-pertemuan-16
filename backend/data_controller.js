import fs from "fs";

const read = () => {
  fs.readFile("data.json", "utf-8", (err, data) => {
    if (err) throw err;

    // const jsondata = JSON.parse(data);
    // return jsondata;
    return data ? JSON.parse(data) : [];
  });
};

export default read;
