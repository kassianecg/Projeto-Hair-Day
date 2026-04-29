import { schedulesDay } from "./load.js";
import { scheduleCancel } from "../../services/schedule-cancel.js";

const periods = document.querySelectorAll('.period');
// console.log(periods)

// Gera evento de clique para cada ícone de cancelar agendamento
periods.forEach((period) => {
  // Captura o clique em cada sessão (manhã, tarde e noite)
  period.addEventListener("click", async (event) => {
    if (event.target.classList.contains("cancel-icon")) {
      // obtém a li do agendamento clicado
      const item = event.target.closest("li")

      // Obtém o id do agendamento a partir do dataset do item
      const {id} = item.dataset

      // Verifica se o id existe
      if (id) {
        // Exibe um confirm para o usuário confirmar o cancelamento do agendamento
        const isConfirm = confirm ("Deseja cancelar este agendamento?")

        if (isConfirm) {
          //console.log("REMOVER!")
          await scheduleCancel({id})
          // Recarrega os agendamentos do dia para atualizar a tela
          await schedulesDay()
        }
      }
    }
  })
})
