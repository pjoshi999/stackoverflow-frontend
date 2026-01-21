import { useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "./store/store";
import Cookies from "js-cookie";
import { fetchCurrentUser } from "./features/auth/authSlice";
import Login from "./features/auth/Login";
import Register from "./features/auth/Register";
import RequireAuth from "./features/auth/RequireAuth";
import MainLayout from "./layouts/MainLayout";
import QuestionsList from "./features/questions/QuestionsList";
import QuestionDetail from "./features/questions/QuestionDetail";
import CreateQuestion from "./features/questions/CreateQuestion";
import UserProfile from "./features/users/UserProfile";

function App() {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Check for token on load
    const token = Cookies.get("token");
    if (token) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch]);

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout>
              <QuestionsList />
            </MainLayout>
          }
        />
        <Route path="/questions" element={<Navigate to="/" replace />} />
        <Route
          path="/questions/ask"
          element={
            <RequireAuth>
              <MainLayout>
                <CreateQuestion />
              </MainLayout>
            </RequireAuth>
          }
        />
        <Route
          path="/questions/:id"
          element={
            <MainLayout>
              <QuestionDetail />
            </MainLayout>
          }
        />
        <Route
          path="/users/:id"
          element={
            <MainLayout>
              <UserProfile />
            </MainLayout>
          }
        />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route path="*" element={<div>404 Not Found</div>} />
      </Routes>
    </Router>
  );
}

export default App;
