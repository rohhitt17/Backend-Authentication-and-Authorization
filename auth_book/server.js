const express=require("express");

const app=express();
app.use(express.json());
// 
let books=[
    {id:1,bookName:'js'},
    {id:2,bookName:'java'},
]
function authorize(allowesUser){

    return (req,res,next)=>{
        const role=req.get("role");
        if(!role){
            return res.status(403).json({error:"Role not provided"});
        }
        if(!allowesUser.includes(role)){
            return res.status(403).json({error:"Access Denied"});
        }
        next();
    }
    
} 
app.get("/book",authorize(["MEMBER","LIBRARIAN","ADMIN"]),(req,res)=>{
    res.json(books);
})
app.post("/book",authorize(["LIBRARIAN","ADMIN"]),(req,res)=>{
    const bookName=req.body.bookName;
    const book={
        id:books.length+1,
        bookName
    }
    books.push(book);
    res.json(book);
})
app.delete("/book/:id", authorize(["LIBRARIAN", "ADMIN"]), (req, res) => {
    const id = Number(req.params.id);
    const initialLength = books.length;
    books = books.filter(book => book.id !== id);
    if (books.length === initialLength) {
        return res.status(404).json({ error: "Book not found" });
    }
    res.json({ message: "Book deleted successfully" });
});
app.listen(3000,()=>{
    console.log("Running!.")
})



