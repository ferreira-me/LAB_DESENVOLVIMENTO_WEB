import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { BooksProvider } from "./context/BooksContext";
import Home from "./pages/Home";
import Course from "./pages/Course";
import {
  AppBar,
  Toolbar,
  Button,
  Container,
  CssBaseline,
  Typography,
  IconButton,
} from "@mui/material";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import { useMemo, useState } from "react";

export default function App() {
  // alterna tema claro/escuro
  const [mode, setMode] = useState<"light" | "dark">("light");
  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: { main: mode === "light" ? "#1e88e5" : "#90caf9" },
          background: {
            default: mode === "light" ? "#f7f8fa" : "#0f1115",
            paper: mode === "light" ? "#ffffff" : "#151922",
          },
        },
        shape: { borderRadius: 14 },
        typography: {
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial',
        },
        components: {
          MuiCard: { styleOverrides: { root: { borderColor: "rgba(0,0,0,0.06)" } } },
          MuiButton: { defaultProps: { disableElevation: true } },
          MuiContainer: { defaultProps: { maxWidth: "lg" } },
        },
      }),
    [mode]
  );

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BooksProvider>
        <BrowserRouter>
          <AppBar
            position="sticky"
            color="transparent"
            elevation={0}
            sx={{
              borderBottom: 1,
              borderColor: "divider",
              backdropFilter: "saturate(180%) blur(8px)",
            }}
          >
            <Toolbar sx={{ gap: 2 }}>
              <Typography
                variant="h6"
                component={Link}
                to="/"
                sx={{ textDecoration: "none", color: "text.primary", fontWeight: 800 }}
              >
                DSM Books
              </Typography>

              <Button component={Link} to="/" color="inherit">
                Início
              </Button>
              <Button component={Link} to="/cursos" color="inherit">
                Filtrar por Disciplina
              </Button>

              <span style={{ flex: 1 }} />
              <IconButton
                onClick={() => setMode((m) => (m === "light" ? "dark" : "light"))}
                color="inherit"
                aria-label="Toggle theme"
              >
                {mode === "light" ? "🌙" : "🌞"}
              </IconButton>
            </Toolbar>
          </AppBar>

          <Container sx={{ py: 4 }}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cursos" element={<Course />} />
            </Routes>
          </Container>
        </BrowserRouter>
      </BooksProvider>
    </ThemeProvider>
  );
}
