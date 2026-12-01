import { apiFetch } from "./client";

export interface Note {
  id: number;
  title: string;
  content: string;
  createdAt: string;
}

export interface NewNote {
  title: string;
  content?: string;
}

export const getNotes = () => apiFetch<Note[]>("/api/notes");

export const createNote = (note: NewNote) =>
  apiFetch<Note>("/api/notes", {
    method: "POST",
    body: JSON.stringify(note),
  });
