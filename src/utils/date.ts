export function formatVisitDate(value: string): string {
  const timestamp = Date.parse(value);
  if (!Number.isNaN(timestamp)) {
    return new Date(timestamp).toLocaleDateString('pt-BR');
  }

  return value;
}

export function createVisitTimestamp(): string {
  return new Date().toISOString();
}
