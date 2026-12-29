import Link from "next/link";
import type { PostMeta } from "./posts";

export interface FieldNote extends PostMeta {
  roSlug: string;
  description: string;
  related: string[];
  body: React.ReactNode;
}

export const FIELD_NOTES: FieldNote[] = [
  {
    slug: "choosing-a-beginner-metal-detector",
    roSlug: "cum-alegi-primul-detector-de-metale",
    category: "gear",
    title: "Which metal detector should I buy as a beginner?",
    description: "Compare beginner metal detectors for coins, busy parks and wet sand. Try a simple handling test and budget for the accessories you’ll actually use.",
    publishedDate: "2026-12-29",
    related: ["metal-detector-settings-ground-balance", "best-metal-detectors-under-500"],
    body: (
      <>
        <p>Buy for the place you can search most weekends. If you usually have permission to search dry pasture, start with a comfortable general-purpose detector whose tones you can tell apart. If you spend most of your time on wet salt sand, put stable performance there ahead of the number of programs on the screen.</p>

        <h2>Which features will you use?</h2>
        <ul>
          <li><strong>Coins in busy ground.</strong> In a patch full of nails and bottle caps, a smaller coil can help you hear two nearby objects separately. Ask whether the model accepts one and what it costs.</li>
          <li><strong>Open fields.</strong> A larger coil covers more ground each time you sweep. Try it at full length. Extra weight at the far end of the shaft is easy to underestimate.</li>
          <li><strong>Wet beaches.</strong> Check the manual for an explicit wet salt sand setting or guidance. A waterproof coil tells you how it handles water. Check the control box and headphone connections separately.</li>
        </ul>

        <h2>Give two machines the same five-minute test</h2>
        <p>At a dealer demo or club practice session, adjust the shaft until the coil sits flat with your arm relaxed. Sweep a modern coin, a pull tab and a nail one at a time on clear ground. Look away from the screen and see which sounds you recognize. Now try the coin beside the nail. Can you tell that something changed?</p>
        <p>Put on gloves and change the volume. Shorten the shaft for transport. If a control you need every few minutes takes three trips into a menu, that matters more than a rarely used feature.</p>

        <h2>Price the whole bag</h2>
        <p>Allow for batteries or a charger, headphones if you need them, a pouch and any recovery tools permitted on your ground. Borrow a pinpointer for one outing before buying it. The <a href="https://uk.minelab.com/faq-uk/">Minelab coil guide and FAQs</a> explain the trade-offs behind coil size and shape.</p>
      </>
    ),
  },
  {
    slug: "metal-detecting-in-public-parks",
    roSlug: "detectie-metale-parcuri-publice",
    category: "beginners",
    title: "Can I metal detect in a public park?",
    description: "Find out who manages a public park, what to ask about metal detecting and digging, and how to record the boundaries of your permission.",
    publishedDate: "2026-12-29",
    related: ["metal-detecting-permission-letter-template", "where-to-metal-detect-near-me"],
    body: (
      <>
        <p>Only go ahead once you have checked the rules for that particular park and have the permissions they require. A gate open to walkers tells you very little about using a metal detector, lifting turf or taking an object home.</p>

        <h2>Find the person who can answer</h2>
        <p>Look at the sign at the entrance and the park’s official website. A city might maintain the path while a different organization manages the adjoining playing field. Mark the exact patch on a map and send it to the parks office or land manager.</p>
        <p>Ask about restrictions on bringing a detector onto the land, protected habitats and archaeological designations. For an example of how local this gets, <a href="https://www.york.gov.uk/MetalDetectors">York’s council guidance</a> identifies several categories of land to rule out. Use the equivalent authority for your own location.</p>

        <h2>Ask about the search and the recovery</h2>
        <blockquote>Could I use a metal detector on the grass outlined on the attached map next Saturday? I’m looking for recently lost coins. Is a hand tool allowed for recovery, and are there areas I should leave untouched? Please let me know about permits and where to take lost property.</blockquote>
        <p>If someone says you can search the surface only, leave buried signals alone. If the reply covers the sports field but says nothing about the trees beside it, keep to the field. Wait for a clear answer if you’re unsure.</p>

        <h2>Save the terms before you leave</h2>
        <p>Keep the original reply, dates, map and contact details together. In SweepTrack Pro you can use the <Link href="/permissions">Permission Vault</Link> to keep track of the agreed area. A GPS line can drift, so give the edges room and follow signs or instructions on the day. Check local reporting rules before keeping or cleaning a find.</p>
      </>
    ),
  },
  {
    slug: "how-deep-can-a-metal-detector-detect",
    roSlug: "adancime-detector-metale-monede",
    category: "beginners",
    title: "How deep can a metal detector find a coin?",
    description: "Compare a depth reading with a measured coin find. See how coil height, mineralized soil and the angle of a coin change the signal.",
    publishedDate: "2026-12-29",
    related: ["metal-detector-target-id-numbers", "best-weather-conditions-for-metal-detecting"],
    body: (
      <>
        <p>There’s no reliable maximum depth for a coin without specifying the coin, coil and ground. A useful number is the depth at which <em>you</em> can pick out a repeatable signal on the soil you search. That can be less than the distance at which your detector gives an occasional chirp.</p>

        <h2>Why the same coin sounds different</h2>
        <p>Try a modern coin on a piece of cardboard outdoors, away from metal furniture. Sweep over it flat, then stand it on edge in a fold. Keep the coil at the same height and speed. Sweep from a right angle and listen again. The coin hasn’t changed, yet the response can be much weaker at one angle.</p>
        <p>Now raise the coil by the height of the stubble in your field. That extra gap counts even when the target is shallow. Mineralized ground and nearby iron can make it harder still. <a href="https://uk.minelab.com/faq-uk/">Minelab’s depth and coil FAQs</a> explain why an air test alone won’t predict performance in soil.</p>

        <h2>Measure a real recovery</h2>
        <ol>
          <li>On ground where recovery is allowed and safe, note the depth indicator and how many directions give a clear tone.</li>
          <li>If you can see where a modern coin sat, measure from the original ground surface to that point. If it fell out with loose soil, record the depth as uncertain.</li>
          <li>Save the coin size, coil, mode and ground conditions with the reading. Keep estimated and measured depths separate.</li>
        </ol>

        <h2>Read your results like a detectorist</h2>
        <p>A depth gauge calibrated for a coin can make a large, deep object look deceptively shallow. Compare like-sized coins across a few sessions. If the clearest difference is between short grass and tall grass, changing the field or waiting for a cut may help more than buying a larger coil.</p>
      </>
    ),
  },
  {
    slug: "can-a-metal-detector-find-gold",
    roSlug: "detector-metale-aur-inele-lantisoare",
    category: "gear",
    title: "Can a metal detector find gold rings and chains?",
    description: "Why a gold ring can sound like foil, why a fine chain is easy to miss and how to test discrimination without risking your jewelry.",
    publishedDate: "2026-12-29",
    related: ["metal-detector-target-id-numbers", "how-to-grid-a-field-metal-detecting"],
    body: (
      <>
        <p>Yes. Many ordinary metal detectors will respond to a gold ring. A fine chain can be much harder to hear, even when it weighs as much as the ring. And a detector that beeps over gold can give a very similar response to a scrap of aluminum.</p>

        <h2>Why a chain goes quiet</h2>
        <p>A closed ring gives the detector a continuous loop of metal. A delicate chain presents many small links. Sometimes the loudest part is the clasp or pendant. If a friend has lost a necklace, ask whether the pendant was still attached and where the clasp might have broken. That changes what you’re listening for.</p>

        <h2>Check what your discrimination setting hides</h2>
        <ol>
          <li>Work on a clear, permitted practice area. Secure your own jewelry in separate, closed, transparent plastic bags on a towel. Keep the pieces in sight and count them back in.</li>
          <li>Sweep the ring, the chain stretched out and a clean piece of foil separately, using the same coil height. Record the tone and the range of numbers for each.</li>
          <li>Repeat in your usual search program. If the ring disappears when you reject the foil range, you’ve learned what that filter costs on this machine.</li>
        </ol>

        <h2>Searching for a particular lost ring</h2>
        <p>Start with the last place the wearer remembers seeing it. Ask where they removed gloves, shook out a towel or reached into a bag. Work a small grid with permission before widening it. A matching ring can be a useful reference, but differences in size or alloy can change its reading.</p>
        <p>See <a href="https://uk.minelab.com/faq-uk/">Minelab’s explanation of fine chains</a> and its <a href="https://uk.minelab.com/blog/article/detexpert-tips-and-tricks-expert-advice-for-detectorists-issue-no-2">field examples of overlapping Target IDs</a> before you rule out a signal by number alone.</p>
      </>
    ),
  },
  {
    slug: "metal-detector-settings-ground-balance",
    roSlug: "setari-detector-metale-echilibrare-sol",
    category: "beginners",
    title: "What metal detector settings should I start with?",
    description: "Set up a search mode, noise cancel, sensitivity and ground balance on a new field. Learn when to leave a factory preset alone.",
    publishedDate: "2026-12-29",
    related: ["metal-detector-false-signals", "metal-detector-target-id-numbers"],
    body: (
      <>
        <p>Start with the factory program closest to your ground, then aim for a quiet background and a clear response to a known target. Leave advanced controls alone until you can hear what one change does. A sensitivity of 20 on somebody else’s machine has little meaning on yours.</p>

        <h2>A setup routine for a new field</h2>
        <ol>
          <li><strong>Pick the ground.</strong> On ordinary pasture, try the general or field program. On wet salt sand, check for a suitable beach program. Program names and capabilities vary by detector.</li>
          <li><strong>Listen while still.</strong> If your detector offers noise cancellation, run it as the manual directs, away from metal. It looks for a quieter operating channel in electrical interference.</li>
          <li><strong>Check ground balance.</strong> Find a patch free of obvious targets. If your model needs balancing, follow its procedure there. Some machines track the soil automatically and some have a fixed setting.</li>
          <li><strong>Set sensitivity.</strong> Sweep at your normal height. If the background keeps breaking up, reduce sensitivity one step at a time until you can hear distinct signals.</li>
        </ol>

        <h2>Run a control pass</h2>
        <p>Place a modern coin on a clear patch where you have permission to practice. Walk past it in both directions. Change just one setting and repeat the same pass. If the screen looks quieter but the coin goes silent, check which Target IDs the new program rejects.</p>

        <h2>Leave yourself a starting point</h2>
        <p>Save the model, coil and settings in your detector preset notes. Add a line such as “Quiet on short dry grass, chattered over wet sand.” Next time the surface changes, check again. <a href="https://uk.minelab.com/faq-uk/">Minelab’s ground balance guidance</a> explains why the right routine depends on the machine.</p>
      </>
    ),
  },
  {
    slug: "metal-detector-false-signals",
    roSlug: "semnale-false-detector-metale",
    category: "tips",
    title: "Why does my metal detector keep beeping?",
    description: "Separate electrical interference from ground noise and loose cables. Use the timing of false signals to decide what to check first.",
    publishedDate: "2026-12-29",
    related: ["metal-detector-settings-ground-balance", "do-i-need-a-pinpointer"],
    body: (
      <>
        <p>Hold the coil still over a clear patch and listen for a few seconds. A detector that chatters while stationary sends you down a different troubleshooting path from one that chirps each time you change direction. Keep the volume comfortable while you test.</p>

        <h2>It beeps even when I’m standing still</h2>
        <p>Switch off your pinpointer and move away from other detectors, electric fences and power equipment. Run Noise Cancel or try the frequency shift if your model has one. Test sensitivity a step lower. If the machine settles when another detectorist moves away, compare channels before you split up for the day.</p>

        <h2>It chirps at the end of every swing</h2>
        <p>Watch the outside edge of the coil. It’s easy to lift it into a shallow arc or knock it against stubble. Shorten the sweep and keep the coil parallel to the ground. Check for a metal boot eyelet or a digging tool swinging on your belt.</p>
        <p>With the detector off, inspect the coil cable and connector following the manual. A loose loop flapping above the coil can produce a surprisingly regular sound. Leave enough slack at the hinge for the coil to tilt.</p>

        <h2>It starts as soon as the ground changes</h2>
        <p>When dry sand turns wet or the soil changes color, check the program and ground balance on a clear patch. Soil minerals and salt can affect the response. <a href="https://uk.minelab.com/faq-uk/">Minelab’s troubleshooting guide</a> covers the difference between ground noise and electrical interference.</p>

        <h2>It only happens in one spot</h2>
        <p>Cross the spot from a second direction. If a tight signal stays put, treat it as a possible target. If the noise follows you across several locations with the same coil and a charged battery, record the setup and a short audio sample for the dealer.</p>
      </>
    ),
  },
  {
    slug: "metal-detector-target-id-numbers",
    roSlug: "numere-vdi-id-tinta-detector-metale",
    category: "tips",
    title: "What do Target ID numbers on a metal detector mean?",
    description: "Learn how to read Target ID or VDI numbers, check a jumpy signal from two directions and build a reference chart for your own detector.",
    publishedDate: "2026-12-29",
    related: ["can-a-metal-detector-find-gold", "how-deep-can-a-metal-detector-detect"],
    body: (
      <>
        <p>Target ID, often called VDI, is your detector’s estimate of how an object responds to its electromagnetic field. It helps you compare signals. A number on its own can’t tell you the exact metal, the object’s age or what it’s worth.</p>

        <h2>Why two objects share a number</h2>
        <p>A small gold ring and a folded piece of foil may land in the same part of the scale. Size, shape and orientation all affect the reading. The scales also differ between models, so a chart made for a friend’s detector can be misleading on yours.</p>

        <h2>What if the ID keeps jumping?</h2>
        <p>Center the coil over the strongest part of the sound and shorten your sweep. Take two passes each way, then turn 90 degrees and repeat. Listen for a tone that stays in the same spot. Two sounds that separate from the new direction may be neighboring objects.</p>
        <p>A weak target at the edge of detection can bounce around too. A steady number builds confidence that the response repeats. It still might be a bottle cap. <a href="https://uk.minelab.com/blog/article/detexpert-tips-and-tricks-expert-advice-for-detectorists-issue-no-2">Minelab’s field examples</a> show why experienced detectorists use sound alongside the display.</p>

        <h2>Make a Target ID chart for your machine</h2>
        <p>Try a current coin, a pull tab, foil and a nail on clear practice ground. Use the same height and program each time. Give each object a row with four entries.</p>
        <ul>
          <li>The object and its orientation</li>
          <li>The range of numbers across four passes</li>
          <li>The tone from each direction</li>
          <li>What changed when you turned the object on edge</li>
        </ul>
        <p>Later, add examples from ordinary recoveries in the field. In the <Link href="/blog/logging-finds-photo-video-audio">SweepTrack find log</Link>, keep a short description with the photo so a surprising reading stays connected to the object that caused it.</p>
      </>
    ),
  },
  {
    slug: "do-i-need-a-pinpointer",
    roSlug: "pinpointer-detector-metale",
    category: "gear",
    title: "Do I need a pinpointer for metal detecting?",
    description: "Compare pinpoint mode on a search coil with a handheld pinpointer. Try a coin exercise and learn why a target can seem to disappear.",
    publishedDate: "2026-12-29",
    related: ["choosing-a-beginner-metal-detector", "metal-detector-false-signals"],
    body: (
      <>
        <p>You can start with the search coil alone. A handheld pinpointer becomes useful when you can center a signal but keep losing the object among roots, loose soil or dark sand. It’s worth borrowing one if recovery takes up most of your session.</p>

        <h2>Pinpoint mode and a handheld probe do different jobs</h2>
        <p>The pinpoint button on many detectors helps you narrow down the center of the response under the coil. A handheld probe works close to an object. On models with a vibrating alert, the pulses often speed up as the tip gets closer. Check which parts of your probe are sensitive. Some respond along the side as well.</p>

        <h2>Try this before opening any ground</h2>
        <p>Ask a friend to hide a modern coin under one of several pieces of plain cardboard on an approved practice area. Avoid staples. Sweep across the signal from two directions. Mark where the strongest passes cross with a plastic marker, then lift the cardboard to see how close you came.</p>
        <p>Repeat with the handheld unit. Turn it on away from your belt buckle and digging tool, following its manual. Approach the marker from different sides. See how the response changes when you point the tip at the coin.</p>

        <h2>What if the signal disappears?</h2>
        <p>During a permitted recovery, check the loose soil and the opening separately. If the probe stays quiet, set it aside and rescan with the main coil before considering any further disturbance. The target may be outside the probe’s short range. <a href="https://garrett.com/app/uploads/2025/09/propointer_manual.pdf">Garrett’s Pro-Pointer manual</a> illustrates the method.</p>
        <p>Stop if you can’t identify a safe way to proceed. Leave suspected ammunition or buried services undisturbed and seek help from the appropriate local authorities.</p>
      </>
    ),
  },
  {
    slug: "how-to-grid-a-field-metal-detecting",
    roSlug: "detectie-metale-grila-traseu-gps",
    category: "guides",
    title: "How do I grid a field without missing strips?",
    description: "Set up search lanes, overlap coil sweeps and use a GPS track to pick up where you stopped. Learn which gaps a phone map can actually show.",
    publishedDate: "2026-12-29",
    related: ["how-to-track-metal-detecting-sessions-gps", "metal-detecting-finds-log"],
    body: (
      <>
        <p>Work a small rectangle in parallel lanes. Overlap consecutive sweeps as you move forward, then overlap the edges of neighboring lanes on the way back. Use a phone’s GPS track to see the larger pattern. Watch the coil itself to check the few inches between sweeps.</p>

        <h2>Set a lane you can repeat</h2>
        <p>Pick two visible landmarks inside the area you have permission to search. On a clear practice patch, make a few comfortable sweeps. Notice where the coil starts to lift at each end. The level part in the middle is your useful width. Base your spacing on that narrower strip.</p>
        <ol>
          <li>Walk toward the far landmark. Let each forward step be short enough that the coil passes over part of the previous sweep.</li>
          <li>At the end, step sideways a little less than your useful width. Choose a return landmark before you start back.</li>
          <li>When a signal interrupts the rhythm, finish the recovery where allowed and resume a step or two behind your last sweep.</li>
        </ol>

        <h2>Read a GPS track at the right scale</h2>
        <p>A path curving around a wet patch or stopping halfway across the field is useful evidence. Two lines apparently touching on a phone screen tell you much less. <a href="https://www.gps.gov/gps-accuracy">GPS.gov</a> explains how trees and buildings can worsen a phone’s position estimate. A phone follows your pocket, while the coil moves from side to side.</p>

        <h2>Leave a clear place to restart</h2>
        <p>Write down the last completed lane relative to a fixed landmark. SweepTrack Pro works as a GPS field companion here. <Link href="/coverage#continue-session">Continue Session</Link> puts the earlier path on the map for your return. Check your permission again and, if conditions allow, try a short section at right angles to your first pass.</p>
      </>
    ),
  },
  {
    slug: "metal-detecting-finds-log",
    roSlug: "jurnal-descoperiri-detector-metale",
    category: "guides",
    title: "How do I keep a metal detecting finds log?",
    description: "Use a photo, GPS pin and short field note to match each find to its location. Copy a sample log entry and keep sensitive coordinates private.",
    publishedDate: "2026-12-29",
    related: ["how-to-grid-a-field-metal-detecting", "logging-finds-photo-video-audio"],
    body: (
      <>
        <p>Give each ordinary find a short reference while you’re still at the spot. Put that reference on the bag and in the photo or log entry. A GPS pin can get you back to the area. The matching label tells you which of six similar buttons came from it.</p>

        <h2>A log entry you can copy</h2>
        <blockquote>West field · 07 · flat button, two holes. Beside the gap in the hedge, on the field side. Short double tone going north, single tone across it. Found in loose soil, depth uncertain. Photo 07 shows the back.</blockquote>
        <p>The useful detail here is the uncertainty. If a coin was already out of the ground when you measured the hole, keep the hole depth separate from the depth of the coin.</p>

        <h2>What to record before you move</h2>
        <ol>
          <li>Save the location if available and add a nearby landmark. A drifting GPS fix is easier to interpret with a line of context.</li>
          <li>Take a clear photo of the ordinary object with a scale. Note visible marks without trying to clean them off.</li>
          <li>Record your best description, detector program and what you heard. Leave the identification open if you’re unsure.</li>
        </ol>
        <p>For a possible archaeological discovery, stop disturbing the area and follow the local reporting process immediately. A private entry in a metal detecting app never completes a statutory report.</p>

        <h2>Finish at home</h2>
        <p>Match the bag numbers to the photos while the session is fresh. SweepTrack Pro’s <Link href="/finds-intelligence#unsorted-review">Unsorted review</Link> lets you revisit quick entries later. Keep exact coordinates and landowner details private when sharing a picture. Check the image metadata and the landmarks visible in the background, too.</p>
      </>
    ),
  },
];
