import "./App.css";
import ArrUseState from "./components/ArrUseState";
import NestArrUseState from "./components/NestArrUseState";
import ObjUseState from "./components/objUseState";

function App() {
  return (
    <>
      <div className="card">
        {/* <ArrUseState /> */}
        {/* <ObjUseState /> */}
        <NestArrUseState />
      </div>
    </>
  );
}

export default App;
