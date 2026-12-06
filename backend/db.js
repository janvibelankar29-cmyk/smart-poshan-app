const DB = require("better-sqlite3");
const fs = require("fs"), path = require("path");
const dir = path.join(__dirname, "data"); if (!fs.existsSync(dir)) fs.mkdirSync(dir,{recursive:true});
const db = new DB(path.join(dir,"smart_poshan.sqlite"));
db.pragma("journal_mode = WAL");
db.exec(`
CREATE TABLE IF NOT EXISTS foods(id INTEGER PRIMARY KEY,name TEXT UNIQUE NOT NULL,opening REAL NOT NULL DEFAULT 0,min_stock REAL NOT NULL DEFAULT 5);
CREATE TABLE IF NOT EXISTS receipts(id INTEGER PRIMARY KEY,food_id INTEGER NOT NULL,qty REAL NOT NULL,day TEXT NOT NULL,source TEXT DEFAULT '',remarks TEXT DEFAULT '',FOREIGN KEY(food_id) REFERENCES foods(id));
CREATE TABLE IF NOT EXISTS distributions(id INTEGER PRIMARY KEY,food_id INTEGER NOT NULL,qty REAL NOT NULL,day TEXT NOT NULL,children INTEGER NOT NULL DEFAULT 0,mothers INTEGER NOT NULL DEFAULT 0,remarks TEXT DEFAULT '',FOREIGN KEY(food_id) REFERENCES foods(id));
`);
if (!db.prepare("SELECT COUNT(*) n FROM foods").get().n) {
 const add=db.prepare("INSERT INTO foods(name,opening,min_stock) VALUES(?,?,?)");
 [["Rice",40,10],["Dal",25,8],["Wheat",30,8],["Khichdi Mix",15,5],["Other Nutrition Item",10,3]].forEach(x=>add.run(...x));
 const day=new Date().toISOString().slice(0,10);
 db.prepare("INSERT INTO receipts(food_id,qty,day,source,remarks) VALUES(1,10,?,'Demo supplier','Fictional sample receipt')").run(day);
 db.prepare("INSERT INTO distributions(food_id,qty,day,children,mothers,remarks) VALUES(1,5,?,18,4,'Fictional demo record')").run(day);
}
module.exports=db;
