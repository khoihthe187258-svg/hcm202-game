import { LOCATIONS } from "./gameData";
import type { Location, ReflectionChoice } from "./gameData";

export type MirrorLine = {
  locationId: string;
  locationName: string;
  pieceName: string;
  playerChoiceLabel: string;
  playerChoiceText: string;
  mirrorHcm: string;
};

export type Profile = {
  traitLabels: string[];
  summary: string;
  mirrors: MirrorLine[];
  playedCount: number;
  totalCount: number;
};

// Thiên hướng chung suy ra từ tần suất các trait "chọn an toàn"
// vs "dám rời bỏ / thay đổi".
const SAFE_TRAITS = new Set([
  "play_safe",
  "outer_driven",
  "detached_observe",
  "accumulate",
  "keep_silent",
  "copy_as_is",
]);

const BOLD_TRAITS = new Set([
  "dare_to_leave",
  "inner_driven",
  "engaged_compassion",
  "enough_is_enough",
  "speak_up",
  "adapt_critically",
]);

function summarize(traits: string[]): string {
  if (traits.length === 0) {
    return "Bạn chưa để lại dấu vết nào ở các trạm — chưa có gì để soi.";
  }
  const safeCount = traits.filter((t) => SAFE_TRAITS.has(t)).length;
  const boldCount = traits.filter((t) => BOLD_TRAITS.has(t)).length;
  const total = safeCount + boldCount;

  if (boldCount === total) {
    return "Bạn nghiêng hẳn về phía dấn thân, rời bỏ, và điều chỉnh. Đó là một thiên hướng hiếm.";
  }
  if (safeCount === total) {
    return "Bạn nghiêng hẳn về phía an toàn, hài hòa, và theo số đông. Đó là một thiên hướng bình thường.";
  }
  if (boldCount > safeCount) {
    return "Bạn nghiêng về phía dấn thân và thay đổi, nhưng vẫn giữ lại một số điểm tựa của sự an toàn.";
  }
  if (safeCount > boldCount) {
    return "Bạn nghiêng về phía an toàn và hài hòa, nhưng vẫn có những khoảnh khắc bạn dám rời bỏ.";
  }
  return "Bạn cân bằng giữa hai phía — dấn thân khi cần, và giữ mình khi cần.";
}

export function buildProfile(
  reflections: Record<string, "A" | "B">
): Profile {
  const mirrors: MirrorLine[] = [];
  const traitLabels: string[] = [];
  const traits: string[] = [];

  for (const loc of LOCATIONS as Location[]) {
    const picked = reflections[loc.id];
    if (!picked) continue;
    const choice: ReflectionChoice | undefined = loc.reflection.choices.find(
      (c) => c.key === picked
    );
    if (!choice) continue;

    traits.push(choice.trait);
    traitLabels.push(choice.traitLabel);
    mirrors.push({
      locationId: loc.id,
      locationName: loc.name,
      pieceName: loc.pieceName,
      playerChoiceLabel: choice.traitLabel,
      playerChoiceText: choice.text,
      mirrorHcm: loc.reflection.mirrorHcm,
    });
  }

  return {
    traitLabels,
    summary: summarize(traits),
    mirrors,
    playedCount: mirrors.length,
    totalCount: LOCATIONS.length,
  };
}
