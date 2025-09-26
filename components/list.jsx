function Lists({ data, handelDeleteBtn }) {
  return (
    <li className="d-flex justify-content-between align-items-center list-group-item">
      <span>{data}</span>
      <button className="btn btn-danger" onClick={handelDeleteBtn}>
        Delete
      </button>
    </li>
  );
}
export default Lists;
