const logParagraph = document.getElementById('log') as HTMLDivElement;
const msgInput = document.getElementById('msg') as HTMLInputElement;
const nodeIdInput = document.getElementById('nodeid') as HTMLInputElement;

nodeIdInput.value = Math.floor((Math.random() * 100)).toString();

document.getElementById('send-btn')!.addEventListener('click', () => {
  let msg = `[MSG] ${nodeIdInput.value} disse ${msgInput.value}`;
  send(msg);
});

function log(msg: string) {
  logParagraph.innerHTML += `<p>${msg}</p>`;
}

function send(msg: string) {
  localStorage.setItem("message", msg);
}

window.addEventListener("storage", function (event) {
  if (event.key === "message") {
    // Tratar mensagem
    let received = event.newValue!;
    let receivedSplit = received!.split(" ");

    // [MSG] {id} disse {string}
    if (receivedSplit[0] === '[MSG]') {
      log(received);

      send(`[ACK] ${nodeIdInput.value} recebeu mensagem de ${receivedSplit[1]}`);
    };

    // [ACK] {id} recebeu mensagem de {id}
    if (receivedSplit[0] === '[ACK]' && receivedSplit[5] === nodeIdInput.value) {
      log(received);
    }
  }
});