import PageHero from '../../components/common/PageHero.jsx'
import Words from '../../components/common/Words.jsx'
import Reveal from '../../components/common/Reveal.jsx'
import Cta from '../../components/common/Cta.jsx'
import CallPlayer from '../../components/common/CallPlayer.jsx'
import './AiDemo.css'

const AFTER = [
  ['1', 'Lead on WhatsApp', 'The owner gets the name, need and area right after the call.'],
  ['2', 'Quote in minutes', 'Start a quote straight from the lead and share it as a PDF.'],
  ['3', 'Follow-up set', 'Reminders are scheduled so no enquiry goes cold.']
]

export default function AiDemo() {
  return (
    <>
      <PageHero
        chip="AI Agent demo"
        sub="Follow a sample call from a tile showroom, from the first hello to a lead on WhatsApp."
      >
        <Words text="See your AI Agent" />
        <Words className="ph-y" text="answer a call" delay={0.4} />
      </PageHero>

      <section className="sec aid" id="hear-call">
        <Reveal>
          <span className="eyebrow">HEAR IT</span>
          <h2>Hear an enquiry <span className="gt">handled in seconds</span></h2>
          <p className="sub">Press play to listen in English or Hindi. Tap any line to play from there.</p>
        </Reveal>
        <CallPlayer />
      </section>

      <section className="sec aid">
        <Reveal>
          <span className="eyebrow">AFTER THE CALL</span>
          <h2>What happens <span className="gt">next</span></h2>
        </Reveal>

        <div className="aid-steps">
          {AFTER.map(([n, t, d], i) => (
            <Reveal key={t} delay={i * 0.1}>
              <div className="aid-card">
                <span>{n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <Cta title="Want it on your own number?" />
    </>
  )
}
