import OrderAndSellSwitcher from "../../components/order-and-sell-switcher/OrderAndSellSwitcher"
import Main from "../main/Main"


function OrderManager() {
  return (
    <Main>
      <div>
        <OrderAndSellSwitcher />
      </div>
    </Main>
  )
}

export default OrderManager