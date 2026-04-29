import dayjs from "dayjs";

// Seleciona as sessões manhã, tarde e noite
const periodMorning = document.getElementById("period-morning");
const periodAfternoon = document.getElementById("period-afternoon");
const periodNight = document.getElementById("period-night");

export function schedulesShow({ dailySchedules }) {
  try {
    // Limpa as sessões
    periodMorning.innerHTML = "";
    periodAfternoon.innerHTML = "";
    periodNight.innerHTML = "";

    // Renderiza os agendamentos por período

    dailySchedules.forEach(schedule => {
      const item = document.createElement("li");
      item.dataset.id = schedule.id;
      const time = document.createElement("strong");
      const name = document.createElement("span");

      time.textContent = dayjs(schedule.when).format("HH:mm");
      name.textContent = schedule.name;

      // Cria ícone de cancelar o agendamento
      const cancelIcon = document.createElement("img");
      cancelIcon.classList.add("cancel-icon");
      cancelIcon.setAttribute("src", "./src/assets/cancel.svg")
      cancelIcon.setAttribute("alt", "Cancelar agendamento")

      // Adiciona o tempo, nome e ícone no item.
      item.append(time, name, cancelIcon)

      // Obtém somente a hora do agendamento
      const hour = dayjs(schedule.when).hour()

      // Renderiza o agendamento na sessão (manhã, tarde ou noite) correspondente

      if(hour <= 12){
        periodMorning.appendChild(item);
      } else if(hour > 12 && hour <= 18){
        periodAfternoon.appendChild(item);
      } else {
        periodNight.appendChild(item);
      }
    })

  }catch (error) {
    alert("Não foi possível exibir os agendamentos")
    console.log(error)
  }
}