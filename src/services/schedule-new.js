// Como o nome sugere, esta função é responsável por criar um novo agendamento. Ela recebe um objeto com as propriedades id, name e when, que são usadas para criar o agendamento. A função faz uma requisição POST para a API, enviando os dados do agendamento no corpo da requisição. Se a requisição for bem-sucedida, uma mensagem de sucesso é exibida. Caso contrário, um erro é registrado no console e uma mensagem de erro é exibida para o usuário.

import { apiConfig } from "./api-config.js"

export async function scheduleNew({ id, name, when }) {
  try {
    await fetch(`${apiConfig.baseURL}/schedules`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, name, when }),
    })
    alert("Agendamento criado com sucesso!")
  } catch (error) {
    console.log(error)
    alert("Erro ao criar agendamento.")
  }
}

