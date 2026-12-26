import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { RootState } from "./store";
import type { AuthUser } from "./authSlice";

export interface HistoryItem {
  _id: string;
  title: string;
  category: "period" | "figure" | "event";
  period: string;
  eventDate?: string;
  summary: string;
  content: string;
  imageUrl?: string;
  createdAt?: string;
}

export interface HistoryPayload {
  title: string;
  category: "period" | "figure" | "event";
  period: string;
  eventDate?: string;
  summary: string;
  content: string;
  imageUrl?: string;
}

const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const apiSlice = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: API_BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      if (token) {
        headers.set("authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ["History", "Users"],
  endpoints: (builder) => ({
    login: builder.mutation<
      { token: string; user: AuthUser },
      { email: string; password: string }
    >({
      query: (credentials) => ({
        url: "/auth/login",
        method: "POST",
        body: credentials,
      }),
    }),

    register: builder.mutation<
      { token: string; user: AuthUser },
      { name: string; email: string; password: string }
    >({
      query: (userData) => ({
        url: "/auth/register",
        method: "POST",
        body: userData,
      }),
    }),

    getHistories: builder.query<
      HistoryItem[],
      { q?: string; category?: string } | void
    >({
      query: (params) => {
        const searchParams = new URLSearchParams();

        if (params && typeof params === "object") {
          if (params.q) searchParams.set("q", params.q);
          if (params.category) searchParams.set("category", params.category);
        }

        const queryString = searchParams.toString();

        return queryString ? `/histories?${queryString}` : "/histories";
      },
      providesTags: ["History"],
    }),

    createHistory: builder.mutation<HistoryItem, HistoryPayload>({
      query: (body) => ({
        url: "/histories",
        method: "POST",
        body,
      }),
      invalidatesTags: ["History"],
    }),

    updateHistory: builder.mutation<
      HistoryItem,
      { id: string; data: Partial<HistoryPayload> }
    >({
      query: ({ id, data }) => ({
        url: `/histories/${id}`,
        method: "PUT",
        body: data,
      }),
      invalidatesTags: ["History"],
    }),

    deleteHistory: builder.mutation<{ message: string; id: string }, string>({
      query: (id) => ({
        url: `/histories/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["History"],
    }),

    getUsers: builder.query<AuthUser[], void>({
      query: () => "/users",
      providesTags: ["Users"],
    }),

    updateUserRole: builder.mutation<
      AuthUser,
      { id: string; role: "user" | "admin" }
    >({
      query: ({ id, role }) => ({
        url: `/users/${id}/role`,
        method: "PATCH",
        body: { role },
      }),
      invalidatesTags: ["Users"],
    }),

    deleteUser: builder.mutation<{ message: string }, string>({
      query: (id) => ({
        url: `/users/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useGetHistoriesQuery,
  useCreateHistoryMutation,
  useUpdateHistoryMutation,
  useDeleteHistoryMutation,
  useGetUsersQuery,
  useUpdateUserRoleMutation,
  useDeleteUserMutation,
} = apiSlice;