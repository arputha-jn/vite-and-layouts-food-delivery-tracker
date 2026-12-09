export function validateDeliveryRecord(record) {
  if (!record || typeof record.id !== 'string' || record.id.trim() === '') {
    return false;
  }
  if (typeof record.etaMinutes !== 'number' || Number.isNaN(record.etaMinutes) || record.etaMinutes < 0) {
    return false;
  }
  return true;
}

export function processDeliveryBatch(records) {
  if (!Array.isArray(records)) {
    throw new TypeError('Expected records to be an array');
  }

  const start = performance.now();
  const valid = [];
  let invalidCount = 0;
  let totalEta = 0;

  for (let i = 0; i < records.length; i += 1) {
    const item = records[i];
    if (validateDeliveryRecord(item)) {
      valid.push(item);
      totalEta += item.etaMinutes;
    } else {
      invalidCount += 1;
    }
  }

  const elapsedMs = Number((performance.now() - start).toFixed(2));
  const avgEta = valid.length > 0 ? Number((totalEta / valid.length).toFixed(2)) : 0;

  return {
    totalInput: records.length,
    validCount: valid.length,
    invalidCount,
    avgEta,
    elapsedMs,
  };
}
