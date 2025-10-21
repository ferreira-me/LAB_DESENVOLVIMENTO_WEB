import React, { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { Book } from "../types";

interface BooksContextType {
  books: Book[];
  loading: boolean;
}

const BooksContext = createContext<BooksContextType>({ books: [], loading: true });

export const useBooks = () => useContext(BooksContext);

export const BooksProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("/data/books.json")
      .then((response) => setBooks(response.data))
      .catch((err) => console.error("Erro ao carregar books.json", err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <BooksContext.Provider value={{ books, loading }}>
      {children}
    </BooksContext.Provider>
  );
};
