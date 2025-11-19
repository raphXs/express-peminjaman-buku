import express from "express";
const app = express();
app.use(express.json());


let dataDummy = [
    {id:1, title:" learn england", status: "Available"},
    {id:2, title:"learn chinese", status: "Available"},
    {id:3, title:"learn spanish", status: "available"},
    {id:4, title:"learn mongolian", status: "Available"},
    {id:5, title:"learn japanese", status: "Available"},
]

app.get("/books", (req, res) => {
    res.status(200).json({
      buku: dataDummy
    });
  });


app.get("/books/:id", (req,res) => {
  const {id} = req.params;
  const userID = dataDummy.find((item) => item.id == id);
  if (!userID){
    return res.status(404).json({
      msg : "Book Not Available"
    });     
  }

  console.log(userID);
  res.status(200).json({ 
    buku : userID
  })
})

app.post('/books', (req, res) => {
    const { title } = req.body;
    try {
      dataDummy.push({
        id: dataDummy.length + 1,
        title: title,
        status:"Available"
      })
  
      res.status(201).json({
        msg: "Book Successfully Added",
        data: dataDummy.at(-1)
      })
    } catch (error) {
         res.status(500).json({
        msg: error,
      })
    }
  });


app.delete("/books/:id", (req, res) => {
    const  id = Number(req.params.id);
     dataDummy = dataDummy.filter((item)=> item.id !== id)
    res.status(200).json({
        msg : "Book Successfully Deleted"
    })
  });
  
  
  app.put("/books/:id", (req, res) => {
    const { id } = req.params;
    const book = dataDummy.find((item) => item.id == id);
  
    if (!book) {
      return res.status(404).json({ msg: "Book Not Found" });
    }
  
    
    if (req.body.title) book.title = req.body.title;
  
    
    if (req.body.status) {
      if (req.body.status !== "Available" && req.body.status !== "Borrowed") {
        return res.status(400).json({ msg: "Status Not Valid" });
      }
      book.status = req.body.status;
    }
    res.status(200).json({ msg: "Book Updated", data: book });
  });
  
  
  
  app.put("/books/:id/Borrow", (req, res) => {
    const { id } = req.params;
    const book = dataDummy.find((item) => item.id == id);
  
    if (!book) return res.status(404).json({ msg: "Book Not Found" });
  
    if (book.status === "Borrowed") {
      return res.status(400).json({ msg: "The book is currently on loan, it cannot be borrowed" });
    }
  
    book.status = "Borrowed";
  
    res.status(200).json({
      msg: "Book Successfully Borrowed",
      data: book,
    });
  });
  
  

  app.put("/books/:id/Return", (req, res) => {
    const { id } = req.params;
    const book = dataDummy.find((item) => item.id == id);
  
    if (!book) return res.status(404).json({ msg: "Bok Not Found" });
  
    book.status = "Available";
  
    res.status(200).json({
      msg: "Book Successfully Returned",
      data: book,
    });
  });

app.listen(5500, () => {
  console.log("Run on  http://localhost:5500")
});