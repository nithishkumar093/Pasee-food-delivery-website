export function createOrderFromCart(cart, user) {
  const id = `PASEE-${Date.now().toString(36).toUpperCase()}`
  const createdAt = new Date().toISOString()

  return {
    id,
    createdAt,
    customer: user ? { name: user.name, email: user.email } : null,
    items: cart.items.map((i) => ({
      restaurantId: i.restaurantId,
      restaurantName: i.restaurantName,
      itemId: i.itemId,
      name: i.name,
      price: i.price,
      qty: i.qty,
      lineTotal: i.price * i.qty,
    })),
    subtotal: cart.subtotal,
    deliveryFee: 0,
    total: cart.subtotal,
  }
}

export function buildPaymentQrValue(order) {
  return JSON.stringify({
    merchant: 'Pasee',
    type: 'pay',
    orderId: order.id,
    amount: order.total,
    currency: 'INR',
    createdAt: order.createdAt,
  })
}

