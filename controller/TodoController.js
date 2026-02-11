import Todo from "../model/model.js";
export const createTodo=(req,res)=>{
    const todo=new Todo({
        text:req.body.text,
        completed:req.body.completed,
    });
    try {
        const newTodo=todo.save();
        res.status(201).json({message:"Todo Success",newTodo})

        
    } catch (error) {
        console.log(error);
        res.status(400).json({message:"failed"})
    }
};