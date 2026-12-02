import { Checkbox, Radio, Select, TextInput } from "flowbite-react";
import React from "react";

export interface DemographicsData {
  ageRange: string;
  sexualOrientation: string;
  vulnerableGroups: string[];
  origin: string;
  placeOfResidence: string;
  foreignCountry: string;
  hasCareResponsibilities: boolean | null;
  careResponsibilitiesDetails: string[];
  activityType: string;
  sector: string;
  position: string;
}

export type DemographicsField =
  | "ageRange"
  | "sexualOrientation"
  | "vulnerableGroups"
  | "origin"
  | "placeOfResidence"
  | "foreignCountry"
  | "hasCareResponsibilities"
  | "careResponsibilitiesDetails"
  | "activityType"
  | "sector"
  | "position";

export function getMissingDemographicsField(
  demographics: DemographicsData,
): DemographicsField | null {
  if (!demographics.ageRange) return "ageRange";
  if (!demographics.sexualOrientation) return "sexualOrientation";
  if (
    demographics.vulnerableGroups.includes("Ninguna de las anteriores") &&
    demographics.vulnerableGroups.length > 1
  ) {
    return "vulnerableGroups";
  }
  if (!demographics.origin) return "origin";
  if (
    demographics.origin === "Extranjera" &&
    !demographics.foreignCountry.trim()
  ) {
    return "foreignCountry";
  }
  if (!demographics.placeOfResidence) return "placeOfResidence";
  if (demographics.hasCareResponsibilities === null) {
    return "hasCareResponsibilities";
  }
  if (
    demographics.hasCareResponsibilities &&
    demographics.careResponsibilitiesDetails.length === 0
  ) {
    return "careResponsibilitiesDetails";
  }
  if (!demographics.activityType) return "activityType";
  if (!demographics.sector) return "sector";
  if (!demographics.position) return "position";
  return null;
}

interface DemographicsSectionProps {
  demographics: DemographicsData;
  invalidField: DemographicsField | null;
  onChangeDemographics: React.Dispatch<React.SetStateAction<DemographicsData>>;
  ageRanges: string[];
  sexualOrientations: string[];
  vulnerableGroupOptions: string[];
  mexicanStates: string[];
  careResponsibilityOptions: string[];
  activityTypes: string[];
  sectors: string[];
  positions: string[];
}

export function DemographicsSection({
  demographics,
  invalidField,
  onChangeDemographics,
  ageRanges,
  sexualOrientations,
  vulnerableGroupOptions,
  mexicanStates,
  careResponsibilityOptions,
  activityTypes,
  sectors,
  positions,
}: DemographicsSectionProps) {
  const fieldError = (field: DemographicsField, label: string) =>
    invalidField === field ? (
      <span
        id={`demographics-${field}-error`}
        className="mt-1.5 block text-sm font-medium text-danger-700"
        role="alert"
      >
        {label}
      </span>
    ) : null;

  const toggleVulnerableGroup = (group: string) => {
    onChangeDemographics((current) => {
      return {
        ...current,
        vulnerableGroups: current.vulnerableGroups.includes(group)
          ? current.vulnerableGroups.filter((value) => value !== group)
          : [...current.vulnerableGroups, group],
      };
    });
  };

  const toggleCareResponsibility = (detail: string) => {
    onChangeDemographics((current) => {
      const selected = current.careResponsibilitiesDetails.includes(detail)
        ? current.careResponsibilitiesDetails.filter(
            (value) => value !== detail,
          )
        : [...current.careResponsibilitiesDetails, detail];

      return {
        ...current,
        careResponsibilitiesDetails: selected,
        hasCareResponsibilities: selected.length > 0,
      };
    });
  };

  return (
    <section className="space-y-5">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-primary-700">
          Las mujeres en el trabajo turístico
        </p>
        <h1 className="mt-1 text-xl font-bold text-foreground">
          Datos generales
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-muted">
          Esta información se utiliza únicamente para analizar resultados
          agregados. No se solicitan datos que te identifiquen.
        </p>
      </div>

      <div className="space-y-4 rounded-2xl border border-border bg-surface p-4">
        <label className="block text-sm font-medium text-secondary-800">
          Edad
          <Select
            id="demographics-ageRange"
            value={demographics.ageRange}
            aria-describedby={
              invalidField === "ageRange"
                ? "demographics-ageRange-error"
                : undefined
            }
            aria-invalid={invalidField === "ageRange"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                ageRange: event.target.value,
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona un rango de edad</option>
            {ageRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </Select>
          {fieldError("ageRange", "Selecciona un rango de edad.")}
        </label>

        <fieldset>
          <legend className="text-sm font-medium text-secondary-800">
            ¿Cuál es tu orientación sexual?
          </legend>
          <div className="mt-2 space-y-2">
            {sexualOrientations.map((orientation) => (
              <label
                key={orientation}
                className="flex items-center gap-2 text-sm text-secondary-700"
              >
                <Radio
                  id={
                    orientation === sexualOrientations[0]
                      ? "demographics-sexualOrientation"
                      : undefined
                  }
                  name="sexualOrientation"
                  value={orientation}
                  checked={demographics.sexualOrientation === orientation}
                  aria-describedby={
                    invalidField === "sexualOrientation"
                      ? "demographics-sexualOrientation-error"
                      : undefined
                  }
                  aria-invalid={invalidField === "sexualOrientation"}
                  onChange={() =>
                    onChangeDemographics((current) => ({
                      ...current,
                      sexualOrientation: orientation,
                    }))
                  }
                  className="border-border-2"
                />
                {orientation}
              </label>
            ))}
          </div>
          {fieldError("sexualOrientation", "Selecciona una opción.")}
        </fieldset>

        <fieldset id="demographics-vulnerableGroups" tabIndex={-1}>
          <legend className="text-sm font-medium text-secondary-800">
            ¿Te identificas con alguno de estos grupos? (Puedes seleccionar más
            de una opción)
          </legend>
          <div className="mt-2 space-y-2">
            {vulnerableGroupOptions.map((group) => (
              <label
                key={group}
                className="flex items-center gap-2 text-sm text-secondary-700"
              >
                <Checkbox
                  checked={demographics.vulnerableGroups.includes(group)}
                  onChange={() => toggleVulnerableGroup(group)}
                  className="border-border-2"
                />
                {group}
              </label>
            ))}
          </div>
          {fieldError(
            "vulnerableGroups",
            "No puedes seleccionar “Ninguna de las anteriores” junto con otro grupo.",
          )}
        </fieldset>

        <label className="block text-sm font-medium text-secondary-800">
          Lugar de origen
          <Select
            id="demographics-origin"
            value={demographics.origin}
            aria-describedby={
              invalidField === "origin"
                ? "demographics-origin-error"
                : undefined
            }
            aria-invalid={invalidField === "origin"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                origin: event.target.value,
                foreignCountry: "",
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona una entidad federativa</option>
            {mexicanStates.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
            <option value="Extranjera">Extranjera</option>
          </Select>
          {fieldError("origin", "Selecciona tu lugar de origen.")}
        </label>

        {demographics.origin === "Extranjera" && (
          <label className="block text-sm font-medium text-secondary-800">
            País de origen
            <TextInput
              id="demographics-foreignCountry"
              value={demographics.foreignCountry}
              aria-describedby={
                invalidField === "foreignCountry"
                  ? "demographics-foreignCountry-error"
                  : undefined
              }
              aria-invalid={invalidField === "foreignCountry"}
              onChange={(event) =>
                onChangeDemographics((current) => ({
                  ...current,
                  foreignCountry: event.target.value,
                }))
              }
              maxLength={255}
              className="mt-1.5 block w-full"
              placeholder="Escribe el país"
            />
            {fieldError("foreignCountry", "Escribe tu país de origen.")}
          </label>
        )}

        <label className="block text-sm font-medium text-secondary-800">
          Lugar de residencia
          <Select
            id="demographics-placeOfResidence"
            value={demographics.placeOfResidence}
            aria-describedby={
              invalidField === "placeOfResidence"
                ? "demographics-placeOfResidence-error"
                : undefined
            }
            aria-invalid={invalidField === "placeOfResidence"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                placeOfResidence: event.target.value,
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona una entidad federativa</option>
            {mexicanStates.map((state) => (
              <option key={state} value={state}>
                {state}
              </option>
            ))}
          </Select>
          {fieldError("placeOfResidence", "Selecciona tu lugar de residencia.")}
        </label>

        <fieldset>
          <legend className="text-sm font-medium text-secondary-800">
            ¿Tienes personas a tu cuidado?
          </legend>
          <div className="mt-2 flex gap-5">
            {[true, false].map((hasCare) => (
              <label
                key={String(hasCare)}
                className="flex items-center gap-2 text-sm text-secondary-700"
              >
                <Radio
                  id={
                    hasCare ? "demographics-hasCareResponsibilities" : undefined
                  }
                  name="hasCareResponsibilities"
                  checked={demographics.hasCareResponsibilities === hasCare}
                  aria-describedby={
                    invalidField === "hasCareResponsibilities"
                      ? "demographics-hasCareResponsibilities-error"
                      : undefined
                  }
                  aria-invalid={invalidField === "hasCareResponsibilities"}
                  onChange={() =>
                    onChangeDemographics((current) => ({
                      ...current,
                      hasCareResponsibilities: hasCare,
                      careResponsibilitiesDetails: hasCare
                        ? current.careResponsibilitiesDetails
                        : [],
                    }))
                  }
                  className="border-border-2"
                />
                {hasCare ? "Sí" : "No"}
              </label>
            ))}
          </div>
          {fieldError(
            "hasCareResponsibilities",
            "Indica si tienes personas a tu cuidado.",
          )}

          {demographics.hasCareResponsibilities && (
            <div className="mt-3 space-y-2">
              <legend className="text-sm font-medium text-secondary-800">
                (Puedes seleccionar más de una opción)
              </legend>
              {careResponsibilityOptions.map((detail) => (
                <label
                  key={detail}
                  className="flex items-center gap-2 text-sm text-secondary-700"
                >
                  <Checkbox
                    id={
                      detail === careResponsibilityOptions[0]
                        ? "demographics-careResponsibilitiesDetails"
                        : undefined
                    }
                    checked={demographics.careResponsibilitiesDetails.includes(
                      detail,
                    )}
                    aria-describedby={
                      invalidField === "careResponsibilitiesDetails"
                        ? "demographics-careResponsibilitiesDetails-error"
                        : undefined
                    }
                    aria-invalid={
                      invalidField === "careResponsibilitiesDetails"
                    }
                    onChange={() => toggleCareResponsibility(detail)}
                    className="border-border-2"
                  />
                  {detail}
                </label>
              ))}
              {fieldError(
                "careResponsibilitiesDetails",
                "Selecciona al menos una responsabilidad.",
              )}
            </div>
          )}
        </fieldset>

        <label className="block text-sm font-medium text-secondary-800">
          Tipo de actividad que desempeñas en tu trabajo
          <Select
            id="demographics-activityType"
            value={demographics.activityType}
            aria-describedby={
              invalidField === "activityType"
                ? "demographics-activityType-error"
                : undefined
            }
            aria-invalid={invalidField === "activityType"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                activityType: event.target.value,
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona el tipo de actividad</option>
            {activityTypes.map((activityType) => (
              <option key={activityType} value={activityType}>
                {activityType}
              </option>
            ))}
          </Select>
          {fieldError("activityType", "Selecciona un tipo de actividad.")}
        </label>

        <label className="block text-sm font-medium text-secondary-800">
          Actividad turística
          <Select
            id="demographics-sector"
            value={demographics.sector}
            aria-describedby={
              invalidField === "sector"
                ? "demographics-sector-error"
                : undefined
            }
            aria-invalid={invalidField === "sector"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                sector: event.target.value,
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona la actividad turística</option>
            {sectors.map((sector) => (
              <option key={sector} value={sector}>
                {sector}
              </option>
            ))}
          </Select>
          {fieldError("sector", "Selecciona una actividad turística.")}
        </label>

        <label className="block text-sm font-medium text-secondary-800">
          Cargo
          <Select
            id="demographics-position"
            value={demographics.position}
            aria-describedby={
              invalidField === "position"
                ? "demographics-position-error"
                : undefined
            }
            aria-invalid={invalidField === "position"}
            onChange={(event) =>
              onChangeDemographics((current) => ({
                ...current,
                position: event.target.value,
              }))
            }
            className="mt-1.5 block w-full"
          >
            <option value="">Selecciona tu cargo</option>
            {positions.map((position) => (
              <option key={position} value={position}>
                {position}
              </option>
            ))}
          </Select>
          {fieldError("position", "Selecciona tu cargo.")}
        </label>
      </div>
    </section>
  );
}
