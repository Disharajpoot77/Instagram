// let express=require('express')
// let app=express()
// let mongoose=require("mongoose")
// let Upload=require('./upload')
// let cors=require('cors')
// let bcrypt=require("bcrypt")


// let crypto=require('crypto')
// let {SendEmail}=require('./SendEmail')
// let jwt=require("jsonwebtoken")
// let User=require('./User')
// app.use(cors({
//   origin: "http://localhost:5173",
//   credentials: true
// }));

// app.use(express.json())



//  mongoose.connect("mongodb://127.0.0.1:27017/insta").
//  then(()=>{
//     console.log("db conneted...");
//  })
// app.get('/',(req,res)=>{
// 	res.send("Hello ")
// })

//     let auth =function(req,res,next){
//       let token = req.headers.authorization;
//       console.log(token,"hereeee");
      
//       if (!token) {
//          return res.send('Unauthorizeddd User ||');
//      }
//      try{
//       let deCodedToken = jwt.verify(token,  "SECRET123");
//       console.log(deCodedToken,"heheheh");
      
//       req.user = deCodedToken;
//       console.log( req.user,"seeeeee");
//       next();
//      }catch(err){
//       return res.send('Invalid Token ||');
//      }

//  }

// //for signup

// app.post('/create',  async(req,res)=>{
//           let {userName,email,passWord}=   req.body
//       console.log(userName,email ,"heheh");
      
//      let user=     await  User.findOne({email})
//      console.log(user,"hiiii");
     
//      if(user){
//         res.send("user jinda haiii")
//      }
//          let updatedP=     await  bcrypt.hash(passWord,10)//10 level
//          console.log(updatedP,"HEH");
         
//         let userData=   new  User({
//             userName,
//             email,
//             passWord:updatedP
//          })
//               await userData.save()
//               res.send("account ban gya hai....")
//             //   console.log(userName,email, passWord);
            
//  })
// //for login

// // ===== LOGIN ROUTE =====
// app.post("/login", async (req, res) => {
//   try {
//     const { email, passWord } = req.body;
    

//     const user = await User.findOne({ email });
//     console.log(user ,"user");
//     if (!user) return res.status(404).json({ msg: "User not found" });

//     console.log("Plain Password:", passWord);
// console.log("Hashed from DB:", user.passWord);

//     const isMatch = await bcrypt.compare(passWord, user.passWord);
//     if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

//    const token = jwt.sign(
//   { _id: user._id, email: user.email, role: user.role || "user" },
//   "SECRET123",
//   { expiresIn: "1h" }
// );


// res.json({
//   msg: "Login successful",
//   token,
//   user: { _id: user._id, name: user.name, email: user.email }
// });
//   } catch (err) {
//    return res.status(500).json({ msg: "Error during login", error: err.message });
//   }
// });
//  //forgot password
//  app.post('/forgot-password', async (req, res) => {
//   const { email } = req.body;
//   try {
//     const user = await User.findOne({ email });
//     if (!user) {
//       return res.status(404).send('User not found');
//     }

  
//     const resetToken = crypto.randomBytes(20).toString('hex');
//     user.resetToken = resetToken;
//     user.resetTokenExpiry = Date.now() + 3600000; 
//     await user.save();


//    //  const resetUrl = `${req.protocol}://${req.get('host')}/reset-password/${resetToken}`;
//     const resetUrl = `http://localhost:5173/reset/${resetToken}`;

//     await SendEmail(
//       user.email,
//       'Password Reset Request',
//       `Click the link below to reset your password:\n\n${resetUrl}`
//     );

//     res.status(200).send('Password reset email sent');
//   } catch (error) {
//     res.status(500).send('Error sending password reset email: ' + error.message);
//   }
// });

// //password reset
// app.post('/reset-password/:token', async (req, res) => {
// const {token}= req.params;
// const {newPassword}= req.body;

// try{
//    const user = await User.findOne({
//       resetToken: token,
//       resetTokenExpiry: { $gt: Date.now() },//check token validity 
//    });
//    if(!user){
//       return res.status(400).send('Invalid or expired token');
//    }
//    const hashedPassword= await bcrypt.hash(newPassword,10);
//    user.passWord= hashedPassword;
//    user.resetToken= undefined;
//    user.resetTokenExpiry= undefined;
//    await user.save();
//    res.status(200).send('Password has been reset successfully');
// }catch(error){
//    res.status(500).send('Error resetting password: ' + error.message);
// }
// });



// //post upload

// app.post('/upload',auth, async (req,res)=>{
//   const userId= req.user._id;
//   console.log("USER ID ", userId);
// 	let{imgUrl}=req.body
// 	if(!imgUrl){ 
// 		return res.send("not found url")
// 	}
// 	let uploadD=new Upload({
// 		imgUrl,
//     user:userId,
//     likeCount:0,
    
// 	})
// 	await uploadD.save();
// 	 res.send("img uploaded ")
//    console.log(uploadD, "url saved")
// })
// app.get("/upload",async(req,res)=>{
//   try{
//     const uploads = await Upload.find()
//       .populate("user", "userName email");
//     res.json(uploads);
//   }catch(err){
//     console.error(err);
//     return res.status(500).send("Server Error");
//   }
// })





// //post like or dislike
// app.post("/like/:id", auth, async (req, res) => {
//   try {
//     const postId = req.params.id;
//     const userId = req.user._id;

//     const post = await Upload.findById(postId);
//     console.log(post,"postttttt");
//     if (!post) return res.status(404).json({ success: false, message: "Post not found" });

   
//     post.likedBy = post.likedBy.filter(id => id !== null);


//     const alreadyLiked = post.likedBy.some(
//       id => id.toString() === userId.toString()
//     );

//     // --------------------------------
//     // 🔴 UNLIKE (agar like kiya hua hai)
//     // --------------------------------
//     if (alreadyLiked) {
//       post.likedBy = post.likedBy.filter(id => id.toString() !== userId.toString());
//       post.likeCount = Math.max(0, post.likeCount - 1);

//       await post.save();
//       return res.json({
//         success: true,
//         message: "Disliked",
//         likeCount: post.likeCount
//       });
//     }

//     // --------------------------------
//     // 🟢 LIKE (agar pehle like nahi kiya)
//     // --------------------------------
//     post.likedBy.push(userId);
//     post.likeCount += 1;

//     await post.save();
//     return res.json({
//       success: true,
//       message: "Liked",
//       likeCount: post.likeCount
//     });

//   } catch (err) {
//     console.log("LIKE API ERROR:", err);
//     res.status(500).json({ success: false, message: "Server error" });
//   }
// });

// //follow -unfollow
// app.post('/follow/:id',auth, async (req, res) => {
//      let targetUserId =   req.params.id
//      let currenntUserId =   req.user._id
//      if(currenntUserId==targetUserId){
//       res.send("you cant follow yourself")
//      }
//      let targetUser=await User.findById(targetUserId)
//       let currentUser=await User.findById(currenntUserId)
//       if(!targetUser || !currentUser){
//         res.send("user not found")
//       }
//          let allreadyfollw= currentUser.following.includes(targetUserId)
//           if(allreadyfollw){
//             currentUser.following=currentUser.following.filter(
//               id=>id.toString()!=targetUserId.toString()
//             )
//             targetUser.followers=targetUser.followers.filter(
//               id=>id.toString()!=currenntUserId.toString()
//             )
//              await currentUser.save()  
//              await targetUser.save()

//   return res.json({
//       success: true,
//       msg: "Unfollowed successfully"
//     });       
//      }



//           //followers
//           currentUser.following.push(targetUserId)
//           targetUser.followers.push(currenntUserId)
//           await currentUser.save()
//           await targetUser.save()
//           res.send("followed........")
//    })




// // Current logged-in user ka profile
// app.get("/me", auth, async (req, res) => {
//   console.log(req.user._id,"hehehe");
  
//   try {
//     const user = await User.findById(req.user._id)
//       .select("-passWord") // password mat bhejna
//       .populate("followers", "name email")
//       .populate("following", "name email");

//     if (!user) {
//       return res.status(404).json({ msg: "User not found" });
//     }

//     res.json({
//       _id: user._id,
//       name: user.name,
//       email: user.email,
//       followersCount: user.followers?.length || 0,
//       followingCount: user.following?.length || 0,
//       followers: user.followers || [],
//       following: user.following || [],
//     });
//   } catch (err) {
//     console.error("GET /me error:", err);
//     res.status(500).json({ msg: "Server error" });
//   }
// });

// // Current user ke posts
// app.get("/my-posts", auth, async (req, res) => {
//   try {
//     const posts = await Upload.find({ user: req.user._id })
//       .sort({ createdAt: -1 });

//     res.json(posts);
//   } catch (err) {
//     console.error("GET /my-posts error:", err);
//     res.status(500).json({ msg: "Server error" });
//   }
// });

// app.post("/:postId", async (req, res) => {
//   try {
//     const { text, userId } = req.body;
//     const { postId } = req.params;

//     if (!text || !userId || !postId) {
//       return res.status(400).json({ msg: "text, userId, postId required" });
//     }

//     const newComment = new Comment({
//       text,
//       post: postId,
//       user: userId
//     });

//     await newComment.save();

//     return res.status(201).json({
//       msg: "Comment added successfully",
//       comment: newComment
//     });

//   } catch (error) {
//     console.error(error);
//     return res.status(500).json({ msg: "Server error" });
//   }
// });





// app.listen(4000,()=>{
//     console.log("server running on port no 4000");
    
// })










const express = require('express');
const app = express();
const mongoose = require("mongoose");
const Upload = require('./upload');
const Story = require("./Stories");
const cors = require('cors');
const bcrypt = require("bcrypt");
const crypto = require('crypto');
const { SendEmail } = require('./SendEmail');
const jwt = require("jsonwebtoken");
const User = require('./User');
require('dotenv').config()

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

mongoose.connect('mongodb://127.0.0.1:27017/insta')
  
.then(() => console.log("DB connected..."))
.catch(err => console.error("DB connection error:", err));
// mongoose.connect(process.env.MONGO_URL).
//    then(() => {
//       console.log("db conneted...");
//    })
//    .catch(err => console.log(err));



app.get('/' , (req, res) => res.send("Hello"));

const auth = (req, res, next) => {
  const token = req.headers.authorization;
  if (!token) return res.status(401).send('Unauthorized User');

  try {
    const decodedToken = jwt.verify(token, "SECRET123");
    req.user = decodedToken;
    next();
  } catch (err) {
    return res.status(401).send('Invalid Token');
  }
};

// ===== SIGNUP =====
app.post('/create', async (req, res) => {
  const { userName, email, passWord } = req.body;
  const user = await User.findOne({ email });
  if (user) return res.status(400).send("User already exists");

  const hashedPass = await bcrypt.hash(passWord, 10);
  const newUser = new User({ userName, email, passWord: hashedPass });
  await newUser.save();
  res.send("Account created successfully");
});

// ===== LOGIN =====
app.post("/login", async (req, res) => {
  try {
    const { email, passWord } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(passWord, user.passWord);
    if (!isMatch) return res.status(401).json({ msg: "Invalid credentials" });

    const token = jwt.sign(
      { _id: user._id, email: user.email },
      "SECRET123",
      { expiresIn: "1h" }
    );

    res.json({
      msg: "Login successful",
      token,
      user: { _id: user._id, userName: user.userName, email: user.email }
    });
  } catch (err) {
    res.status(500).json({ msg: "Error during login", error: err.message });
  }
});

// ===== FORGOT PASSWORD =====
app.post('/forgot-password', async (req, res) => {
  const { email } = req.body;
  try {
    const user = await User.findOne({ email });
    if (!user) return res.status(404).send('User not found');

    const resetToken = crypto.randomBytes(20).toString('hex');
    user.resetToken = resetToken;
    user.resetTokenExpiry = Date.now() + 3600000;
    await user.save();

    const resetUrl = `http://localhost:5173/reset/${resetToken}`;
    await SendEmail(user.email, 'Password Reset Request', `Click the link: ${resetUrl}`);

    res.send('Password reset email sent');
  } catch (err) {
    res.status(500).send('Error sending email: ' + err.message);
  }
});

// ===== RESET PASSWORD =====
app.post('/reset-password/:token', async (req, res) => {
  const { token } = req.params;
  const { newPassword } = req.body;
  try {
    const user = await User.findOne({ resetToken: token, resetTokenExpiry: { $gt: Date.now() } });
    if (!user) return res.status(400).send('Invalid or expired token');

    user.passWord = await bcrypt.hash(newPassword, 10);
    user.resetToken = undefined;
    user.resetTokenExpiry = undefined;
    await user.save();

    res.send('Password reset successfully');
  } catch (err) {
    res.status(500).send('Error resetting password: ' + err.message);
  }
});

// ===== UPLOAD POST =====
app.post('/upload', auth, async (req, res) => {
  const userId = req.user._id;
  const { imgUrl } = req.body;
  if (!imgUrl) return res.status(400).send("Image URL is required");

  const newPost = new Upload({ imgUrl, user: userId, likeCount: 0 });
  await newPost.save();
  res.send("Image uploaded successfully");
});

// ===== GET POSTS =====
app.get("/upload" , async (req, res) => {
  try {
    const uploads = await Upload.find().populate("user", "userName email");
    res.json(uploads);
  } catch (err) {
    console.error(err);
    res.status(500).send("Server Error");
  }
});

// ===== LIKE / UNLIKE =====
app.post("/like/:id", auth, async (req, res) => {
  try {
    const postId = req.params.id;
    const userId = req.user._id;

    const post = await Upload.findById(postId);
    if (!post) return res.status(404).json({ success: false, message: "Post not found" });

    const alreadyLiked = post.likedBy.some(id => id.toString() === userId.toString());

    if (alreadyLiked) {
      post.likedBy = post.likedBy.filter(id => id.toString() !== userId.toString());
      post.likeCount = Math.max(0, post.likeCount - 1);
      await post.save();
      return res.json({ success: true, message: "Disliked", likeCount: post.likeCount });
    }

    post.likedBy.push(userId);
    post.likeCount += 1;
    await post.save();
    return res.json({ success: true, message: "Liked", likeCount: post.likeCount });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
});

// ===== FOLLOW / UNFOLLOW =====
app.post('/follow/:id', auth, async (req, res) => {
  try {
    const targetUserId = req.params.id;
    const currentUserId = req.user._id;

    if (currentUserId.toString() === targetUserId) return res.send("You can't follow yourself");

    const targetUser = await User.findById(targetUserId);
    const currentUser = await User.findById(currentUserId);
    if (!targetUser || !currentUser) return res.send("User not found");

    const alreadyFollow = currentUser.following.includes(targetUserId);
    if (alreadyFollow) {
      currentUser.following = currentUser.following.filter(id => id.toString() !== targetUserId.toString());
      targetUser.followers = targetUser.followers.filter(id => id.toString() !== currentUserId.toString());
      await currentUser.save();
      await targetUser.save();
      return res.json({ success: true, msg: "Unfollowed successfully" });
    }

    currentUser.following.push(targetUserId);
    targetUser.followers.push(currentUserId);
    await currentUser.save();
    await targetUser.save();
    res.send("Followed successfully");
  } catch (err) {
    console.error(err);
    res.status(500).send("Server error");
  }
});

// ===== GET CURRENT USER =====
app.get("/me", auth, async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .select("-passWord")
      .populate("followers", "userName email")
      .populate("following", "userName email");

    if (!user) return res.status(404).json({ msg: "User not found" });

    res.json({
      _id: user._id,
      userName: user.userName,
      email: user.email,
      followersCount: user.followers.length,
      followingCount: user.following.length,
      followers: user.followers,
      following: user.following,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

// ===== GET MY POSTS =====
app.get("/my-posts", auth, async (req, res) => {
  try {
    const posts = await Upload.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    console.error(err);
    res.status(500).json({ msg: "Server error" });
  }
});

 app.post("/search",async(req,res)=>{
      let query=   req.query.q
      if(!query){
        return  res.send("query not found")
      }
        let isMatch=    await  User.find({
            $or:[
              {name:{$regex:query,$options:"i"}},
              {email:{$regex:query,$options:"i"}}
            ]

          }).select("-passWord")
          .limit(5)
          res.json({msg:isMatch})
          console.log(isMatch);
          
 })


// Add this in your server file (where auth is available)
app.post("/comment/:postId", auth, async (req, res) => {
  try {
    const { postId } = req.params;
    const { text } = req.body;
    const userId = req.user._id; // from token

    if (!text) return res.status(400).json({ msg: "text required" });
    if (!postId) return res.status(400).json({ msg: "postId required" });

    // Optional: check post exists
    const post = await Upload.findById(postId);
    if (!post) return res.status(404).json({ msg: "Post not found" });

    const newComment = new Comment({
      text,
      post: postId,
      user: userId
    });

    await newComment.save();

    // Optionally populate and return
    const populated = await newComment.populate("user", "name email").execPopulate?.() || await Comment.findById(newComment._id).populate("user", "name email");

    return res.status(201).json({
      msg: "Comment added successfully",
      comment: populated
    });
  } catch (error) {
    console.error("COMMENT ADD ERROR:", error);
    return res.status(500).json({ msg: "Server error", error: error.message });
  }
});

// Get comments for a particular post
app.get("/comments/:postId", async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.find({ post: postId })
      .populate("user", "name email")   // 
      .sort({ createdAt: 1 });         

    res.json(comments);
  } catch (err) {
    console.log("GET COMMENTS ERROR:", err);
    res.status(500).json({ msg: "Server error" });
  }
});






 app.post("/story",auth,async(req,res)=>{
  const {mediaUrl}=req.body;
  if(!mediaUrl) return res.status(400).json({msg:"mediaUrl not found"})
     const story=new Story({
      mediaUrl,
      user:req.user._id,
      expiresAt:new Date(Date.now()+1000*60*60*24),
     })
     await story.save();
     res.json({msg:"Story saved successfully"})
 })

 app.get("/stories",auth,async(req,res)=>{
  const me =await User.findById(req.user._id);
  const allowdUsers=[
    req.user._id,
    ...me.following,
    ...me.followers,
  ];
  const stories=await Story.find({
    user:{$in:allowdUsers},
    expiresAt:{$gt:new Date()},
  })
  .populate("user","name")
  .sort({createdAt:-1});

  res.json(stories)
 })


app.listen(4000, () => console.log("Server running on port 4000"));
