import { Link } from "react-router-dom";
import AnswerGuideShell from "./AnswerGuideShell";
import { EXTERNAL_LINK as ext } from "@/data/answerGuides";
import { FRAILTY_ARTHRITIS_PAGE, NHSE_FRAILTY, NHS_ACTIVITY_65, NHS_BALANCE, NHS_FALLS } from "@/data/nimtGuides";
import { CONTACT_PHONE, CONTACT_PHONE_TEL, HELPLINE_HOURS_SHORT } from "@/config/contact";

export default function FrailtyAndArthritis() {
  return (
    <AnswerGuideShell page={FRAILTY_ARTHRITIS_PAGE} badge="Frailty">
      <p>
        This is a short, answer-first guide. For a fuller plan covering exercise, nutrition and red flags, see our <Link to="/guides/frailty-management-hub">frailty management hub</Link>.
      </p>

      <h2>What is frailty?</h2>
      <p>
        <a href={NHSE_FRAILTY.url} {...ext}>NHS England</a> describes frailty as a condition where people lose their in-built reserves and become more likely to be affected by illness. It is more common with age, but it can happen in younger people.
        Events such as an infection, a change in medicines or surroundings, or surgery can then have a long-term effect, and recovery can take longer.
        NHS England says frailty is linked with a higher risk of falls, confusion, disability, hospital admission and needing long-term care.
      </p>

      <h2>How arthritis and frailty affect each other</h2>
      <p>
        The <a href="https://www.nhs.uk/conditions/osteoarthritis/" {...ext}>NHS</a> says osteoarthritis symptoms can make it difficult to carry out everyday activities, and that it is important to get support with issues such as reduced mobility.
        The NHS also says that if you have fallen or are worried about falling, exercises to improve your strength, balance and flexibility will help make you stronger and more confident on your feet.
      </p>

      <h2>What helps: NHS advice</h2>
      <ul>
        <li><strong>Be active every day,</strong> even if it is light activity, such as getting up to make a cup of tea or moving around your home (<a href={NHS_ACTIVITY_65.url} {...ext}>NHS physical activity guidelines for older adults</a>).</li>
        <li><strong>Strength, balance and flexibility</strong> on at least 2 days a week. The NHS has free <a href={NHS_BALANCE.url} {...ext}>balance exercises</a> to do at home, near a wall or a stable chair.</li>
        <li><strong>Break up long periods of sitting</strong> with some activity.</li>
        <li><strong>Speak to a GP first</strong> if you have not exercised for some time or have medical conditions or concerns.</li>
        <li><strong>Eat well and stay hydrated,</strong> and look after your bone health with foods containing calcium and enough vitamin D (<a href={NHS_FALLS.url} {...ext}>NHS falls advice</a>).</li>
      </ul>
      <p>Our <Link to="/exercises/seated-tai-chi-for-arthritis">seated tai chi</Link> and <Link to="/exercises">exercise hub</Link> have gentle routines you can start with.</p>

      <h2>Preventing falls</h2>
      <p>The <a href={NHS_FALLS.url} {...ext}>NHS</a> suggests:</p>
      <ul>
        <li>shoes or slippers that fit well, do not slip off and have a good grip</li>
        <li>a non-slip mat in the bath or shower, and grab rails or safety rails where they help</li>
        <li>a personal alarm, or carrying a mobile phone</li>
        <li>clearing clutter, loose wires and rugs you could trip on</li>
        <li>regular eye tests and hearing checks</li>
        <li>asking a GP or pharmacist if your medicines could be affecting your balance</li>
      </ul>
      <p>Read our guide to <Link to="/guides/fall-prevention-older-adults">fall prevention for older adults</Link>.</p>

      <h2>After a fall</h2>
      <ul>
        <li><strong>Call 999</strong> if someone may have injured their head, back, neck or hip, or cannot get up.</li>
        <li><strong>Contact NHS 111</strong> if they may be in pain, injured or unwell.</li>
        <li><strong>See a GP</strong> if you have had a fall or are worried about your balance. They may refer you to a falls service, which can check for things like muscle weakness or weak bones, offer strength and balance training, check your home and review your medicines. In some areas you can refer yourself.</li>
      </ul>

      <h2>Free support</h2>
      <ul>
        <li><a href="https://www.ageuk.org.uk/services/age-uk-advice-line/" {...ext}>Age UK Advice Line</a>: 0800 678 1602, 8am to 7pm, every day of the year (checked on ageuk.org.uk, 29 November 2026).</li>
        <li>Our <Link to="/helpline">helpline</Link>: <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>, {HELPLINE_HOURS_SHORT}.</li>
        <li>If you care for someone, see <Link to="/guides/caring-for-someone-with-arthritis">caring for someone with arthritis</Link>.</li>
      </ul>

      <h2>Related guides</h2>
      <ul>
        <li><Link to="/guides/frailty-management-hub">Frailty management hub</Link></li>
        <li><Link to="/guides/sarcopenia-muscle-loss">Sarcopenia and muscle loss</Link></li>
        <li><Link to="/guides/causes-of-joint-pain-over-50">Causes of joint pain over 50</Link></li>
      </ul>
    </AnswerGuideShell>
  );
}
