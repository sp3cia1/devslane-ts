import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "./store";
import { happyIncrementor, sadIncrementor } from "./store/actions";

function App() {
  const happyCount = useSelector((state: RootState) => state.mood.happyCount);
  const sadCount = useSelector((state: RootState) => state.mood.sadCount);
  const dispatch = useDispatch();

  return (
    <div className="p-10">
      <h3 className="text-5xl font-bold">My Mood Tracker</h3>
      <div className="gap-2 flex flex-col my-4">
        <p className="text-2xl bg-amber-400 p-2">
          You were happy {happyCount} times
        </p>
        <p className="text-2xl bg-fuchsia-900 p-2 text-white">
          You were sad {sadCount} times
        </p>
      </div>
      <div>
        <p className="text-2xl mb-1">Are you happy ?</p>
        <button
          onClick={() => dispatch(happyIncrementor)}
          className="bg-amber-400 text-2xl px-2 py-1 rounded-lg cursor-pointer"
        >
          Yes
        </button>
        <p className="text-2xl mb-1">Are you Sad ?</p>
        <button
          onClick={() => dispatch(sadIncrementor)}
          className="bg-fuchsia-900 text-2xl px-2 py-1 rounded-lg cursor-pointer text-white"
        >
          Yes
        </button>
      </div>
    </div>
  );
}

export default App;
