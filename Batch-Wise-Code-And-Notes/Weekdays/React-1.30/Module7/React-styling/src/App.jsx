function App() {
  return (
    <>
      <h1>Tailwind Practice</h1>
      <hr />

      <div
        id="container"
        className="border p-5 m-5 bg-amber-50 h-120  w-auto flex flex-col  items-center justify-center md:flex-row md:items-start md:bg-red-300 lg:bg-amber-300 lg:items-center"
      >
        <div className="border-2 p-2 m-2 bg-blue-200 w-20">Box 1</div>
        <div className="border-2 p-2 m-2 bg-blue-200 w-20">Box 2</div>
        <div className="border-2 p-2 m-2 bg-blue-200 w-20">Box 3 </div>
      </div>
    </>
  );
}

export default App;
