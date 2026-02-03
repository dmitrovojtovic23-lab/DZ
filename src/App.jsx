import "./App.css";
import BookListPage from "./pages/booksPage/BookListPage";
import AuthorListPage from "./pages/authorsPage/AuthorsListPage";
import AuthorsCreateForm from "./pages/authorsPage/AuthorsCreateForm";
import { Routes, Route } from "react-router";
import BookCreateForm from "./pages/booksPage/BookCreateForm";
import NotFoundPage from "./pages/notFoundPage/NotFoundPage";
import MainPage from "./pages/mainPage/MainPage";
import DefaultLayout from "./components/layouts/DefaultLayout";
import BookUpdateForm from "./pages/booksPage/BookUpdateForm";
import LoginPage from "./pages/auth/loginPage/LoginPage";
import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";
import { ThemeProviderWrapper } from "./context/ThemeContext";
import RegisterPage from "./pages/auth/registerPage/RegisterPage";
import BookDetailPage from "./pages/booksPage/BookDetailPage";

function App() {
    const { isAuth, login, user } = useAuth();
    useEffect(() => {
        const authData = localStorage.getItem("auth");
        if (authData) {
            login();
        }
    }, []);

    return (
        <>
            <ThemeProviderWrapper>
                {/* Маршрути */}
                <Routes>
                    <Route
                        path="/"
                        element={
                            <DefaultLayout />
                        }
                    >
                        <Route index element={<MainPage />} />

                        {/* books */}
                        <Route path="books">
                            <Route index element={<BookListPage />} />
                            <Route path=":id" element={<BookDetailPage />} />
                            {isAuth && user.role === "admin" && (
                                <>
                                    <Route
                                        path="create"
                                        element={<BookCreateForm />}
                                    />
                                    <Route
                                        path="update/:id"
                                        element={<BookUpdateForm />}
                                    />
                                </>
                            )}
                        </Route>

                        {/* authors */}

                        <Route path="authors">
                            <Route index element={<AuthorListPage />} />
                            <Route
                                path="create"
                                element={<AuthorsCreateForm />}
                            />
                        </Route>

                        {/* auth */}

                        {/* if(!isAuth){ retun <Route/> } */}

                        {!isAuth && (
                            <>
                                <Route path="login" element={<LoginPage />} />
                                <Route
                                    path="register"
                                    element={<RegisterPage />}
                                />
                            </>
                        )}

                        {/* Якщо вказано шлях якого не існує */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Route>
                </Routes>
            </ThemeProviderWrapper>
        </>
    );
}

export default App;
