import { Container } from "@mui/material";
import Footer from "../footer/Footer";
import Navbar from "../navbar/Navbar";
import { Outlet } from "react-router";
import { useTheme } from "../../context/ThemeContext";

const DefaultLayout = () => {
    const { isDark, setIsDark } = useTheme();
    return (
        <>
            <Navbar isDark={isDark} setIsDark={setIsDark}/>
            <Container sx={{minHeight: "100vh"}}>
                <Outlet />
            </Container>
            <Footer />
        </>
    );
};

export default DefaultLayout;
