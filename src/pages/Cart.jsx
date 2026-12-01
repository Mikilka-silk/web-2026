import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  updateCartItem,
  mergeCartItems,
} from "../redux/actions";
import PositionAwareButton from "../components/PositionAwareButton";
import Modal from "../components/Modal";
import "../css/Cart.css";

const Cart = () => {
  const cartItems = useSelector((state) => state.cartItems);
  const dispatch = useDispatch();

  const [editingItem, setEditingItem] = useState(null);
  const [editQuantity, setEditQuantity] = useState(1);
  const [editFrame, setEditFrame] = useState("Без рами");

  // Стан для модалки об'єднання дублікатів
  const [mergeData, setMergeData] = useState(null);

  const handleRemove = (id) => {
    dispatch(removeFromCart(id));
  };

  const openEditModal = (item) => {
    setEditingItem(item);
    setEditQuantity(item.quantity);
    setEditFrame(item.frameType);
  };

  const getFramePrice = (type) => {
    if (type === "Дерев'яна рама") return 30;
    if (type === "Металева рама") return 50;
    return 0;
  };

  const handleSaveEdit = () => {
    if (!editingItem) return;

    // Шукаємо дублікат: інший id, але та сама картина та обрана рамка
    const duplicateItem = cartItems.find(
      (item) =>
        item.id !== editingItem.id &&
        item.title === editingItem.title &&
        item.frameType === editFrame,
    );

    if (duplicateItem) {
      // Знайшли збіг — зберігаємо дані для мерджу і відкриваємо модалку
      setMergeData({
        targetItem: duplicateItem,
        sourceItem: editingItem,
        addedQuantity: editQuantity,
      });
      setEditingItem(null);
    } else {
      // Дублікатів немає — оновлюємо як зазвичай
      const basePrice =
        editingItem.unitPrice - getFramePrice(editingItem.frameType);
      const newUnitPrice = basePrice + getFramePrice(editFrame);

      dispatch(
        updateCartItem(editingItem.id, {
          quantity: editQuantity,
          frameType: editFrame,
          unitPrice: newUnitPrice,
        }),
      );
      setEditingItem(null);
    }
  };

  const handleConfirmMerge = () => {
    if (!mergeData) return;
    dispatch(
      mergeCartItems(
        mergeData.targetItem.id,
        mergeData.sourceItem.id,
        mergeData.addedQuantity,
      ),
    );
    setMergeData(null);
  };

  const totalCartPrice = cartItems.reduce(
    (total, item) => total + item.unitPrice * item.quantity,
    0,
  );

  return (
    <div className="cart-page">
      <h1>Ваш кошик:</h1>
      {cartItems.length === 0 ? (
        <p>Кошик наразі порожній.</p>
      ) : (
        <div className="cart-list">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <img
                src={item.imageSrc}
                alt={item.title}
                className="cart-item-image"
              />
              <div className="cart-item-info">
                <h2>{item.title}</h2>
                <p className="cart-item-artist">
                  <strong>Художник:</strong> {item.artist}
                </p>
                <p>
                  <strong>Оформлення:</strong> {item.frameType}
                </p>
                <p>
                  <strong>Кількість:</strong> {item.quantity}
                </p>
                <p className="cart-item-price">
                  <strong>Сума:</strong> ${item.unitPrice * item.quantity}
                </p>

                <div className="cart-item-actions">
                  <PositionAwareButton
                    text="Редагувати"
                    onClick={() => openEditModal(item)}
                  />
                  <PositionAwareButton
                    text="Видалити"
                    onClick={() => handleRemove(item.id)}
                  />
                </div>
              </div>
            </div>
          ))}

          <div className="cart-summary">
            <h2>Загальна сума: ${totalCartPrice}</h2>
            <PositionAwareButton
              text="Перейти до оплати"
              onClick={() => console.log("Checkout")}
            />
          </div>
        </div>
      )}

      {/* Модалка редагування */}
      <Modal isOpen={!!editingItem} onClose={() => setEditingItem(null)}>
        {editingItem && (
          <div className="edit-cart-modal">
            <h2>Редагувати: {editingItem.title}</h2>

            <div className="modal-form-group">
              <label>Кількість:</label>
              <input
                type="number"
                min="1"
                max="10"
                value={editQuantity}
                onChange={(e) => setEditQuantity(parseInt(e.target.value) || 1)}
                className="modal-input"
              />
            </div>

            <div className="modal-form-group">
              <label>Оформлення:</label>
              <select
                value={editFrame}
                onChange={(e) => setEditFrame(e.target.value)}
                className="modal-select"
              >
                <option value="Без рами">Без рами (полотно)</option>
                <option value="Дерев'яна рама">Дерев'яна рама (+$30)</option>
                <option value="Металева рама">Металева рама (+$50)</option>
              </select>
            </div>

            <div className="modal-actions">
              <PositionAwareButton
                text="Скасувати"
                onClick={() => setEditingItem(null)}
              />
              <PositionAwareButton
                text="Зберегти зміни"
                onClick={handleSaveEdit}
              />
            </div>
          </div>
        )}
      </Modal>

      {/* Модалка підтвердження об'єднання (Merge) */}
      <Modal isOpen={!!mergeData} onClose={() => setMergeData(null)}>
        {mergeData && (
          <div className="edit-cart-modal">
            <h2>Об'єднати однакові позиції?</h2>
            <p>
              У кошику вже є картина{" "}
              <strong>«{mergeData.targetItem.title}»</strong> з оформленням{" "}
              <strong>«{mergeData.targetItem.frameType}»</strong>.
            </p>
            <p>
              Об'єднати їх в одну позицію із загальною кількістю{" "}
              <strong>
                {mergeData.targetItem.quantity + mergeData.addedQuantity}
              </strong>
              ?
            </p>

            <div className="modal-actions">
              <PositionAwareButton
                text="Скасувати"
                onClick={() => setMergeData(null)}
              />
              <PositionAwareButton
                text="Об'єднати"
                onClick={handleConfirmMerge}
              />
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default Cart;
