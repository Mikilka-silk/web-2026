import {
  ADD_TO_CART,
  REMOVE_FROM_CART,
  UPDATE_CART_ITEM,
  MERGE_CART_ITEMS,
} from "./actions";

const initialState = {
  cartItems: [],
};

const cartReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_TO_CART:
      const existingItemIndex = state.cartItems.findIndex(
        (item) => item.id === action.payload.id,
      );

      if (existingItemIndex >= 0) {
        const updatedCartItems = [...state.cartItems];
        updatedCartItems[existingItemIndex] = {
          ...updatedCartItems[existingItemIndex],
          quantity: updatedCartItems[existingItemIndex].quantity + 1,
        };

        return {
          ...state,
          cartItems: updatedCartItems,
        };
      } else {
        return {
          ...state,
          cartItems: [...state.cartItems, { ...action.payload, quantity: 1 }],
        };
      }

    case REMOVE_FROM_CART:
      return {
        ...state,
        cartItems: state.cartItems.filter((item) => item.id !== action.payload),
      };

    case UPDATE_CART_ITEM:
      return {
        ...state,
        cartItems: state.cartItems.map((item) =>
          item.id === action.payload.itemId
            ? { ...item, ...action.payload.updates }
            : item,
        ),
      };

    case MERGE_CART_ITEMS:
      const { targetId, sourceId, addedQuantity } = action.payload;
      return {
        ...state,
        cartItems: state.cartItems
          .map((item) =>
            item.id === targetId
              ? { ...item, quantity: item.quantity + addedQuantity }
              : item,
          )
          .filter((item) => item.id !== sourceId),
      };

    default:
      return state;
  }
};

export default cartReducer;
