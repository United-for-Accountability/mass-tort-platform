// Browser helper: sends a declaration to the server, which verifies the CAPTCHA
// and writes it to Firestore. Throws an Error with a user-facing message on failure.
export async function submitDeclaration(formId, token, data) {
  const { authority_file: _file, ...fields } = data;
  const response = await fetch('/api/declarations/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ formId, token, data: fields }),
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(payload.error || 'Unable to submit declaration. Please try again later.');
  }
  return payload;
}
