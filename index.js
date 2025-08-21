import express from "express";
import bodyParser from "body-parser";
import { MongoClient } from "mongodb";

const app = express();
const port = 3000;

const uri = "mongodb+srv://nakulprabhu777:OrBOh0Ho8ybEdjrr@cluster0.ghvmv.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";
const client = new MongoClient(uri);

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

async function insertData(eve, venue, date, num, mrp, sp, contact, descrip) {
    await client.connect();
    const database = client.db("newtest");
    const ticket = database.collection("tickets");
    const doc = {
        venue: venue,
        event: eve,
        date: date,
        no_of_tickets: num,
        selling_price: sp,
        mrp: mrp,
        contact: contact,
        description: descrip
    };
    const result = await ticket.insertOne(doc);
    console.log(`A document was inserted with the _id: ${result.insertedId}`);
}

async function fetchAllEntries(){
    await client.connect();
    const database = client.db("newtest");
    const ticket = database.collection("tickets");
    const entries = await ticket.find({}).toArray();
    return entries;
}

async function searchEntries(searchWord) {
    await client.connect();
    const database = client.db("newtest");
    const collection = database.collection("tickets");

    const query = { $text: { $search: searchWord } };
    const results = await collection.find(query).toArray();
    return results;

}

app.post("/search", async (req,res) => {
    var searchQuery = req.body.searchQ;
    var entries = await searchEntries(searchQuery);
    res.render("home.ejs", { entries });
});

app.get("/sell-page", (req,res) => {
    res.render("sell.ejs");
});

app.post("/submit_form", async (req,res) => {
    var eve = req.body.value1;
    var venue = req.body.value2;
    var date = req.body.value8;
    var num = req.body.value3;
    var mrp = "₹" + req.body.value4;
    var sp = "₹" + req.body.value5;
    var contact = req.body.value6;
    var descrip = req.body.value7;
    await insertData(eve, venue, date, num, mrp, sp, contact, descrip);
    res.redirect("/");
});

app.get("/", async (req,res) => {
    const entries = await fetchAllEntries();
    res.render("home.ejs", { entries });
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
  