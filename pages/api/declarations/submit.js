import { verifyRecaptcha } from '../../../lib/security.mjs';
import { buildDeclarationRecord } from '../../../lib/declarationForms.mjs';
import { adminDb, serverTimestamp } from '../../../lib/firebaseAdmin';

export const config = { api: { bodyParser: { sizeLimit: '256kb' } } };

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const { formId, token, data } = req.body ?? {};

    if (!(await verifyRecaptcha(token))) {
      return res.status(400).json({ error: 'CAPTCHA verification failed. Please try again.' });
    }

    const { error, form, record } = buildDeclarationRecord(formId, data);
    if (error) return res.status(400).json({ error });

    const ref = await adminDb().collection(form.collection).add({
      ...record,
      submittedAt: serverTimestamp(),
      clientSignedAt: new Date().toISOString(),
    });

    return res.status(200).json({ ok: true, id: ref.id });
  } catch (error) {
    console.error('Error submitting declaration:', error);
    return res.status(500).json({ error: 'Unable to submit declaration. Please try again later.' });
  }
}
