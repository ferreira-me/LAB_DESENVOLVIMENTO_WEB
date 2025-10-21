import { Typography, Stack } from "@mui/material";
import CourseFilter from "../components/CourseFilter";

export default function Course() {
  return (
    <Stack spacing={2}>
      <Typography variant="h4" fontWeight={700}>
        Filtrar por Disciplina
      </Typography>
      <CourseFilter />
    </Stack>
  );
}
