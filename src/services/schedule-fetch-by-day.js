import dayjs from "dayjs";
import { apiConfig } from "./api-config";

export async function scheduleFetchByDay({ date }) {
  try {
    // Fazendo a requisição para a API usando o endpoint específico para buscar a programação por dia
    const response = await fetch(`${apiConfig.baseURL}/schedules`)

    // Verificando se a resposta foi bem-sucedida
    const data = await response.json()

    // Filtra os agendamento pelo dia selecionado
    const dailySchedules = data.filter((schedule) =>dayjs(date).isSame(schedule.when, "day"))

    return dailySchedules

  } catch (error) {
    console.log(error)
    alert("Não foi possível buscar os agendamentos do dia selecionado")
  }
}