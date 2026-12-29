import {Component} from 'react'

import CartContext from '../../context/CartContext'

import './index.css'

const paymentOptionsList = [
  {id: 'CARD', displayText: 'Card', isDisabled: true},
  {id: 'NET BANKING', displayText: 'Net Banking', isDisabled: true},
  {id: 'UPI', displayText: 'UPI', isDisabled: true},
  {id: 'WALLET', displayText: 'Wallet', isDisabled: true},
  {id: 'CASH ON DELIVERY', displayText: 'Cash on Delivery', isDisabled: false},
]

class PaymentPopup extends Component {
  state = {
    paymentMethod: '',
    isOrderPlaced: false,
  }

  onSelectPaymentMethod = event => {
    this.setState({paymentMethod: event.target.value})
  }

  onConfirmOrder = () => {
    this.setState({isOrderPlaced: true})
  }

  render() {
    const {close} = this.props
    const {paymentMethod, isOrderPlaced} = this.state

    return (
      <CartContext.Consumer>
        {value => {
          const {cartList} = value
          const totalItems = cartList.length
          const totalAmount = cartList.reduce(
            (acc, item) => acc + item.price * item.quantity,
            0,
          )

          return (
            <div className="payment-popup-container">
              <button type="button" className="close-popup-btn" onClick={close}>
                &times;
              </button>

              {isOrderPlaced ? (
                <div className="order-success-container">
                  <p className="success-message">
                    Your order has been placed successfully
                  </p>
                </div>
              ) : (
                <>
                  <h1 className="payment-heading">Payment Details</h1>
                  <p className="payment-sub-heading">Payment Method</p>

                  <ul className="payment-options-list">
                    {paymentOptionsList.map(eachMethod => (
                      <li key={eachMethod.id} className="payment-option-item">
                        <input
                          type="radio"
                          id={eachMethod.id}
                          name="paymentMethod"
                          value={eachMethod.id}
                          disabled={eachMethod.isDisabled}
                          onChange={this.onSelectPaymentMethod}
                          className="payment-radio-input"
                        />
                        <label
                          htmlFor={eachMethod.id}
                          className={`payment-label ${
                            eachMethod.isDisabled ? 'disabled-label' : ''
                          }`}
                        >
                          {eachMethod.displayText}
                        </label>
                      </li>
                    ))}
                  </ul>

                  <div className="order-summary-details">
                    <h2 className="summary-heading">Order Summary</h2>
                    <div className="summary-row">
                      <p className="summary-text">Items:</p>
                      <p className="summary-value">{totalItems}</p>
                    </div>
                    <div className="summary-row">
                      <p className="summary-text">Total Price:</p>
                      <p className="summary-value">Rs {totalAmount}/-</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="confirm-order-btn"
                    disabled={paymentMethod !== 'CASH ON DELIVERY'}
                    onClick={this.onConfirmOrder}
                  >
                    Confirm Order
                  </button>
                </>
              )}
            </div>
          )
        }}
      </CartContext.Consumer>
    )
  }
}

export default PaymentPopup
