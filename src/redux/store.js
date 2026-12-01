import { legacy_createStore as createStore } from "redux";
import cartReducer from "./reducers";

const loadState = () => {
  try {
    const serializedState = localStorage.getItem("klaptyk_cart");
    if (serializedState === null) {
      return undefined;
    }
    return JSON.parse(serializedState);
  } catch (err) {
    console.error("Не вдалося завантажити кошик із localStorage:", err);
    return undefined;
  }
};

const saveState = (state) => {
  try {
    const serializedState = JSON.stringify({
      cartItems: state.cartItems,
    });
    localStorage.setItem("klaptyk_cart", serializedState);
  } catch (err) {
    console.error("Не вдалося зберегти кошик у localStorage:", err);
  }
};

const persistedState = loadState();

const store = createStore(
  cartReducer,
  persistedState,
  window.__REDUX_DEVTOOLS_EXTENSION__ && window.__REDUX_DEVTOOLS_EXTENSION__(),
);

store.subscribe(() => {
  saveState(store.getState());
});

export default store;
