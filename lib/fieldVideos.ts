import { fieldFeatures, type FieldFeature } from "./fieldFeatures";
import { localeUrl } from "./getDictionary";

// Each clip first shipped with the product pages on 27 December.
const clips = {
  "continue-session": {
    title: "How to resume a metal detecting route with GPS",
    description: "See two earlier GPS tracks while you record a third visit in SweepTrack Pro. The route colors show where to check for a missed strip.",
    steps: [
      "In History, open your last visit and tap Continue session, then Start.",
      "Follow the solid green line between the blue and orange tracks from earlier visits.",
      "Stop and open the summary. Each visit keeps its own time and finds.",
    ],
    note: "The free version can link visits this way. For sessions you saved separately, the Pro Tracks layer can display up to seven paths. A GPS line records your phone’s route, so allow for drift and the width of your sweep.",
    more: "Compare ways to see previous tracks",
  },
  "return-here": {
    title: "How to get back to a metal detecting find",
    description: "Open a geotagged find and use Return here in SweepTrack Pro. Watch the arrow and distance guide you toward the spot where you dug a silver dime.",
    steps: [
      "Choose the find in Find Log and check the photo and map pin.",
      "Tap Return here. Follow the arrow as the distance counts down.",
      "Once you reach the GPS accuracy radius, check nearby landmarks and sweep around the pin.",
    ],
    note: "A photo that includes the edge of a path or a tree can help you narrow down the spot. If you want to resume a row instead, open the session and choose Return to last point.",
    more: "Read about returning to a saved pin",
  },
  "field-history": {
    title: "Find a past detecting session by field and date",
    description: "Use Field History in SweepTrack Pro to check three visits to the same field. Open the November route to see which pin holds the silver dime.",
    steps: [
      "Open More, then Permission Vault. Choose a field with a saved boundary.",
      "Tap Visits here and choose a date to see the route and finds from that visit.",
      "Open pin D in the November example to see the photo of the dime.",
    ],
    note: "Drawing a saved boundary requires Pro. Without a boundary, Visits here on the live map looks for nearby sessions within 250 meters, which can include neighboring fields.",
    more: "See how saved field boundaries work",
  },
  "unsorted-review": {
    title: "How to sort metal detecting finds after a session",
    description: "Review three unsorted finds in SweepTrack Pro. Classify a nickel, skip an uncertain find and return to it after spotting the shank of a button.",
    steps: [
      "Use Quick drop while recording to mark a find without choosing its type.",
      "Open the saved session and tap the review action showing the unsorted count.",
      "Choose a type or tap Skip. Open Review skipped to look again at the button.",
    ],
    note: "You can sort finds on the free plan. If two objects look alike under the soil, give each bag a short code and add it to the find’s notes before you clean them.",
    more: "Explore the find log and review tools",
  },
} satisfies Record<FieldFeature, { title: string; description: string; steps: string[]; note: string; more: string }>;

export function fieldVideo(id: FieldFeature) {
  const { page, duration } = fieldFeatures[id];
  const [minutes, seconds] = duration.split(":").map(Number);
  return {
    ...clips[id], id, duration,
    seconds: minutes * 60 + seconds,
    product: page + "#" + id,
    url: localeUrl("en", "/videos/" + id),
    thumbnail: localeUrl("en", "/demos/" + id + ".webp"),
    content: localeUrl("en", "/demos/" + id + ".mp4"),
    uploaded: "2026-12-27T20:12:21+02:00",
  };
}
