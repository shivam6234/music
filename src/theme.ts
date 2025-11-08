import { createTheme } from "@mui/material/styles";

const theme = createTheme({
    palette: {
        mode: "dark",
        primary: {
            main: "#7C4DFF"
        },
        secondary: { main: "#00E5FF" },
        background: {
            default: "#071024",
            paper: "#081427"
        },
        text: { primary: "#E6EEF6", secondary: "#9AA4B2" }
    },
    components: {
        MuiButton: {
            defaultProps: { disableElevation: false },
            styleOverrides: {
                root: {
                    borderRadius: 12,
                    textTransform: "none",
                    padding: "10px 16px"
                }
            }
        },
        MuiCard: {
            styleOverrides: {
                root: {
                    borderRadius: 18,
                    boxShadow: "0 8px 28px rgba(0,0,0,0.6)"
                }
            }
        }
    },
    typography: {
        fontFamily: "'Inter', sans-serif",
        h5: { fontWeight: 700 }
    }
});

export default theme;
