import AppRouters from "./routers/AppRouters";
import CartDrawer from "./component/cart/CartDrawer";

const App = () => {
  return (
    <>
      <AppRouters />
      <CartDrawer />
    </>
  );
};

export default App;