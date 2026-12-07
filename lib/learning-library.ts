export type LibraryItem = {
  kind: string;
  color: string;
  time: string;
  title: string;
  description: string;
  activity: string;
  href?: string;
  linkLabel?: string;
};
export type LibrarySection = { kicker: string; title: string; intro: string; items: LibraryItem[] };

export const librarySections: LibrarySection[] = [
  {
    kicker: "QUICK GUIDES · ORIGINAL STUDY NOTES", title: "Build the foundations", intro: "Clear explanations for everyday English, with a small activity to put each idea to work.",
    items: [
      { kind: "GRAMMAR", color: "mint", time: "5 MIN", title: "Present simple, made practical", description: "Use the present simple for routines and facts: “I study in the morning.” With he, she, or it, most verbs take -s: “She studies.” For actions happening now, use am/is/are + -ing: “She is studying.”", activity: "Write one routine with I, then change it to he or she and check the verb." },
      { kind: "WRITING", color: "peach", time: "7 MIN", title: "Make a paragraph easy to follow", description: "A focused paragraph usually has one main idea, supporting details, and a closing thought. Linking words such as because, however, and for example show how ideas relate. Use them only when the relationship is clear.", activity: "Underline your main point. Add one example and explain how it supports that point." },
      { kind: "VOCABULARY", color: "lilac", time: "4 MIN", title: "Remember words through context", description: "A translation can help you begin, but a personal example helps you remember. Notice a word’s part of speech, the words around it, and whether it sounds formal or informal.", activity: "Choose one new word, write your own sentence, then revisit it tomorrow without looking." },
      { kind: "STUDY SKILL", color: "yellow", time: "3 MIN", title: "Turn mistakes into a study plan", description: "An error is evidence about what to practice next. Keep a small error log with three parts: your sentence, a corrected version, and the pattern in your own words. Review patterns, not just individual answers.", activity: "Rewrite “I am agree” as “I agree.” Explain why agree does not need am." },
    ],
  },
  {
    kicker: "READING · LISTENING · SPEAKING", title: "Practice in real contexts", intro: "Low-pressure ways to meet natural English and make it your own.",
    items: [
      { kind: "READ", color: "mint", time: "10 MIN", title: "Read a short story actively", description: "Read once for the overall idea. On a second pass, notice who is speaking, what changes, and which details reveal mood. Guess unfamiliar words from context before checking a dictionary.", activity: "After reading, summarize the story in three sentences and note one question." },
      { kind: "LISTEN", color: "peach", time: "8 MIN", title: "Listen for meaning before every word", description: "First listen for the topic and speaker’s purpose. Listen again for names, numbers, reasons, or examples. It is normal not to catch every word; context fills many gaps.", activity: "Listen to a short clip twice. Write the main idea first, then three details." },
      { kind: "SPEAK", color: "lilac", time: "5 MIN", title: "Build a one-minute speaking habit", description: "Pick a familiar topic and speak for one minute. Use a simple shape: point, reason, example. Pausing to think is natural; clarity matters more than speed.", activity: "Record no audio here: simply speak aloud, then name one thing you communicated clearly." },
      { kind: "READING", color: "yellow", time: "OPEN ACCESS", title: "Explore classic books in the public domain", description: "Project Gutenberg offers free access to many older works. Availability and copyright status can vary by country, so check the notice on the book page before reuse.", activity: "Choose a short text. Read a page, collect three useful phrases, and paraphrase one idea.", href: "https://www.gutenberg.org/", linkLabel: "Visit Project Gutenberg" },
    ],
  },
  {
    kicker: "TRUSTED PLACES TO KEEP LEARNING", title: "A few good doors to open", intro: "External collections and references. Check the source, date, and local copyright terms when using material in coursework.",
    items: [
      { kind: "DICTIONARY", color: "mint", time: "REFERENCE", title: "Cambridge Dictionary", description: "Look up definitions, example sentences, word forms, and pronunciation. Compare examples and note the situation in which a phrase is used.", activity: "Look up a new word and write one original sentence before checking its examples.", href: "https://dictionary.cambridge.org/", linkLabel: "Open Cambridge Dictionary" },
      { kind: "LEARNING", color: "peach", time: "FREE LESSONS", title: "British Council LearnEnglish", description: "Find levelled activities for reading, listening, grammar, vocabulary, and everyday communication. Choose a level that feels challenging but manageable.", activity: "Pick one short activity. Note what was easy and what you want to practice again.", href: "https://learnenglish.britishcouncil.org/", linkLabel: "Open LearnEnglish" },
      { kind: "REFERENCE", color: "lilac", time: "WRITING", title: "Purdue OWL writing resources", description: "Use the writing resources to review planning, organization, grammar, and citation styles. Assignment requirements from your instructor should always take priority.", activity: "Use one checklist item to revise a paragraph, then explain the change you made.", href: "https://owl.purdue.edu/", linkLabel: "Open Purdue OWL" },
      { kind: "BOOKS", color: "yellow", time: "OPEN TEXTS", title: "Open textbooks and library collections", description: "Your school or local library may offer graded readers, ebooks, and language-learning references. Ask a librarian about legal access and books at your current reading level.", activity: "Choose a book you can mostly understand. Read a little often, rather than a lot once.", href: "https://openlibrary.org/", linkLabel: "Explore Open Library" },
    ],
  },
];
