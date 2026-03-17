const logParagraph = document.getElementById('log') as HTMLDivElement;
const msgInput = document.getElementById('msg') as HTMLInputElement;
const nodeIdInput = document.getElementById('nodeid') as HTMLInputElement;

nodeIdInput.value = Math.floor((Math.random() * 100)).toString();

function log(msg: string) {
  let pTag = document.createElement('p');
  pTag.innerText = msg;

  logParagraph.appendChild(pTag);
}

function send(msg: string) {
  localStorage.setItem("message", msg);
}

document.getElementById('send-btn')!.addEventListener('click', () => {
  let msg = `${nodeIdInput.value} said ${msgInput.value}`;
  send(msg);
});

window.addEventListener("storage", function (event) {
  if (event.key === "message") {
    log(`[RECEIVED] ${event.newValue}`);
  }
});