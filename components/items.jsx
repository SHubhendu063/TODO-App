import Lists from "./list";

function Items({ listdata, handelDeleteBtn }) {
  // console.log(listdata);
  return (
    <>
      <div className="todo-list">
        <ul className="list-group">
          {listdata.map((data) => (
            <Lists
              key={data}
              data={data}
              handelDeleteBtn={handelDeleteBtn}
            ></Lists>
          ))}
        </ul>
      </div>
    </>
  );
}
export default Items;
