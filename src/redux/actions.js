export const ADD_TO_CART = "ADD_TO_CART";
export const REMOVE_FROM_CART = "REMOVE_FROM_CART";
export const UPDATE_CART_ITEM = "UPDATE_CART_ITEM";
export const MERGE_CART_ITEMS = "MERGE_CART_ITEMS";

export const addToCart = (item) => {
  return {
    type: ADD_TO_CART,
    payload: item,
  };
};

export const removeFromCart = (itemId) => {
  return {
    type: REMOVE_FROM_CART,
    payload: itemId,
  };
};

export const updateCartItem = (itemId, updates) => {
  return {
    type: UPDATE_CART_ITEM,
    payload: { itemId, updates },
  };
};

export const mergeCartItems = (targetId, sourceId, addedQuantity) => {
  return {
    type: MERGE_CART_ITEMS,
    payload: { targetId, sourceId, addedQuantity },
  };
};
