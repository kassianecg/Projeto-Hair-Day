import { scheduleFetchByDay } from "../../services/schedule-fetch-by-day.js";
import { schedulesShow } from "./show.js";
import { hoursLoad } from "../form/hours-load.js";

// Seleciona o input de data
const selectedDate = document.querySelector("#date")

export async function schedulesDay() {
  // Obtém a data do input
  const date = selectedDate.value;

  // Buscando na API os agendamentos do dia selecionado
  const dailySchedules = await scheduleFetchByDay({ date });
  // console.log(dailySchedules)

  // Exibe os agendamentos
  schedulesShow({ dailySchedules });

  // Recupera a data selecionada
  hoursLoad({ date, dailySchedules });
}