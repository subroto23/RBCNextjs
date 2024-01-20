"use client";
import { store } from "./store";
const { Provider } = require("react-redux");

const ProviderRedux = ({ children }) => {
  return (
    <Provider store={store}>
      {children}
    </Provider>
  );
};

export default ProviderRedux;
