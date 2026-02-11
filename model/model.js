import mongoose  from "mongoose";
const todoSchema= mongoose.Schema({
 text:{
    type:String,
    required:true
},
completed:{
    type:Boolean,
    required:true
}
})
const Todo=mongoose.Model("Todo",todoSchema)
export default Todo;