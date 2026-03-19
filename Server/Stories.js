const mongoose=require("mongoose");
const StorySchema=new mongoose.Schema(
	{
		mediaUrl: String,
		user:{
			type:mongoose.Schema.Types.ObjectId,
			ref:"User"
		},
		expiresAt:{
			type:Date,
			require:true
		},

	
},
    {timestamps:true}
);
StorySchema.index({expiresAt : 1},{expireAfterSeconds:0});
module.exports=mongoose.model("story",StorySchema);