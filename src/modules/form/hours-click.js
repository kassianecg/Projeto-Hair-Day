export function hoursClick(){
  const hours = document.querySelectorAll(".hour-available");
  //console.log(hours);

  hours.forEach(( available ) => {
    available.addEventListener("click", (selected) => {

      // Remove a classe de horário selecionado de todos os horários disponíveis
      hours.forEach((hour) => hour.classList.remove("hour-selected"));

      // Adiciona a classe de horário selecionado somente no horário clicado
      selected.target.classList.add("hour-selected");
    })
  })
}