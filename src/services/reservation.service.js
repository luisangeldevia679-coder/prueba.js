import { http } from "@/api/http";

export const getReservations = () =>
  http.get("/reservation");

export const createReservations = (data) =>
  http.post("/reservation", data);


