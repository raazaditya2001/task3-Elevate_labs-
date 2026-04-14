const express = require('express');
const app=express();
const {v4:uuidv4}=require('uuid');

let books = [
  { id: uuidv4(), title: "To Kill a Mockingbird", author: "Harper Lee" },
  { id: uuidv4(), title: "1984", author: "George Orwell" },
  { id: uuidv4(), title: "The Great Gatsby", author: "F. Scott Fitzgerald" },
  { id: uuidv4(), title: "Pride and Prejudice", author: "Jane Austen" },
  { id: uuidv4(), title: "The Hobbit", author: "J.R.R. Tolkien" },
  { id: uuidv4(), title: "Moby Dick", author: "Herman Melville" },
  { id: uuidv4(), title: "War and Peace", author: "Leo Tolstoy" },
  { id: uuidv4(), title: "The Catcher in the Rye", author: "J.D. Salinger" },
  { id: uuidv4(), title: "The Alchemist", author: "Paulo Coelho" },
  { id: uuidv4(), title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling" }
];

app.use(express.json());


app.get("/books",(req,res)=>{
    res.status(200).json(books);
});

app.post("/books",(req,res)=>{
    let {title,author} =req.body;
    let id=uuidv4();
    books.push({id,title,author});
    res.status(201).json({message:"Book is successful registered",book:id,title,author});
});

app.put("/books/:id",(req,res)=>{
    let {id}=req.params;
    let {title ,author}=req.body;
    
    let book=books.find((b)=> id === b.id);
    if(book){
    book.title = title;
    book.author = author;
    res.status(200).json("updation success");
    }else{
        res.status(404).json("book not found!");
    }

});

app.delete("/books/:id",(req,res)=>{
    let {id}=req.params;
    let book=books.find((b)=> id === b.id);
    if(book){
        books=books.filter((b)=>id !== b.id);
        res.status(200).json("suceessfully deleted!");
    }
    else{
    res.status(404).json('book not found!');
    }
    
    
})

app.listen(3000,()=>{
    console.log("Server is listening");
});