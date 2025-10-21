import { useBooks } from "../context/BooksContext";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Chip,
  Stack,
  Divider,
  Skeleton,
} from "@mui/material";
import type { Book } from "../types";

type BookListProps = {
  data?: Book[]; // permite receber lista filtrada
};

export default function BookList({ data }: BookListProps) {
  const { books, loading } = useBooks();
  const items: Book[] = data ?? books;

  // grade responsiva com CSS Grid (sem dependência do Grid do MUI)
  const gridSx = {
    display: "grid",
    gridTemplateColumns: {
      xs: "1fr",
      sm: "repeat(2, 1fr)",
      lg: "repeat(3, 1fr)",
    },
    gap: 2,
  } as const;

  if (loading) {
    return (
      <Box sx={gridSx}>
        {Array.from({ length: 6 }).map((_, i) => (
          <Card key={i} sx={{ p: 2 }}>
            <Skeleton variant="text" height={28} />
            <Skeleton variant="text" width="60%" />
            <Skeleton variant="rounded" height={16} sx={{ mt: 1, width: 120 }} />
          </Card>
        ))}
      </Box>
    );
  }

  if (!items.length) {
    return (
      <Typography variant="body1" color="text.secondary">
        Nenhum livro encontrado com os filtros atuais.
      </Typography>
    );
  }

  return (
    <Box sx={gridSx}>
      {items.map((book, idx) => (
        <Card
          key={idx}
          variant="outlined"
          sx={{
            height: "100%",
            transition: "all .25s ease",
            "&:hover": { transform: "translateY(-2px)", boxShadow: 4, borderColor: "divider" },
          }}
        >
          <CardContent>
            <Stack spacing={1}>
              <Typography variant="h6" lineHeight={1.2}>
                {book.title}
              </Typography>

              <Typography variant="body2" color="text.secondary">
                {book.author} — {book.publisher} ({book.year})
              </Typography>

              <Divider />

              <Stack direction="row" spacing={1} sx={{ pt: 1 }} flexWrap="wrap" useFlexGap>
                <Chip size="small" label={book.course} />
                <Chip size="small" variant="outlined" label={`Sem. ${book.semester}`} />
              </Stack>
            </Stack>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
