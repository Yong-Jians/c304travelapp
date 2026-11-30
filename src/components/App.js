import { useState  , useContext , createContext  } from "react";

// Initial packing items

const ItemsContext = createContext()


function Logo() {
  return <h1>My Travel List</h1>;
}

function Form({addItems}) {
  const [description,setDescription] = useState("")
  const [quantity,setQuantity] = useState(1)
  const ItemArray = useContext(ItemsContext)
  function handleSubmit(e) {
    e.preventDefault()

    if (description === "") {return alert("description cannot be blank")}
    if (ItemArray.find(item => item["description"] === description)) { return alert("Existing item found")}

   addItems(prev => [...prev, {id : prev.length + 1 , description : description , quantity : quantity,packed : false}])
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select onChange={(e) => setQuantity(e.target.value)}>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>
      <input type="text" placeholder="Item..." onChange={(e) => setDescription(e.target.value)}></input>
      <button>Add</button>
    </form>
  );
}

function EditForm({addItems}) {
    const [description,setDescription] = useState("")
  const [quantity,setQuantity] = useState(1)
  const ItemArray = useContext(ItemsContext)
  function handleSubmit(e) {
    e.preventDefault()

    if (description === "") {return alert("description cannot be blank")}

        if (ItemArray.find(item => item.description === description)) {
             addItems(prev => prev.map((item)=> {
    return item.description === description ? 
    {...item, description : description , quantity : quantity} : item
   }))
    }else {
      alert('Item not found.')
    }
    

  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>What do you need to pack?</h3>
      <select onChange={(e) => setQuantity(e.target.value)}>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
      </select>
      <input type="text" placeholder="Item..." onChange={(e) => setDescription(e.target.value)}></input>
      <button>Edit</button>
    </form>
  );
}

function PackingList({ItemHandler,SetStatus,Pagestate}) {
    const ItemArray = useContext(ItemsContext)
  function deleteItem(description) {
    const confrimation = window.confirm(`Delete item ${description}?`)

    if (confrimation === true) {
          ItemHandler(prev => prev.filter(item => item["description"] !== description))
    }
  }

  function changePacked(e,description) {
      ItemHandler(prev =>
        prev.map(item =>
            item.description === description
                ? { ...item, packed: e.target.checked}
                : item
        )
    );
  }


  return (
    <div className="list">
      <ul>
        {ItemArray.map((item) => (
          <div>
                    <li key={item.id}>{item.description}</li>
          <li>{item.packed === false ? "unpacked" : "packed"}</li>
          <li>{item.quantity}</li>
          <input type="checkbox" value={item.checked} onChange={(e) => changePacked(e,item.description)}></input>
          <button onClick={() => {deleteItem(item.description)}}>Delete</button>
          <button onClick={() => {Pagestate === "Add" ? SetStatus("Edit") : SetStatus("Add") }}>Edit</button>
          </div>
        ))}
      </ul>
    </div>
  );
}

function Stats() {
  const ItemArray = useContext(ItemsContext)
    function calculatePackPercentage() {
    return (ItemArray.filter(item => item["packed"] === true).length / ItemArray.length * 100)
  }

  const percentage = calculatePackPercentage()


  return (
    <footer className="stats">
      {percentage !== 100 ? <em> You have {ItemArray.length} items in the list. You already packed ({percentage}%).</em> :
       <em> Everything packed!</em> }
    </footer>
  );
}

function App() {
    const [items,SetItems] = useState([
     { id: 1, description: "Shirt", quantity: 5, packed: false },
  { id: 2, description: "Pants", quantity: 2, packed: false },
  ])
  const [Status,SetStatus] = useState("Add")


  return (
    <div className="app">
            <Logo />
      <ItemsContext.Provider value={items}>
        {Status === 'Add' ?       <Form  addItems={SetItems} /> : <EditForm addItems={SetItems} /> }
      <PackingList  ItemHandler={SetItems} SetStatus={SetStatus} Pagestate={Status} />
      <Stats  />
      </ItemsContext.Provider>
    </div>
  );
}

export default App;
