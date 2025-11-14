// src/services/api.ts
import axios from "axios";
import type { Profile } from "../types";

const BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

export const api = axios.create({
  baseURL: BASE,
  timeout: 10000,
});

export const getProfiles = async (): Promise<Profile[]> => {
  const res = await api.get("/profiles");
  const data = res.data;
  // Defensive: if the response is { profiles: [...] } or similar, coerce to an array
  if (Array.isArray(data)) return data;
  if (data && Array.isArray(data.profiles)) return data.profiles;
  // If it's something else, log and return empty array
  console.error("getProfiles: unexpected response shape", data);
  return [];
};

export const getProfile = async (id: number): Promise<Profile> => {
  const res = await api.get<Profile>(`/profiles/${id}`);
  return res.data;
};

export const createProfile = async (p: Partial<Profile>) => {
  const res = await api.post("/profiles", p);
  return res.data;
};

export const updateProfile = async (id: number, p: Partial<Profile>) => {
  const res = await api.put(`/profiles/${id}`, p);
  return res.data;
};

export const deleteProfile = async (id: number) => {
  const res = await api.delete(`/profiles/${id}`);
  return res.data;
};