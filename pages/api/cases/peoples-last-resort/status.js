import {
  getPeoplesLastResortState,
  mergePeoplesLastResortCaseState,
  peoplesLastResortCase
} from '../../../../data/contingentCases';
import { adminDb } from '../../../../lib/firebaseAdmin';

// Count with aggregation queries instead of downloading every submission.
async function summarizeVerification(submissions) {
  const count = async (query) => (await query.count().get()).data().count;
  const [rawSubmissionCount, verifiedCount, rejectedCount] = await Promise.all([
    count(submissions),
    count(submissions.where('verification_status', '==', 'verified').where('counted_toward_threshold', '==', true)),
    count(submissions.where('verification_status', '==', 'rejected')),
  ]);

  return {
    rawSubmissionCount,
    verifiedCount,
    pendingCount: Math.max(0, rawSubmissionCount - verifiedCount - rejectedCount),
    rejectedCount,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method Not Allowed' });
  }

  try {
    const db = adminDb();
    const statusDoc = await db
      .collection(peoplesLastResortCase.stateCollectionName)
      .doc(peoplesLastResortCase.stateDocumentId)
      .get();
    const statusData = statusDoc.exists ? statusDoc.data() : {};

    const verificationSummary = await summarizeVerification(db.collection(peoplesLastResortCase.collectionName));

    const state = getPeoplesLastResortState(
      mergePeoplesLastResortCaseState({
        ...statusData,
        ...verificationSummary,
      })
    );

    res.setHeader('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).json({
      slug: state.slug,
      title: state.title,
      status: state.status,
      activationMode: state.activationMode,
      thresholdType: state.thresholdType,
      thresholdValue: state.thresholdValue,
      verifiedCount: state.verifiedCount,
      rawSubmissionCount: state.rawSubmissionCount,
      pendingCount: state.pendingCount,
      rejectedCount: state.rejectedCount,
      thresholdConfigured: state.thresholdConfigured,
      thresholdMet: state.thresholdMet,
      thresholdRatio: state.thresholdRatio,
      thresholdRemaining: state.thresholdRemaining,
      courtOutcome: state.courtOutcome,
      deniedByCourt: state.deniedByCourt,
      showPostDenialNotice: state.showPostDenialNotice,
      publicBenchmarkLabel: state.publicBenchmarkLabel,
      explanatoryNotice: state.explanatoryNotice,
      verificationStandard: state.verificationStandard,
      updatedAt: statusData.updatedAt?.toDate?.().toISOString() ?? null,
    });
  } catch (error) {
    console.error('Error loading People\'s Last Resort status:', error);
    return res.status(500).json({ error: 'Unable to load case status.' });
  }
}