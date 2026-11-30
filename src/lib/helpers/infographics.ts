export function getInfographicUrl(
  dimensionLabel: string,
  classification: string | null,
): string | null {
  const normalizedClassification = classification
    ?.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

  const classificationSlug = normalizedClassification?.includes(
    "desfavorables",
  )
    ? "desfavorable"
    : normalizedClassification?.includes("parcialmente")
      ? "parcial"
      : normalizedClassification?.includes("favorables")
        ? "favorable"
        : null;

  if (!classificationSlug) {
    return null;
  }

  const normalizedDimension = dimensionLabel
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
  const dimensionSlugs: Record<string, string> = {
    laboral: "laboral",
    discriminacion: "discriminacion",
    violencias: "violencias",
    "cuidados y corresponsabilidad": "cuidados",
    "salud fisica y mental": "salud",
  };
  const dimensionSlug = dimensionSlugs[normalizedDimension];

  return dimensionSlug
    ? `/infografias/${dimensionSlug}_${classificationSlug}.pdf`
    : null;
}
