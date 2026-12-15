// Sample call scripts + voices. Used by the website and by scripts/make-audio.mjs
export const VOICES = {
  en: { ai: 'en-IN-NeerjaNeural', caller: 'en-IN-PrabhatNeural' },
  hi: { ai: 'hi-IN-SwaraNeural', caller: 'hi-IN-MadhurNeural' }
}

export const CALLS = {
  en: {
    label: 'English',
    lines: [
      { who: 'ai', text: 'Thank you for calling Sharma Tiles. How can I help you?' },
      { who: 'caller', text: 'I need tiles for my living room, around 450 square feet.' },
      { who: 'ai', text: 'Happy to help. Do you prefer marble, wood look or stone finish?' },
      { who: 'caller', text: 'White marble, please.' },
      { who: 'ai', text: 'Got it. May I have your name so our team can send the quote?' },
      { who: 'caller', text: 'I\'m Sharma. Please send it on this number.' },
      { who: 'ai', text: 'Done. Your quote will reach you on WhatsApp shortly.' }
    ]
  },
  hi: {
    label: '\u0939\u093F\u0902\u0926\u0940',
    lines: [
      { who: 'ai', text: '\u0928\u092E\u0938\u094D\u0924\u0947! \u0936\u0930\u094D\u092E\u093E \u091F\u093E\u0907\u0932\u094D\u0938 \u092E\u0947\u0902 \u0906\u092A\u0915\u093E \u0938\u094D\u0935\u093E\u0917\u0924 \u0939\u0948\u0964 \u092E\u0948\u0902 \u0906\u092A\u0915\u0940 \u0915\u094D\u092F\u093E \u092E\u0926\u0926 \u0915\u0930 \u0938\u0915\u0924\u0940 \u0939\u0942\u0901?' },
      { who: 'caller', text: '\u092E\u0941\u091D\u0947 \u0905\u092A\u0928\u0947 \u0932\u093F\u0935\u093F\u0902\u0917 \u0930\u0942\u092E \u0915\u0947 \u0932\u093F\u090F \u091F\u093E\u0907\u0932\u094D\u0938 \u091A\u093E\u0939\u093F\u090F, \u0932\u0917\u092D\u0917 \u091A\u093E\u0930 \u0938\u094C \u092A\u091A\u093E\u0938 \u0938\u094D\u0915\u094D\u0935\u093E\u092F\u0930 \u092B\u093C\u0940\u091F\u0964' },
      { who: 'ai', text: '\u091C\u093C\u0930\u0942\u0930\u0964 \u0906\u092A\u0915\u094B \u092E\u093E\u0930\u094D\u092C\u0932 \u092A\u0938\u0902\u0926 \u0939\u0948, \u0935\u0941\u0921 \u0932\u0941\u0915 \u092F\u093E \u0938\u094D\u091F\u094B\u0928 \u092B\u093C\u093F\u0928\u093F\u0936?' },
      { who: 'caller', text: '\u0935\u094D\u0939\u093E\u0907\u091F \u092E\u093E\u0930\u094D\u092C\u0932 \u0926\u093F\u0916\u093E\u0907\u090F\u0964' },
      { who: 'ai', text: '\u0920\u0940\u0915 \u0939\u0948\u0964 \u0915\u094D\u0935\u094B\u091F \u092D\u0947\u091C\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u0915\u0943\u092A\u092F\u093E \u0905\u092A\u0928\u093E \u0928\u093E\u092E \u092C\u0924\u093E \u0926\u0940\u091C\u093F\u090F\u0964' },
      { who: 'caller', text: '\u092E\u0948\u0902 \u0936\u0930\u094D\u092E\u093E \u092C\u094B\u0932 \u0930\u0939\u093E \u0939\u0942\u0901\u0964 \u0907\u0938\u0940 \u0928\u0902\u092C\u0930 \u092A\u0930 \u0935\u094D\u0939\u093E\u091F\u094D\u0938\u0910\u092A \u0915\u0930 \u0926\u0940\u091C\u093F\u090F\u0964' },
      { who: 'ai', text: '\u0939\u094B \u0917\u092F\u093E\u0964 \u0906\u092A\u0915\u093E \u0915\u094D\u0935\u094B\u091F \u0925\u094B\u0921\u093C\u0940 \u0939\u0940 \u0926\u0947\u0930 \u092E\u0947\u0902 \u0935\u094D\u0939\u093E\u091F\u094D\u0938\u0910\u092A \u092A\u0930 \u092A\u0939\u0941\u0901\u091A \u091C\u093E\u090F\u0917\u093E\u0964' }
    ]
  }
}

// Greeting played in the "Your greeting" card (spoken by the AI voice)
export const GREETINGS_AUDIO = [
  { file: 'greeting-hi.mp3', lang: 'hi', text: '\u0928\u092E\u0938\u094D\u0924\u0947! \u0936\u0930\u094D\u092E\u093E \u091F\u093E\u0907\u0932\u094D\u0938 \u092E\u0947\u0902 \u0906\u092A\u0915\u093E \u0938\u094D\u0935\u093E\u0917\u0924 \u0939\u0948\u0964 \u0939\u092E\u093E\u0930\u0940 \u091F\u0940\u092E \u0938\u0947 \u092C\u093E\u0924 \u0915\u0930\u0928\u0947 \u0915\u0947 \u0932\u093F\u090F \u090F\u0915 \u0926\u092C\u093E\u090F\u0901\u0964' },
  { file: 'greeting-en.mp3', lang: 'en', text: 'Welcome to Sharma Tiles. Press 1 to speak to our team.' }
]