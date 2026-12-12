import {
  getPeoplesLastResortState,
  mergePeoplesLastResortCaseState,
  peoplesLastResortCase,
  validCaseStatuses,
  validCourtOutcomes,
} from '../../../../../data/contingentCases';
import { adminDb, serverTimestamp } from '../../../../../lib/firebaseAdmin';
import { assertAdminAuthorized, writeCaseAuditLog } from '../../../../../lib/caseAdmin';

function parseThresholdValue(value) {
  if (value === '' || value === null || value === undefined) {
    return null;
  }

  const threshold = Number(value);
  if (!Number.isFinite(threshold) || threshold <= 0) {
    return null;
  }

  return Math.floor(threshold);
}

export default async function handler(req, res) {
  if (!assertAdminAuthorized(req, res)) {
    return;
  }

  const stateRef = adminDb().collection(peoplesLastResortCase.stateCollectionName).doc(peoplesLastResortCase.stateDocumentId);
  const readState = async () => {
    const snapshot = await stateRef.get();
    const data = snapshot.exists ? snapshot.data() : {};
    return { ...data, updatedAt: data.updatedAt?.toDate?.().toISOString() ?? null };
  };

  try {
    if (req.method === 'GET') {
      const state = getPeoplesLastResortState(mergePeoplesLastResortCaseState(await readState()));
      return res.status(200).json({ state });
    }

    if (req.method === 'PUT') {
      const {
        status,
        thresholdValue,
        courtOutcome,
        publicBenchmarkLabel,
        explanatoryNotice,
      } = req.body ?? {};

      if (status && !validCaseStatuses.includes(status)) {
        return res.status(400).json({ error: 'Invalid case status.' });
      }

      if (courtOutcome && !validCourtOutcomes.includes(courtOutcome)) {
        return res.status(400).json({ error: 'Invalid court outcome.' });
      }

      const updates = {
        updatedAt: serverTimestamp(),
      };

      if (status) {
        updates.status = status;
      }

      if (courtOutcome) {
        updates.courtOutcome = courtOutcome;
      }

      if (publicBenchmarkLabel !== undefined) {
        updates.publicBenchmarkLabel = (publicBenchmarkLabel ?? '').toString().trim().slice(0, 2000);
      }

      if (explanatoryNotice !== undefined) {
        updates.explanatoryNotice = (explanatoryNotice ?? '').toString().trim().slice(0, 5000);
      }

      if (thresholdValue !== undefined) {
        updates.thresholdValue = parseThresholdValue(thresholdValue);
      }

      await stateRef.set(updates, { merge: true });

      await writeCaseAuditLog({
        caseSlug: peoplesLastResortCase.slug,
        action: 'case-state-updated',
        req,
        details: {
          status: updates.status ?? null,
          courtOutcome: updates.courtOutcome ?? null,
          thresholdValue: updates.thresholdValue ?? null,
          publicBenchmarkLabelUpdated: Object.prototype.hasOwnProperty.call(updates, 'publicBenchmarkLabel'),
          explanatoryNoticeUpdated: Object.prototype.hasOwnProperty.call(updates, 'explanatoryNotice'),
        },
      });

      const state = getPeoplesLastResortState(mergePeoplesLastResortCaseState(await readState()));
      return res.status(200).json({ ok: true, state });
    }

    return res.status(405).json({ error: 'Method Not Allowed' });
  } catch (error) {
    console.error('Error managing People\'s Last Resort state:', error);
    return res.status(500).json({ error: 'Unable to manage case state.' });
  }
}