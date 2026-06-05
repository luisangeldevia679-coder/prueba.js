import ReservationCard from "@components/ReservationCard";
import { getReservations } from "@services/reservation.service";
import { getSession } from "@/utils";
import { createReservations } from "../services/reservation.service";

export const homeController = async () => {
    const botonNuevaReserva = document.getElementById('btn-nueva-reserva');

  // 2. Validamos que el botón exista (ya que si entra un 'admin', este botón no se renderiza)
  if (botonNuevaReserva) {
    botonNuevaReserva.addEventListener('click', () => {
      
      // Opción A: Si el formulario está en otra página web/URL de la API
      window.location.href = '';
    }
  )}
  const container = document.querySelector("#reservationsContainer");

  const user = getSession();

  const reservations = await getReservations();

  const filteredReservations =
    user.role === "admin"
      ? reservations
      : reservations.filter((reservation) => reservation.userId === user.id);

  container.innerHTML = container.innerHTML = filteredReservations?.length
    ? filteredReservations
        .map((reservation) => ReservationCard(reservation))
        .join("")
    : `
      <div class="w-full text-center py-8 col-span-2">
        <p class="text-slate-500">
          No hay reservas disponibles
        </p>
      </div>
    `;
};
const buttons = document.querySelectorAll('mt-3 bg-green-600 text-white px-4 py-2 rounded');
const appDiv = document.getElementById('bg-white p-5 rounded-lg shadow mb-6');

buttons.forEach(button =>{
  button,addEventListener('click',(e)=> {
    e.preventDefault();
  })})



