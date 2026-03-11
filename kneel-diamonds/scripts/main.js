import { MetalOptions } from './MetalOptions.js'
import { StyleOptions } from './StyleOptions.js'
import { SizeOptions } from './SizeOptions.js'
import {setMetalChoice, setStyleChoice, setSizeChoice} from './TransientState.js'
import {Orders, OrderButton, addOrderButtonListener} from "./Orders.js"

const container = document.querySelector("#container")
const render = async () => {
    const metalOptionsHTML = await MetalOptions()
    const styleOptionsHTML = await StyleOptions()
    const sizeOptionsHTML = await SizeOptions()
    const ordersHTML = await Orders()
    const composedHTML = `
        <h1>Kneel Diamonds</h1>

        <article class="choices">
            <section class="choices__metals options">
                <h2>Metals</h2>
                ${metalOptionsHTML}
            </section>

            <section class="choices__sizes options">
                <h2>Sizes</h2>
                ${sizeOptionsHTML}
            </section>

            <section class="choices__styles options">
                <h2>Styles</h2>
                ${styleOptionsHTML}
            </section>
        </article>

        <article class="order">
        ${OrderButton()}
        </article>

        <article class="customOrders">
            <h2>Custom Jewelry Orders</h2>
        ${ordersHTML}
        </article>
    `
    container.innerHTML = composedHTML
    addOrderButtonListener()
}
    render ()
document.addEventListener("orderSubmitted", () => {
    console.log("State of data has changed. Regenerating HTML...")
    render()
})


document.addEventListener("orderSubmitted", event => {
    console.log("State of data has changed. Regenerating HTML...")
    render()
})

const handleMetalChoice = (event) => {
    if (event.target.name === "metal") {
        setMetalChoice(parseInt(event.target.value))
    }
}
const handleStyleChoice = (event) => {
    if (event.target.name === "style") {
        setStyleChoice(parseInt(event.target.value))
    }
}
const handleSizeChoice = (event) => {
    if (event.target.name === "size") {
        setSizeChoice(parseInt(event.target.value))
    }
}

document.addEventListener("change", handleMetalChoice)
document.addEventListener("change", handleStyleChoice)
document.addEventListener("change", handleSizeChoice)