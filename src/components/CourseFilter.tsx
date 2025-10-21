import { useBooks } from "../context/BooksContext";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  TextField,
  Stack,
  Button,
} from "@mui/material";
import { useMemo, useState } from "react";
import BookList from "./BookList";

export default function CourseFilter() {
  const { books } = useBooks();
  const [course, setCourse] = useState<string>("");
  const [q, setQ] = useState<string>("");

  const courses = useMemo(
    () => Array.from(new Set(books.map((b) => b.course))).sort(),
    [books]
  );

  const filtered = useMemo(() => {
    const byCourse = course ? books.filter((b) => b.course === course) : books;
    const query = q.trim().toLowerCase();
    if (!query) return byCourse;
    return byCourse.filter(
      (b) =>
        b.title.toLowerCase().includes(query) ||
        b.author.toLowerCase().includes(query)
    );
  }, [books, course, q]);

  const clear = () => {
    setCourse("");
    setQ("");
  };

  return (
    <Stack spacing={2}>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <FormControl fullWidth>
          <InputLabel id="course-label">Disciplina</InputLabel>
          <Select
            labelId="course-label"
            label="Disciplina"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
          >
            <MenuItem value="">
              <em>Todas</em>
            </MenuItem>
            {courses.map((c) => (
              <MenuItem key={c} value={c}>
                {c}
              </MenuItem>
            ))}
          </Select>
        </FormControl>

        <TextField
          fullWidth
          label="Buscar por título ou autor"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <Button onClick={clear} variant="outlined">
          Limpar
        </Button>
      </Stack>

      <BookList data={filtered} />
    </Stack>
  );
}
