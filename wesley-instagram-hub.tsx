import { useState } from "react";

const COLORS = {
  cream: "#FDF6EC",
  sand: "#E8D5B7",
  bark: "#8B5E3C",
  moss: "#4A6741",
  sky: "#7EB8C9",
  golden: "#D4A843",
  charcoal: "#2C2C2C",
  softWhite: "#FAFAF7",
};

const tabs = ["30-Day Calendar", "Posting Times", "Content Ideas", "Hashtags & Captions", "Reels Playbook"];

const calendarData = [
  // WEEK 1
  { day: 1, week: 1, type: "feed", label: "Launch Post", hook: "Starting something new — I'm Wesley, Austin's work-from-home dog sitter.", tip: "Post at 7:00am. First impression post — warm photo, cheek to cheek with a dog.", done: true },
  { day: 2, week: 1, type: "feed", label: "The Walk Experience", hook: "This is where we walk. Pease Park creek trail, 8am, golden light through the trees.", tip: "Post 7–8am. Location magic. Let the park do the selling.", done: false },
  { day: 3, week: 1, type: "reel", label: "Pease Park Reel", hook: "POV: your dog's morning with me.", tip: "Post 7am Sat/Sun for maximum reel reach. No talking needed — let the park shine.", done: false },
  { day: 4, week: 1, type: "story", label: "Poll Day", hook: "Does your dog prefer long walks or lazy couch days?", tip: "Post noon–2pm. DM everyone who votes. Engagement = reach.", done: false },
  { day: 5, week: 1, type: "feed", label: "Launch Special + Promo", hook: "This week only — $14 walks to celebrate launching on Rover in Austin.", tip: "Post 8:30–9am Friday. Mention WESLEM21506 promo code.", done: false },
  { day: 6, week: 1, type: "reel", label: "Waterloo Park Reel", hook: "POV: your dog's Saturday morning. Waterloo Park, Austin.", tip: "Post 7–8am Saturday. Highest reel reach of the week.", done: false },
  { day: 7, week: 1, type: "rest", label: "Rest + Engage", hook: "Reply to every DM, comment, and Nextdoor message.", tip: "No post today — relationship building only.", done: false },
  // WEEK 2
  { day: 8, week: 2, type: "feed", label: "Your Space", hook: "This is where your dog would spend the day. Warm, calm, always someone home.", tip: "Post 7–8am. Warm afternoon light in living room. Trust builder.", done: false },
  { day: 9, week: 2, type: "feed", label: "FAQ / What to Know", hook: "Everything you should know before booking me.", tip: "Post 11am–1pm. Carousel works great here. 5–7 slides.", done: false },
  { day: 10, week: 2, type: "story", label: "Behind the Scenes", hook: "A random Wednesday as Austin's favorite WFH dog sitter.", tip: "Post 8–9am. Casual stories — coffee, dog napping, your desk.", done: false },
  { day: 11, week: 2, type: "feed", label: "Photographer Angle", hook: "Your dog deserves a walk with a photographer. I'm a visual artist.", tip: "Post 7am. Show your best nature/street photo. The differentiator.", done: false },
  { day: 12, week: 2, type: "feed", label: "Weekend Push + Review Ask", hook: "Available this weekend. And if I've walked your dog — a review means the world.", tip: "Post 8am Friday. Text every past client the same day.", done: false },
  { day: 13, week: 2, type: "feed", label: "First Client Dog Feature", hook: "Say hello to [Name]. My new best friend and first official Rover client.", tip: "Post 9am Saturday. Always get owner permission first.", done: false },
  { day: 14, week: 2, type: "rest", label: "Rest + Engage", hook: "Reply to everything. Check Rover messages first.", tip: "Response time is Rover's #1 ranking factor.", done: false },
  // WEEK 3
  { day: 15, week: 3, type: "feed", label: "Two-Week Honest Check-In", hook: "Two weeks into Rover and I wanted to share something real.", tip: "Post 7–8am Monday. Authenticity builds deeper trust than polish.", done: false },
  { day: 16, week: 3, type: "story", label: "Nextdoor Reminder", hook: "Post in 2 new Nextdoor neighborhoods using Week 2 template.", tip: "Post story announcing you're active in Clarksville/Hyde Park etc.", done: false },
  { day: 17, week: 3, type: "reel", label: "Creek Trail Reel", hook: "Pease Park creek trail at 7:30am. This is where we walk.", tip: "Post 7am. Slow cinematic shots. Morning light. No talking.", done: false },
  { day: 18, week: 3, type: "feed", label: "First Review Celebration", hook: "First 5 stars. I'll be honest — this hit different.", tip: "Post 8am. Screenshot real Rover review. Respond publicly to every review.", done: false },
  { day: 19, week: 3, type: "feed", label: "Weekend Availability Push", hook: "Weekend slots open. I now have [X] reviews and still have availability.", tip: "Post 8am Friday. Mention raised prices coming soon.", done: false },
  { day: 20, week: 3, type: "reel", label: "Day in the Life Reel", hook: "A real day as your dog's Austin sitter.", tip: "Post 7am Saturday. Film 6–8 clips across one full day. Edit to 30–45 sec.", done: false },
  { day: 21, week: 3, type: "rest", label: "Rest + Engage", hook: "Review all DMs, Rover messages, comments.", tip: "Log your wins. What content performed best this week?", done: false },
  // WEEK 4
  { day: 22, week: 4, type: "feed", label: "Why I Do This", hook: "Someone asked me why I started dog sitting. The honest answer is better.", tip: "Post 7am Monday. Be real — you're building SBW Co. This funds the dream.", done: false },
  { day: 23, week: 4, type: "story", label: "Dog Poll + Story", hook: "Big dogs or small dogs — which do you think gets wilder at Pease Park?", tip: "Post noon. Fun engagement. DM everyone who responds.", done: false },
  { day: 24, week: 4, type: "feed", label: "Referral Program Launch", hook: "New: if you refer a friend who books me on Rover, your next walk is on me.", tip: "Post 8am. DM every past client personally with this offer.", done: false },
  { day: 25, week: 4, type: "story", label: "Client Appreciation", hook: "Shoutout to the dogs who made Month 1 possible.", tip: "Post 9am. Tag any owners who gave permission.", done: false },
  { day: 26, week: 4, type: "feed", label: "Price Raise Announcement", hook: "Heads up — my Rover rates are going up next month.", tip: "Post 8am Friday. You have reviews now. Own it. This is good news.", done: false },
  { day: 27, week: 4, type: "reel", label: "Best-Of Month 1 Reel", hook: "A month of walks, wags, and a few muddy paws. Here's the highlight reel.", tip: "Post 7am Saturday. Compile best clips from the month. Add warm music.", done: false },
  { day: 28, week: 4, type: "rest", label: "Rest + Plan Month 2", hook: "Plan your Month 2 content calendar. Log income. Celebrate wins.", tip: "Take stock. What posts got the most reach? Double down next month.", done: false },
  { day: 29, week: 4, type: "feed", label: "Month 1 Wrap-Up", hook: "Month 1: [X] dogs walked, [X] reviews, [X] bookings. Here's what I learned.", tip: "Post 8am. Include real numbers. Authenticity is your brand.", done: false },
  { day: 30, week: 4, type: "feed", label: "Month 2 Hype + Holiday Push", hook: "Month 2. More clients, weekend bookings, and 4th of July availability opening.", tip: "Post 7am Monday. Drive urgency around summer holidays.", done: false },
];

const postingTimes = [
  {
    slot: "🌅 Early Morning",
    time: "6:45 – 7:30am",
    rating: 5,
    why: "Dog owners are awake early for morning walks. This is peak scroll time before work. Your content competes with almost nothing.",
    bestFor: ["Feed posts", "Reels launch", "Announcements"],
    days: "Mon, Wed, Fri best. Sat 7am = best reel time of week.",
  },
  {
    slot: "☀️ Mid-Morning",
    time: "8:30 – 9:30am",
    rating: 4,
    why: "Second wave of dog owner scroll. People check their phones after drop-off or morning routine. Great for Friday posts to drive weekend bookings.",
    bestFor: ["Promo posts", "Weekend pushes", "FAQ carousels"],
    days: "Friday is gold. Thursday also strong.",
  },
  {
    slot: "🌤 Late Morning",
    time: "11am – 1pm",
    rating: 3,
    why: "Lunch scroll. Decent engagement but more competition. Use for story polls and casual content — not your best posts.",
    bestFor: ["Stories", "Polls", "Behind-the-scenes"],
    days: "Tuesday / Wednesday. Avoid Monday (low engagement).",
  },
  {
    slot: "🌆 After Work",
    time: "5:30 – 7pm",
    rating: 4,
    why: "Dog owners are home and thinking about their pets. Great for emotional or aspirational content. 'What your dog's day with me looks like' lands here.",
    bestFor: ["Reels", "Dog features", "Emotional posts"],
    days: "Tuesday–Thursday. Avoid Friday (people disengage).",
  },
  {
    slot: "🌙 Evening",
    time: "8 – 9:30pm",
    rating: 2,
    why: "Low priority. Some engagement on Reels but not worth saving your best content for. Use only for story replies.",
    bestFor: ["Story replies only"],
    days: "Skip for feed posts.",
  },
];

const reelIdeas = [
  { title: "POV: Your Dog's Morning", location: "Pease Park", duration: "15–20s", clips: ["Creek trail looking forward", "Canopy light from below", "Dog sniffing creek", "Feet on path (low angle)", "Wide lawn shot"], audio: "Warm lo-fi or slow trending audio", tip: "Shoot before 9am. Horizontal AND vertical." },
  { title: "A Real Day as Your Sitter", location: "Home + Park", duration: "30–45s", clips: ["Morning walk departure", "Park arrival", "Dog exploring", "Couch nap at home", "Photo update moment", "Evening feed"], audio: "Chill beat with soft rhythm", tip: "Film 6–8 clips across one full day. One reel from the best." },
  { title: "Before & After: The Walk Effect", location: "Home", duration: "10–15s", clips: ["Dog hyped at leash", "Calm dog on couch after walk"], audio: "Funny sound effect or trending audio", tip: "Short and punchy. Great virality potential." },
  { title: "What I Notice on Every Walk", location: "Pease Park / Waterloo", duration: "20–30s", clips: ["Dog sniffing a new spot", "Close-up paw on trail", "Dog stopping to look at something", "Creek reflection", "Dog looking at camera"], audio: "Reflective acoustic", tip: "Voice-over works well here: 'Every dog has a favorite spot…'" },
  { title: "Month 1 Highlight Reel", location: "Various", duration: "30–40s", clips: ["Best clips from the whole month", "Review screenshot moment", "Happiest dog moment"], audio: "Feel-good upbeat track", tip: "Post at Day 27. Your best performing reel of the month." },
];

const hashtagSets = [
  { name: "General Rover", tags: ["#austindogsitter", "#rover", "#austindogs", "#dogboarding", "#atxdogs", "#austintx", "#dogwalker", "#peasepark", "#waterloopark", "#wesleyspawsatx"] },
  { name: "Park Walks", tags: ["#peasepark", "#waterloopark", "#austinparks", "#dogwalk", "#atxdogs", "#austindogs", "#morningwalk", "#creektrail", "#austintx", "#dogsofinstagram"] },
  { name: "Dog Photography", tags: ["#dogphotography", "#dogportrait", "#dogsofinstagram", "#austindogs", "#atxdogs", "#goldenhour", "#austintx", "#dogwalk", "#wesleyspawsatx", "#austindogsitter"] },
  { name: "Reels Only", tags: ["#dogsofreels", "#dogvideos", "#atxdogs", "#austintx", "#dogwalk", "#peasepark", "#dogsofinstagram", "#dogmom", "#dogdad", "#furryfriends"] },
];

const captionTemplates = [
  { type: "Walk Post", template: "This is where we go every morning. [Park name], [time]am, [weather detail]. Your dog would love this.\n\nI walk to Pease Park, Waterloo, Wooldridge, and Republic Square. 30 or 60-minute routes. All sizes welcome.\n\nFirst booking? Use code WESLEM21506 for $20 off on Rover 🐾\n\n[hashtags]" },
  { type: "Review Post", template: "First 5 stars. I'll be honest — this hit different.\n\n[Screenshot review text here]\n\nThank you [Owner name if willing] — [Dog name] is a legend and I'm lucky I got to spend the day with them.\n\nIf you've booked me and haven't left a review yet, I'd genuinely appreciate it. Link in bio 🙏\n\n[hashtags]" },
  { type: "Weekend Push", template: "Weekend availability open in Austin.\n\nBoarding, day care, walks, and drop-in visits — I'm home full time so your dog gets real companionship, not just a check-in.\n\n[X] five-star reviews so far and still growing 🌟\n\nDM me or find me on Rover: rover.com/sit/weslem42580\n\n[hashtags]" },
  { type: "Promo / Launch", template: "This week only — $14 walks while I build my first Rover reviews in Austin.\n\nI work from home full time as a graphic designer. Your dog gets all-day company, photo updates every walk, and routes through Pease Park and Waterloo.\n\nUse code WESLEM21506 for $20 off your first Rover booking.\n\nDM me with questions — always happy to chat 🐶\n\n[hashtags]" },
];

const typeColors = {
  feed: { bg: "#D4A843", text: "#2C2C2C", label: "FEED" },
  reel: { bg: "#4A6741", text: "#FDF6EC", label: "REEL" },
  story: { bg: "#7EB8C9", text: "#2C2C2C", label: "STORY" },
  rest: { bg: "#E8D5B7", text: "#8B5E3C", label: "REST" },
};

export default function WesleyHub() {
  const [activeTab, setActiveTab] = useState(0);
  const [completed, setCompleted] = useState({});
  const [expandedDay, setExpandedDay] = useState(null);
  const [expandedReel, setExpandedReel] = useState(null);
  const [copiedIdx, setCopiedIdx] = useState(null);

  const toggleDay = (day) => setExpandedDay(expandedDay === day ? null : day);
  const toggleComplete = (day) => setCompleted(c => ({ ...c, [day]: !c[day] }));
  const copyTags = (tags, idx) => {
    navigator.clipboard.writeText(tags.join(" "));
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 1500);
  };

  return (
    <div style={{ fontFamily: "'Georgia', serif", background: COLORS.cream, minHeight: "100vh", color: COLORS.charcoal }}>
      {/* Header */}
      <div style={{ background: COLORS.bark, padding: "32px 24px 24px", textAlign: "center" }}>
        <div style={{ fontSize: 11, letterSpacing: 4, color: COLORS.sand, textTransform: "uppercase", marginBottom: 8, fontFamily: "monospace" }}>@wesleyspawsatx</div>
        <h1 style={{ margin: 0, fontSize: 28, color: COLORS.cream, fontWeight: "normal", letterSpacing: 1 }}>Instagram Marketing Hub</h1>
        <div style={{ marginTop: 8, fontSize: 13, color: COLORS.sand }}>30-Day Rover Launch Playbook · Austin, TX</div>
      </div>

      {/* Tabs */}
      <div style={{ display: "flex", overflowX: "auto", background: COLORS.charcoal, padding: "0 8px" }}>
        {tabs.map((t, i) => (
          <button key={i} onClick={() => setActiveTab(i)} style={{
            background: "none", border: "none", padding: "14px 16px", cursor: "pointer", whiteSpace: "nowrap",
            fontSize: 12, letterSpacing: 1, fontFamily: "monospace", textTransform: "uppercase",
            color: activeTab === i ? COLORS.golden : COLORS.sand,
            borderBottom: activeTab === i ? `2px solid ${COLORS.golden}` : "2px solid transparent",
            transition: "all 0.2s",
          }}>{t}</button>
        ))}
      </div>

      <div style={{ padding: "24px 16px", maxWidth: 700, margin: "0 auto" }}>

        {/* TAB 0: 30-Day Calendar */}
        {activeTab === 0 && (
          <div>
            <div style={{ marginBottom: 20 }}>
              <h2 style={{ fontSize: 18, fontWeight: "normal", margin: "0 0 6px" }}>30-Day Content Calendar</h2>
              <p style={{ fontSize: 13, color: "#666", margin: 0 }}>Tap any day to expand. Check off as you go.</p>
              <div style={{ display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" }}>
                {Object.entries(typeColors).map(([k, v]) => (
                  <span key={k} style={{ background: v.bg, color: v.text, fontSize: 10, padding: "3px 8px", borderRadius: 3, fontFamily: "monospace", letterSpacing: 1 }}>{v.label}</span>
                ))}
              </div>
            </div>

            {[1, 2, 3, 4].map(week => (
              <div key={week} style={{ marginBottom: 24 }}>
                <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 10, borderBottom: `1px solid ${COLORS.sand}`, paddingBottom: 6 }}>
                  Week {week} — {["Launch & Announce", "Build Trust", "Social Proof", "Scale & Referral"][week - 1]}
                </div>
                {calendarData.filter(d => d.week === week).map(day => {
                  const tc = typeColors[day.type];
                  const isDone = completed[day.day] || day.done;
                  const isOpen = expandedDay === day.day;
                  return (
                    <div key={day.day} style={{ marginBottom: 8 }}>
                      <div onClick={() => toggleDay(day.day)} style={{
                        display: "flex", alignItems: "center", gap: 12, padding: "12px 14px",
                        background: isDone ? "#f0f0ea" : COLORS.softWhite,
                        border: `1px solid ${isOpen ? COLORS.bark : COLORS.sand}`,
                        borderRadius: isOpen ? "8px 8px 0 0" : 8, cursor: "pointer",
                        opacity: isDone ? 0.6 : 1,
                      }}>
                        <div style={{ minWidth: 28, height: 28, borderRadius: "50%", background: tc.bg, color: tc.text, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: "bold", fontFamily: "monospace" }}>{day.day}</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: 13, fontWeight: "bold" }}>{day.label}</div>
                          <div style={{ fontSize: 11, color: "#888", marginTop: 2, fontStyle: "italic" }}>"{day.hook.substring(0, 55)}…"</div>
                        </div>
                        <span style={{ background: tc.bg, color: tc.text, fontSize: 9, padding: "2px 7px", borderRadius: 3, fontFamily: "monospace", letterSpacing: 1 }}>{tc.label}</span>
                        <span style={{ fontSize: 16 }}>{isOpen ? "▲" : "▼"}</span>
                      </div>
                      {isOpen && (
                        <div style={{ background: "#fff", border: `1px solid ${COLORS.bark}`, borderTop: "none", borderRadius: "0 0 8px 8px", padding: 16 }}>
                          <div style={{ marginBottom: 12 }}>
                            <div style={{ fontSize: 10, letterSpacing: 2, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 4 }}>Hook / Opening Line</div>
                            <div style={{ fontSize: 14, fontStyle: "italic", color: COLORS.charcoal }}>"{day.hook}"</div>
                          </div>
                          <div style={{ marginBottom: 12 }}>
                            <div style={{ fontSize: 10, letterSpacing: 2, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 4 }}>Posting Tip</div>
                            <div style={{ fontSize: 13, color: "#444" }}>{day.tip}</div>
                          </div>
                          <button onClick={(e) => { e.stopPropagation(); toggleComplete(day.day); }} style={{
                            background: isDone ? COLORS.sand : COLORS.moss, color: isDone ? COLORS.bark : COLORS.cream,
                            border: "none", padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontFamily: "monospace"
                          }}>{isDone ? "✓ Mark Incomplete" : "Mark Complete ✓"}</button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {/* TAB 1: Posting Times */}
        {activeTab === 1 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: "normal", margin: "0 0 6px" }}>Best Posting Times</h2>
            <p style={{ fontSize: 13, color: "#666", marginBottom: 20 }}>Optimized for Austin dog owners. Morning slots are your power window.</p>
            {postingTimes.map((pt, i) => (
              <div key={i} style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, padding: 18, marginBottom: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: "bold" }}>{pt.slot}</div>
                    <div style={{ fontSize: 18, color: COLORS.bark, fontStyle: "italic", marginTop: 2 }}>{pt.time}</div>
                  </div>
                  <div style={{ display: "flex", gap: 3 }}>
                    {[1,2,3,4,5].map(s => <span key={s} style={{ fontSize: 14, color: s <= pt.rating ? COLORS.golden : COLORS.sand }}>★</span>)}
                  </div>
                </div>
                <p style={{ fontSize: 13, color: "#555", margin: "0 0 10px", lineHeight: 1.6 }}>{pt.why}</p>
                <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 8 }}>
                  {pt.bestFor.map((b, j) => <span key={j} style={{ background: COLORS.sand, color: COLORS.bark, fontSize: 11, padding: "3px 8px", borderRadius: 4 }}>{b}</span>)}
                </div>
                <div style={{ fontSize: 12, color: COLORS.moss, fontFamily: "monospace" }}>📅 {pt.days}</div>
              </div>
            ))}
            <div style={{ background: COLORS.bark, borderRadius: 10, padding: 18, color: COLORS.cream }}>
              <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 8 }}>⚡ The Golden Rule</div>
              <p style={{ fontSize: 13, margin: 0, lineHeight: 1.7 }}>
                Post your 3 most important posts at <strong>7:00am on Saturday mornings</strong>. That's when Austin dog owners are awake, outside, and scrolling before their morning walk. Reel reach on Saturdays at 7am consistently outperforms every other slot by 2–3x.
              </p>
            </div>
          </div>
        )}

        {/* TAB 2: Content Ideas */}
        {activeTab === 2 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: "normal", margin: "0 0 6px" }}>Reels & Photo Playbook</h2>
            <p style={{ fontSize: 13, color: "#666", marginBottom: 20 }}>Ready-to-execute ideas with shot lists and audio direction.</p>

            <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 12 }}>Reel Ideas</div>
            {reelIdeas.map((r, i) => (
              <div key={i} style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, marginBottom: 12 }}>
                <div onClick={() => setExpandedReel(expandedReel === i ? null : i)} style={{ padding: "14px 16px", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: "bold" }}>{r.title}</div>
                    <div style={{ fontSize: 12, color: "#888" }}>{r.location} · {r.duration}</div>
                  </div>
                  <span style={{ background: COLORS.moss, color: COLORS.cream, fontSize: 9, padding: "3px 8px", borderRadius: 3, fontFamily: "monospace" }}>REEL</span>
                </div>
                {expandedReel === i && (
                  <div style={{ padding: "0 16px 16px" }}>
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, letterSpacing: 2, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 6 }}>Shot List</div>
                      {r.clips.map((c, j) => <div key={j} style={{ fontSize: 13, color: "#444", marginBottom: 4 }}>▸ {c}</div>)}
                    </div>
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, letterSpacing: 2, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 4 }}>Audio</div>
                      <div style={{ fontSize: 13, color: "#444" }}>🎵 {r.audio}</div>
                    </div>
                    <div style={{ background: COLORS.sand, borderRadius: 6, padding: "10px 12px" }}>
                      <div style={{ fontSize: 12, color: COLORS.bark }}>💡 {r.tip}</div>
                    </div>
                  </div>
                )}
              </div>
            ))}

            <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", margin: "24px 0 12px" }}>Pease Park Shoot List</div>
            <div style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, padding: 16 }}>
              <div style={{ fontSize: 13, color: COLORS.moss, fontWeight: "bold", marginBottom: 8 }}>📍 Best time: Before 9am on a sunny day</div>
              {["Creek trail path looking forward — slow walk, 5–10 seconds", "Tree canopy from below — point camera up, let light through", "Open lawn area — wide shot showing the space", "Feet walking on trail — low angle, 5 seconds", "Selfie with park in background — natural smile"].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 10, marginBottom: 8, alignItems: "flex-start" }}>
                  <span style={{ color: COLORS.golden, fontWeight: "bold" }}>0{i+1}</span>
                  <span style={{ fontSize: 13, color: "#444" }}>{c}</span>
                </div>
              ))}
              <div style={{ marginTop: 12, padding: "10px 12px", background: COLORS.sand, borderRadius: 6 }}>
                <div style={{ fontSize: 12, color: COLORS.bark }}>📱 Shoot BOTH horizontal and vertical. Slow walk beats shaky. No talking needed.</div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Hashtags & Captions */}
        {activeTab === 3 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: "normal", margin: "0 0 6px" }}>Hashtags & Caption Templates</h2>
            <p style={{ fontSize: 13, color: "#666", marginBottom: 20 }}>Copy-ready sets. Rotate between sets to avoid shadowbanning.</p>

            <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", marginBottom: 12 }}>Hashtag Sets</div>
            {hashtagSets.map((hs, i) => (
              <div key={i} style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold" }}>{hs.name}</div>
                  <button onClick={() => copyTags(hs.tags, i)} style={{
                    background: copiedIdx === i ? COLORS.moss : COLORS.bark, color: COLORS.cream,
                    border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "monospace"
                  }}>{copiedIdx === i ? "Copied!" : "Copy All"}</button>
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  {hs.tags.map((t, j) => (
                    <span key={j} style={{ background: COLORS.sand, color: COLORS.bark, fontSize: 12, padding: "4px 9px", borderRadius: 20 }}>{t}</span>
                  ))}
                </div>
              </div>
            ))}

            <div style={{ fontSize: 11, letterSpacing: 3, color: COLORS.bark, textTransform: "uppercase", fontFamily: "monospace", margin: "24px 0 12px" }}>Caption Templates</div>
            {captionTemplates.map((ct, i) => (
              <div key={i} style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, padding: 16, marginBottom: 12 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ fontSize: 14, fontWeight: "bold" }}>{ct.type}</div>
                  <button onClick={() => { navigator.clipboard.writeText(ct.template); setCopiedIdx(i + 100); setTimeout(() => setCopiedIdx(null), 1500); }} style={{
                    background: copiedIdx === i + 100 ? COLORS.moss : COLORS.bark, color: COLORS.cream,
                    border: "none", padding: "6px 14px", borderRadius: 6, cursor: "pointer", fontSize: 11, fontFamily: "monospace"
                  }}>{copiedIdx === i + 100 ? "Copied!" : "Copy"}</button>
                </div>
                <pre style={{ fontSize: 12, color: "#444", margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.7, fontFamily: "Georgia, serif" }}>{ct.template}</pre>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Reels Playbook */}
        {activeTab === 4 && (
          <div>
            <h2 style={{ fontSize: 18, fontWeight: "normal", margin: "0 0 6px" }}>Reels Playbook</h2>
            <p style={{ fontSize: 13, color: "#666", marginBottom: 20 }}>Everything you need to know about making Reels that actually get watched.</p>

            {[
              { title: "Hook in 1 Second", body: "Instagram decides whether to push your Reel based on the first 1–3 seconds. Your opening frame must stop the scroll. Start mid-action: dog already running, park already beautiful, you already walking. Never start with a title card or talking head." },
              { title: "Optimal Length", body: "15–30 seconds is the sweet spot for Rover content. 'Day in the life' reels can go to 45 seconds but no longer. The algorithm rewards completion rate — shorter videos are finished more often, which signals quality." },
              { title: "Audio Strategy", body: "Use trending audio when you can find something that fits. If not, lo-fi instrumental or nature sounds work well for outdoor content. Never use copyrighted music without the Instagram license. Browse Reels audio tab for what's trending this week." },
              { title: "Captions in the Reel", body: "Add 1–2 text overlays per reel. Keep them short: 'Pease Park, 7am' or 'Your dog's Thursday'. Don't over-text. The footage should carry the weight. Text is context, not narration." },
              { title: "When to Post Reels", body: "Saturday 7am is your #1 slot. Tuesday and Wednesday 7–8am are strong runners-up. Never post a Reel on Monday or Friday evening — engagement is lowest those windows. Always share your Reel to your Story within 1 hour of posting." },
              { title: "Engage in the First 30 Minutes", body: "Reply to every comment within 30 minutes of posting. The Instagram algorithm treats early engagement as a quality signal and extends your reach. Even reply with an emoji. Stay active right after you post." },
              { title: "Your Advantage: You're a Photographer", body: "Most dog sitters post shaky phone videos. You're a graphic designer with a visual eye. Slow, composed shots with good light are your entire edge. One beautiful 15-second reel of the creek at 7:30am will outperform 10 mediocre videos." },
            ].map((tip, i) => (
              <div key={i} style={{ background: COLORS.softWhite, border: `1px solid ${COLORS.sand}`, borderRadius: 10, padding: 18, marginBottom: 12 }}>
                <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                  <div style={{ minWidth: 28, height: 28, background: COLORS.bark, color: COLORS.cream, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontFamily: "monospace", fontWeight: "bold" }}>{i + 1}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 6 }}>{tip.title}</div>
                    <div style={{ fontSize: 13, color: "#555", lineHeight: 1.7 }}>{tip.body}</div>
                  </div>
                </div>
              </div>
            ))}

            <div style={{ background: COLORS.moss, borderRadius: 10, padding: 18, color: COLORS.cream, marginTop: 8 }}>
              <div style={{ fontSize: 14, fontWeight: "bold", marginBottom: 8 }}>📊 Track These Numbers Weekly</div>
              {["Reel plays (aim for 2x your follower count)", "Profile visits from Reels", "New follows from Reels", "DMs received after posting", "Rover message spikes after posts"].map((m, i) => (
                <div key={i} style={{ fontSize: 13, marginBottom: 6 }}>▸ {m}</div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Footer */}
      <div style={{ textAlign: "center", padding: "20px 16px", borderTop: `1px solid ${COLORS.sand}`, fontSize: 11, color: "#999", fontFamily: "monospace" }}>
        @wesleyspawsatx · rover.com/sit/weslem42580 · Code: WESLEM21506
      </div>
    </div>
  );
}
