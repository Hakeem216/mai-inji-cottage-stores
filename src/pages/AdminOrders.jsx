import '../styles/AdminOrder.css';

function AdminOrders({ orders, onUpdateStatus }) {
  const totalRevenue = orders.reduce(
    (total, order) => total + order.total,
    0
  );

  return (
    <section className="admin-page">
      <div className="admin-header">
        <span>MAI-INJI COTTAGE STORES</span>
        <h1>Order Management</h1>
        <p>Manage customer orders and track deliveries.</p>
      </div>

      <div className="admin-stats">
        <div className="admin-stat">
          <span>Total Orders</span>
          <h2>{orders.length}</h2>
        </div>

        <div className="admin-stat">
          <span>Total Revenue</span>
          <h2>₦{totalRevenue.toLocaleString('en-NG')}</h2>
        </div>

        <div className="admin-stat">
          <span>Pending Orders</span>
          <h2>
            {orders.filter((order) => order.status === 'Pending').length}
          </h2>
        </div>
      </div>

      <div className="admin-orders">
        <h2>Customer Orders</h2>

        {orders.length === 0 ? (
          <p className="empty-orders">No orders have been received yet.</p>
        ) : (
          orders.map((order) => (
            <div className="admin-order-card" key={order.orderNumber}>
              <div className="admin-order-top">
                <div>
                  <strong>{order.orderNumber}</strong>
                  <p>{order.customer.fullName}</p>
                  <small>{order.customer.phone}</small>
                </div>

                <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span>
              </div>

              <div className="admin-order-details">
                <p>
                  <strong>Delivery:</strong> {order.customer.address},
                  {' '}{order.customer.city}, {order.customer.state}
                </p>

                <p>
                  <strong>Payment:</strong> {order.customer.paymentMethod}
                </p>

                <p>
                  <strong>Items:</strong> {order.items.length}
                </p>

                <p>
                  <strong>Total:</strong> ₦
                  {order.total.toLocaleString('en-NG')}
                </p>
              </div>

              <div className="admin-status-control">
                <label>Update Order Status:</label>

                <select
                  value={order.status}
                  onChange={(e) =>
                    onUpdateStatus(order.orderNumber, e.target.value)
                  }
                >
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Shipped">Shipped</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  );
}

export default AdminOrders;