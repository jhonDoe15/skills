export async function sendNotice(transport, userId, template) {
  try {
    await transport.send(userId, template);
    return true;
  } catch {
    return false;
  }
}
