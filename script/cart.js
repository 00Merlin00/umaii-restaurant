document.addEventListener('DOMContentLoaded', () => {
  let cart = JSON.parse(localStorage.getItem('cart')) || []

  const cartCount = document.getElementById('cart-count')
  const controls = document.querySelectorAll('.cart-control')

  function updateCartCount() {
    const total = cart.reduce((sum, item) => sum + item.quantity, 0)
    if (cartCount) {
      cartCount.style.display = total > 0 ? 'flex' : 'none'
      cartCount.textContent = total
    }
  }

  function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart))
    updateCartCount()
  }

  function getItem(id) {
    return cart.find((item) => item.id === id)
  }

  controls.forEach((control) => {
    const id = control.dataset.id
    const name = control.dataset.name
    const price = Number(control.dataset.price)

    const existing = getItem(id)

    if (existing) {
      renderQty(control, existing.quantity)
    }

    control.addEventListener('click', (e) => {
      if (e.target.classList.contains('add-btn')) {
        cart.push({ id, name, price, quantity: 1 })
        renderQty(control, 1)
        saveCart()
      }

      if (e.target.classList.contains('plus')) {
        const item = getItem(id)
        item.quantity++
        updateQty(control, item.quantity)
        saveCart()
      }

      if (e.target.classList.contains('minus')) {
        const item = getItem(id)
        item.quantity--

        if (item.quantity === 0) {
          cart = cart.filter((i) => i.id !== id)
          resetBtn(control)
        } else {
          updateQty(control, item.quantity)
        }
        saveCart()
      }
    })
  })

  function renderQty(control, qty) {
    control.innerHTML = `
      <div class="qty-control">
        <button class="minus">-</button>
        <span>${qty}</span>
        <button class="plus">+</button>
      </div>
    `
  }

  function updateQty(control, qty) {
    control.querySelector('span').textContent = qty
  }

  function resetBtn(control) {
    control.innerHTML = `<button class="add-btn">Add to Cart</button>`
  }

  updateCartCount()
})
