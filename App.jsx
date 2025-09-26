import "./App.css";
import "bootstrap/dist/css/bootstrap.min.css";
import InputField from "./components/inputFild";
import Items from "./components/items";
import { useState } from "react";

function App() {
  const [foodItems, setFoodItems] = useState([]);

  const handelAddBtnEvent = (event) => {
    let inputData = event.target.previousSibling.value;
    event.target.previousSibling.value = "";
    let newInputData = [...foodItems, inputData];
    setFoodItems(newInputData);
  };
  console.log(foodItems);
  const handelDeleteBtn = (event) => {
    let deleteData = event.target.previousSibling.innerText;
    let newTodoItem = foodItems.filter((item) => item !== deleteData);
    setFoodItems(newTodoItem);
  };

  return (
    <>
      <div className="todo-app d-flex justify-content-center align-items-center border border-primary">
        <div className="todo-container border border-secondary p-3">
          <h1 className="text-center">Todo App</h1>
          <InputField handelAddBtnEvent={handelAddBtnEvent}></InputField>
          <Items listdata={foodItems} handelDeleteBtn={handelDeleteBtn}></Items>
        </div>
      </div>
    </>
  );
}

export default App;
