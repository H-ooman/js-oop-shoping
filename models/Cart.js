import Display from "./Display.js";

class Cart extends Display {
  constructor(parent, price) {
    super(parent);
    this.parent = parent;
    this.price = price;
    this.products = [];
    this.toShow = [];
    this.parent.addEventListener("click", this);
  }

  productImg(data) {
    const { image, alt } = data;
    return `<img alt="${alt}" src="${image}" />`;
  }

  productInfo(data) {
    const { name, price } = data;
    return ` 
      <div id="cart-info">
        <h4>${name}</h4>
        <p>$ ${price}</p>
      </div>
    `;
  }

  productControl(data, qty) {
    const { id } = data;
    return ` 
      <div id="cart-control">
        <div>
          <button data-id=${id}>-</button>
          <span>${qty}</span>
          <button data-id=${id}>+</button>
        </div>
        <button data-id=${id}>Remove</button>
      </div>
    `;
  }

  handleEvent(event) {
    const tagName = event.target.tagName;
    const id = event.target.dataset.id;
    const type = event.target.innerText;

    if (tagName !== "BUTTON") return;

    switch (type) {
      case "+":
        this.increase(id);
        break;
      case "-":
        this.decrease(id);
        break;
      case "Remove":
        this.remove(id);
        break;
    }
  }

  increase(id) {
    const product = this.products.find((p) => p.id === +id);
    if (product) {
      this.products.push(product);
      this.showProducts();
      this.calculateTotalPrice();
    }
  }

  decrease(id) {
    const index = this.products.findIndex((p) => p.id === +id);
    if (index !== -1) {
      this.products.splice(index, 1);
      this.showProducts();
      this.calculateTotalPrice();
    }
  }

  remove(id) {
    this.products = this.products.filter((p) => p.id !== +id);
    this.showProducts();
    this.calculateTotalPrice();
  }

  calculateTotalPrice() {
    const total = this.products.reduce((acc, cur) => acc + cur.price, 0);
    this.price.innerText = "$" + total;
  }
}

export default Cart;
