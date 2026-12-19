import ReactDOM from "react-dom/client";
import App from "./App";
import { ExpenseProvider } from "./context/ExpenseProvider";
import "./index.css";



ReactDOM.createRoot(document.getElementById("root")).render(
  <ExpenseProvider>
    <App />
  </ExpenseProvider>
);