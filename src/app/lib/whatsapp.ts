import { Client, LocalAuth } from "whatsapp-web.js";
import qrcode from "qrcode-terminal";
declare global {
  var whatsappClient: Client | undefined;
}

const client =
  global.whatsappClient ??
  new Client({
    authStrategy: new LocalAuth(),
  });

global.whatsappClient = client;
client.on("qr", (qr) => {
  console.log("QR Code : ", qr);
  qrcode.generate(qr, {
    small: true,
  });
});

client.initialize();
export default client;
