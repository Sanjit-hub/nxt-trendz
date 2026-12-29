import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

import PaymentPopup from '../PaymentPopup'
import CartContext from '../../context/CartContext'

import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      const orderTotalAmount = cartList.reduce(
        (total, item) => total + item.price * item.quantity,
        0,
      )

      const totalItemsCount = cartList.length

      return (
        <div className="cart-summary-container">
          <div className="order-total-container">
            <h1 className="order-total-text">
              Order Total:{' '}
              <span className="order-total-amount">
                Rs {orderTotalAmount}/-
              </span>
            </h1>
            <p className="total-items-count-text">
              {totalItemsCount} Items in Cart
            </p>
          </div>
          <Popup
            modal
            trigger={
              <button type="button" className="checkout-button">
                Checkout
              </button>
            }
            overlayStyle={{backgroundColor: 'rgba(15, 23, 42, 0.6)'}}
          >
            {close => <PaymentPopup close={close} />}
          </Popup>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
