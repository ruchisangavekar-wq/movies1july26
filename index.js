const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(express.json());
app.use(cors());

const url = "mongodb+srv://sangavekarruchi_db_user:FHuE7K14sExSxrkT@cluster0.wlbesdj.mongodb.net/?appName=Cluster0";

app.post("/sm", (req, res) => {
 const con = new MongoClient(url);
 const db = con.db("movies1july26");
 const coll = db.collection("movies");
 const doc = { "movie" : req.body.movie , "year" : req.body.year, "watched" : false};
 coll.insertOne(doc)
 .then(response => {
    res.send(response);
  })
 .catch(error => {
   res.send(error);
});
});
app.get("/gm", (req, res) => {
 const con = new MongoClient(url);
 const db = con.db("movies1july26");
 const coll = db.collection("movies");
  coll.find().toArray()
 .then(response => {
    res.send(response);
  })
 .catch(error => {
   res.send(error);
});
});
app.delete("/dm", (req, res) => {
 const con = new MongoClient(url);
 const db = con.db("movies1july26");
 const coll = db.collection("movies");
 const doc = { "_id" : new ObjectId(req.body._id) };
 coll.deleteOne(doc)
 .then(response => {
    res.send(response);
  })
 .catch(error => {
   res.send(error);
});
});
app.put("/um", async (req, res) => {
 const con = new MongoClient(url);
 const db = con.db("movies1july26");
 const coll = db.collection("movies");
 const filter = { "_id": new ObjectId(req.body._id) };
 const doc = await coll.find(filter).toArray();
 coll.updateOne(filter, {$set : {"watched" : ! doc[0].watched }})
 .then(response => {
    res.send(response);
  })
 .catch(error => {
   res.send(error);
});
});

app.listen(9000, () => {
    console.log("ready @ 9000");
});

