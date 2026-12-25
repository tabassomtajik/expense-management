
import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";

import App from "./App";
import { store } from "./redux/store";
import { ExpenseProvider } from "./context/ExpenseProvider";

import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/700.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <ExpenseProvider>
        <App />
      </ExpenseProvider>
    </Provider>
  </React.StrictMode>
);
