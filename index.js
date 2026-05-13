const express = require('express');
const app = express();
const cors = require('cors');
const { MongoClient, ServerApiVersion } = require('mongodb');
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());


const uri = `mongodb+srv://simpleCrudUser:igB38E5DaJktF0Cf@cluster0.2d4n1p6.mongodb.net/?appName=Cluster0`;
// mongodb+srv://simpleCrudUser:igB38E5DaJktF0Cf@cluster0.2d4n1p6.mongodb.net/?appName=Cluster0
// mongodb+srv://<db_username>:<db_password>@cluster0.2d4n1p6.mongodb.net/?appName=Cluster0

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

const run = async () => {
    try {
        await client.connect();

        const database = client.db("simpleCrud");
        const userCollection = database.collection("users");

        app.get('/users', async (req, res) => {
            const cursor = userCollection.find();
            const result = await cursor.toArray();
            res.send(result);
        })

        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
}  
        finally {
            // await client.close();
        }
}

run().catch(console.dir);

app.get('/', (req, res) => {
    res.send('simple crud server is serving')
})

app.listen(port, () => {
    console.log(`simple crud server is running on port ${port}`);
})


