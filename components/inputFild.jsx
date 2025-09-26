function InputField({ handelAddBtnEvent }) {
  return (
    <>
      <div className="todo-input my-4">
        <input type="text" placeholder="Enter a task" className="height mx-2" />

        <button
          className="btn btn-primary todo-add-btn"
          onClick={handelAddBtnEvent}
        >
          Add Task
        </button>
      </div>
    </>
  );
}
export default InputField;
