import type { User } from "../src/types/user.type";
import { authFetch } from "./auth";

export async function getAllUsers(): Promise<User[]> {
  return authFetch('/users/all');
}

/** Caller's own profile with the authoritative role (read from the database, not from JWT metadata). */
export async function getMe(): Promise<User> {
  return authFetch('/users/me');
}