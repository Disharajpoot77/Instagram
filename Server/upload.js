const { default: mongoose } = require('mongoose')
let monsooge=require('mongoose')
const User = require('./User')
let uploadSchema=new mongoose.Schema({
	imgUrl:{
		type:String,
		// required:true
	},
	user:{
		type:mongoose.Schema.Types.ObjectId,
		// required:true,
		ref:"User"
	},
	likedBy:[{
		type:mongoose.Schema.Types.ObjectId,
		// required:true,
		ref:"User"
	}],
	likeCount:{
		type:Number,
		default :0
	}
}, {timestamps:true});
	
// })
let Upload=mongoose.model("upload",uploadSchema)
module.exports=Upload
