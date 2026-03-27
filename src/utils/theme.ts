import { createTheme } from "@mui/material";


export const theme = createTheme({
    typography: {
        fontFamily: "var(--font-inter), sans-serif"
    },
    components: {
        MuiButton: {
            styleOverrides: {
                root: {
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 6
                },
                contained: {
                    backgroundImage: "linear-gradient(140deg, var(--color-primary) 50%, var(--color-primary-container))",
                    color: "var(--color-neutral)"
                }
            }
        },
        MuiTextField: {
            styleOverrides: {
                root: {
                    backgroundColor: "var(--color-neutral)",
                    color: "white"
                }
            }
        }
    }
})