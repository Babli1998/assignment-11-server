



const express = require('express');
const cors = require('cors');

const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');


const app = express();
//jwt
// const jwt = require('jsonwebtoken')
// const admin = require("firebase-admin");

const port = process.env.PORT || 3000

// firebase-admin/jwt
const admin = require("firebase-admin");


//end

 require('dotenv').config();
app.use(cors());
app.use(express.json());





// db copy


const uri = `mongodb+srv://${process.env.DB_USER}:${process.env.DB_PASS}@cluster0.8in8qsb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;
// const uri = "mongodb+srv://<db_username>:<db_password>@cluster0.8in8qsb.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0";

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  }
});

// firebase-admin/jwt
const serviceAccount = require("./firebase-admin-service-key.json");

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});





async function run() {
  try {
    // Connect the client to the server	(optional starting in v4.7)
    // await client.connect();
    
  
    const studyCollection = client.db('studyDB').collection('studys');
    const usersCollection = client.db('studyDB').collection('users');





//jwt/1st
// app.post('/jwt', async(req, res) => {

// const {email} = req.body;
// const token = jwt.sign(usersCollection, 'secret', { expiresIn: '1h' });
// res.send({token});

// })


//jwt end



  //jwt
    // custom middlewares
   
   
   
   
    const verifyFBToken = async (req, res, next) => {
      const authHeader = req.headers.authorization;
      //add supp
      console.log(authHeader);

      if (!authHeader) {
        return res.status(401).send({ message: "unauthorized access" });
      }
      const token = authHeader.split(" ")[1];
      if (!token) {
        return res.status(401).send({ message: "unauthorized access" });
      }

      // verify the token
      try {
        const decoded = await admin.auth().verifyIdToken(token);
        req.decoded = decoded;
        next();
      } catch (error) {
        return res.status(403).send({ message: "forbidden access" });
      }
    };

    //end jwt//thik




   //  module start 
 //asinpage//ascard//sob data


app.get('/studys', async(req, res) =>{

  //fb use korate thik hocce na
// app.get('/studys', verifyFBToken, async(req, res) =>{

  const result = await studyCollection.find().toArray();
  res.send(result);

})
//  //asinpage//ascard//sob data end

// pending/support
app.get('/pending', async(req, res) =>{
  const result = await studyCollection.find({status:"pending"}).toArray();
  res.send(result);

})

// 1ta data pabe
// app.get('/studys/:id', async(req,res) =>{

app.get('/studys/:id', async(req,res) =>{
const id = req.params.id;
const query = {_id: new ObjectId(id)}
const result = await studyCollection.findOne(query)
res.send(result);

})

// get end


//  // post
 
//     ///add assignment 

    app.post('/studys', async(req, res) =>{
  const newStudy = req.body;
  console.log(newStudy);
  const result = await studyCollection.insertOne(newStudy);
  res.send(result);

    })


//  // /addasignment end

 
//     // post end

// put //updteAs
app.put('/studys/:id', async(req, res) =>{
  
const id = req.params.id;
console.log(id)
const filter = {_id: new ObjectId(id)}
const options = {upsert: true};

const updatedstudy = req.body;
console.log(updatedstudy)
const updatedDoc = {
  $set: updatedstudy
}

const result = await studyCollection.updateOne(filter,
  updatedDoc,options);
  console.log(result)
res.send(result);


})


// put end



    // delete //ascard
 app.delete('/studys/:id', async(req, res) =>{

  // console.log(req.params);
  const id = req.params.id;
  const query = {_id: new ObjectId(id)}
  const result = await studyCollection.deleteOne(query);
  res.send(result);

 })
   
  // delete end
   

// users related api
app.get('/users', async(req, res) =>{
  const result = await usersCollection.find().toArray();
  res.send(result);

})

// login er 1ta update //date ace
app.patch('/users', async(req, res) =>{

  // const signInInfo = req.body
   const{email, lastSignInTime} = req.body;
   const filter = {email: email}
   const updatedDoc = {

    $set: {

      lastSignInTime: lastSignInTime

    }
   }
   
   const result = await usersCollection.updateOne(filter, updatedDoc)
   res.send(result)

  // console.log(req.body);

})

  // users delete // users related api //date


  app.post('/users', async(req, res) =>{

    const userProfile = req.body;
    console.log(userProfile)
    const result = await usersCollection.insertOne(userProfile);
    res.send(result);

  } )
  // users delete x
  app.delete('/users/:id', async(req, res) =>{

    const id =  req.params.id;
    const query = {_id: new ObjectId(id)}
    const result = await usersCollection.deleteOne(query);
    res.send(result);  

  })

// users related api end


    // Send a ping to confirm a successful connection

    // await client.db("admin").command({ ping: 1 });

    // console.log("Pinged your deployment. You successfully connected to MongoDB!");
    
  } finally {
    // Ensures that the client will close when you finish/error
    // await client.close();
  }
}
run().catch(console.dir);

// db copy end




app.get('/', (req, res) =>{
res.send('welcome study server sssss')

})
 app.listen(port, () =>{

    console.log(`server running studysss ${port}`)

} )





// const roomsCollection = client.db('roomDB').collection('rooms')


// pending get true/patch e false hobe






// // con//get/sob asbe
// app.get('/studys', async(req, res) =>{
// const allstudys = await studyCollection.find().toArray()
// console.log(allstudys)

// res.send(allstudys)

// })


// // con//get end
// // get a sigle study data id
// app.get('/studys/:id', async(req, res) =>{

//    const id = req.params.id
//   const filter = {_id : new ObjectId(id)}
 
//   // console.log(id)
//   // return 
// const study = await studyCollection.findOne( filter)
// console.log(study)

// res.send(study)

// })

// // start
// app.get('/studys/:email', async(req, res) =>{

//    const email = req.params.email
//   const filter = {email}
 
//   // console.log(id)
//   // return 
// const studys = await studyCollection.find( filter).toArray()
// console.log(studys)

// res.send(studys)

// })

// // end

// // post//create//save study data
// // app.post('/add-study', async(req, res) =>{
// app.post('/studys', async(req, res) =>{
// const studyData = req.body
// const result = await studyCollection.insertOne(studyData)

// console.log(studyData)

// // res.status(201).send({ ...result, message: 'data paisi'})
// } )


// // post//create/end

// // handle like toggle/patch/delete
// app.patch('/like:studyId', async(req, res) =>{
// const id = req.params.studyId
// const email = req.body.email
// const filter = { _id: new ObjectId(id)}
// const study = await studyCollection.findOne(filter)
// // user already liket the asign or mot
// const alreadyLiked  = study?.likedBy.includes(email)    //false
// const updateDoc = alreadyLiked? {
//   // remove
// spull:{

//   likedBy:email,

// },
// }:{
// // like
//   $addToSet:{
//     likedBy: email,


//   },
// }
// // const result = await studyCollection.updateOne(filter,updateDoc)
//  await studyCollection.updateOne(filter,updateDoc)
// // true
// // res.send({liked: false})
// res.send({ 
//   message: alreadyLiked?'dislike successful' : 'like successful',
//   liked: !alreadyLiked})
// })

// // handle like toggle end


// // con end





//jwt
// const veryfyFireBaseToken = async(req, res, next)=> {
// const authHeader = req.headers?.authorization;
// if(!authHeader || !authHeader.starsWith('Bearer')){
//   return res.status(401).send({ message:'unauthorized access' })
// };

// const token = authHeader.split('')[1];
// try{
//   const decoded = await admin.auth().veryfyIdToken(token);
//   console.log('decoded', decoded);
//   req.decoded = decoded;


//   next();
// }
// catch(error){
//    return res.status(401).send({ message:'unauthorized access' })

// }

// next();
// }

// const veryfyTokenEmail = (req, res, next) =>{
// if(req.query.email !== req.decoded.email){
// return res.status(403).send({message: 'forbidden access'});

// }
// next();
// }


//end