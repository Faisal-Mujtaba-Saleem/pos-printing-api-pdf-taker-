import React from "react"
import "./bill.css"

const Bill = () => {
  return (
    <div className="bill-section">
      <div className="nav-title">Bill</div>
      <div className="bill-container">
        <table className="bill-table">
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Price</th>
              <th>Quantity</th>
              <th></th>
            </tr>
          </thead>
          <tbody className="t-scroll">
        
       
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
        
          
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
         
          
              <tr>
              <td>AMERICANO Cold</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
              <tr>
              <td>V60 Hot</td>
              <td>OMR 0.500</td>
              <td><input type="number" value={1} className="qty-input" /></td>
              <td><button className="delete-btn">🗑️</button></td>
            </tr>
          </tbody>
        </table>

        <div className="bill-summary">
          <p>Total: <span>OMR 0.476</span></p>
          <p>VAT 5%: <span>OMR 0.024</span></p>
          <p><strong>Grand Total:</strong> <span>OMR 0.500</span></p>
        </div>

        <div className="bill-buttons">
          <button className="btn cancel">Cancel</button>
          <button className="btn order">Order</button>
          <button className="btn submit">Submit</button>
        </div>
      </div>
    </div>
  )
}

export default Bill
