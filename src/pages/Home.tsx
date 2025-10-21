import { Typography, Stack } from "@mui/material";
import BookList from "../components/BookList";

export default function Home() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" fontWeight={700}>
        Referências Bibliográficas
      </Typography>
      <BookList />
    </Stack>
  );
}
