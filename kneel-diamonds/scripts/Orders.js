import { placeOrder } from "./TransientState.js"

export const OrderButton = () => {
    return `<button id="placeOrderBtn">Place Order</button>`
}

export const addOrderButtonListener = () => {
    document.querySelector("#placeOrderBtn").addEventListener("click", () => {
        placeOrder()
    })
}
export const Orders = async () => {
    const fetchResponse = await fetch("http://localhost:8088/orders?_expand=metal&_expand=style&_expand=size")
    const orders = await fetchResponse.json()
let ordersHTML = orders.map(
    (order) => {const ordersPrice = order.metal.price + order.style.price + order.size.price

    return `<div>Order #${order.id} cost ${ordersPrice}</div>`
        }
    )

return ordersHTML.join("")
}