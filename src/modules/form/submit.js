import dayjs from "dayjs";

import { scheduleNew } from "../../services/schedule-new.js";
import { schedulesDay } from "../schedules/load.js";

const form = document.querySelector("form");
const clientName = document.getElementById("client");
const selectedDate = document.getElementById("date");

// Data atual para o input
const inputToday = dayjs(new Date()).format("YYYY-MM-DD");

// Carrega a data atual
selectedDate.value = inputToday;

// Define a data mínima como sendo a data atual.
selectedDate.min = inputToday;

form.onsubmit = async (event) => {
  // Previne o comportamento padrão de carregar a página.
  event.preventDefault();

  //console.log("ENVIADO!");

  try {
    // Recuperando o nome do cliente.
    const name = clientName.value.trim()

    if (!name) {
      return alert("Informe o nome do cliente.")
    }

    // Recupera o horário selecionado
    const hourSelector = document.querySelector(".hour-selected");

      // Verifica se um horário foi selecionado
    if(!hourSelector) {
      return alert("Selecione um horário para o agendamento.")
    }

    // Recupera somente a hora
    const [hour] = hourSelector.innerText.split(":");
    //console.log(hour);

    // Insere a hora na data selecionada
    const when = dayjs(selectedDate.value).add(hour, "hour")
    // console.log(when)

    // Gera um ID
    const id = String(new Date().getTime());

    // Envia os dados para o backend
    await scheduleNew({
      id,
      name,
      when,
    })

    // Exibe mensagem de sucesso e recarrega os agendamentos do dia.
    await schedulesDay()

    //  Limpa o formulário
    clientName.value = "";

  } catch (error) {
    alert("Não foi possível realizar o agendamento.")
    console.log(error);
  }
}
